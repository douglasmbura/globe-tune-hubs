"""
Builds src/data/worldGeo.generated.ts: a country grid (which country, or water, each
1/20-degree cell is in) and the main cities of each country. stationCatalog.ts uses them to
keep station markers off seas, oceans and lakes and inside their own country.

Source: Natural Earth 1:10m (public domain), https://www.naturalearthdata.com
  ne_10m_admin_0_countries, ne_10m_land, ne_10m_minor_islands, ne_10m_lakes,
  ne_10m_populated_places_simple (GeoJSON from github.com/nvkelso/natural-earth-vector).

Usage: pip install shapely pillow numpy
       python3 scripts/build-world-geo.py <folder with the GeoJSON files>
"""
import base64, json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw
from shapely.geometry import shape

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'worldGeo.generated.ts')
R = 20                      # cells per degree (about 5.5 km at the equator)
W, H = 360 * R, 180 * R
CITIES_PER_COUNTRY = 12
LAKE_MIN_AREA = 0.002       # square degrees; smaller lakes are below the grid's resolution

load = lambda name: json.load(open(os.path.join(SRC, name + '.geojson')))['features']

def parts(geom):
    return [geom] if geom.geom_type == 'Polygon' else list(geom.geoms)

def px(coords):
    return [((x + 180) * R, (90 - y) * R) for x, y, *_ in coords]

# Country index 0 is water, 1 is land outside any listed country.
countries = load('ne_10m_admin_0_countries')
codes = ['', '?']
a3_to_a2 = {}
polys = []
for f in countries:
    p = f['properties']
    code = p['ISO_A2_EH'] if p['ISO_A2_EH'] != '-99' else p['ISO_A2']
    if code == '-99':
        continue
    a3_to_a2[p['ADM0_A3']] = code
    if code not in codes:
        codes.append(code)
    for part in parts(shape(f['geometry'])):
        polys.append((part.area, codes.index(code), part))

grid = Image.new('I', (W, H), 0)
draw = ImageDraw.Draw(grid)
# Largest first, so enclaves (Lesotho in South Africa) are drawn over their neighbour's hole.
for _, idx, part in sorted(polys, key=lambda t: -t[0]):
    draw.polygon(px(part.exterior.coords), fill=idx)
    for hole in part.interiors:
        draw.polygon(px(hole.coords), fill=0)
countries_layer = np.array(grid, dtype=np.int32)

land = Image.new('1', (W, H), 0)
ldraw = ImageDraw.Draw(land)
for name in ('ne_10m_land', 'ne_10m_minor_islands'):
    for f in load(name):
        for part in parts(shape(f['geometry'])):
            ldraw.polygon(px(part.exterior.coords), fill=1)
            for hole in part.interiors:
                ldraw.polygon(px(hole.coords), fill=0)
land_layer = np.array(land, dtype=bool)
cells = np.where((countries_layer == 0) & land_layer, 1, countries_layer)

lakes = Image.new('1', (W, H), 0)
kdraw = ImageDraw.Draw(lakes)
for f in load('ne_10m_lakes'):
    for part in parts(shape(f['geometry'])):
        if part.area < LAKE_MIN_AREA:
            continue
        kdraw.polygon(px(part.exterior.coords), fill=1)
        for hole in part.interiors:  # islands in lakes
            kdraw.polygon(px(hole.coords), fill=0)
cells[np.array(lakes, dtype=bool)] = 0

# Run-length encoding, row by row, in three streams (they compress far better apart):
# the number of runs in each row and the length of each run (LEB128 varints), and the
# country index of each run (one byte).
assert len(codes) <= 256
row_runs, run_lengths, run_values = bytearray(), bytearray(), bytearray()
def varint(buf, n):
    while n >= 0x80:
        buf.append((n & 0x7F) | 0x80)
        n >>= 7
    buf.append(n)
for row in cells:
    edges = np.concatenate(([0], np.flatnonzero(np.diff(row)) + 1, [W]))
    varint(row_runs, len(edges) - 1)
    for start, end in zip(edges[:-1], edges[1:]):
        varint(run_lengths, int(end - start))
        run_values.append(int(row[start]))

cell_of = lambda lat, lng: (min(H - 1, int((90 - lat) * R)), int((lng + 180) * R) % W)
centre = lambda r, c: (round(90 - (r + 0.5) / R, 4), round((c + 0.5) / R - 180, 4))

def inland(idx, r, c):
    """True when the cell and its 8 neighbours are in country idx."""
    win = cells[max(0, r - 1):r + 2, [(c + d) % W for d in (-1, 0, 1)]]
    return bool((win == idx).all())

def nearest_cell(idx, lat, lng, radius, want_inland):
    """Centre of the nearest cell of country idx within radius cells, or None."""
    r0, c0 = cell_of(lat, lng)
    best = None
    for dr in range(-radius, radius + 1):
        for dc in range(-radius, radius + 1):
            r, c = r0 + dr, (c0 + dc) % W
            if not (0 <= r < H) or cells[r, c] != idx or (want_inland and not inland(idx, r, c)):
                continue
            d = dr * dr + dc * dc
            if best is None or d < best[0]:
                best = (d, r, c)
    return centre(best[1], best[2]) if best else None

def on_land(idx, lat, lng):
    """The city's own point if its cell is in its country, else the nearest such cell nearby."""
    r, c = cell_of(lat, lng)
    if cells[r, c] == idx:
        point = (round(lat, 4), round(lng, 4))
        # Rounding can tip a point on a cell edge into the next cell.
        return point if cells[cell_of(*point)] == idx else centre(r, c)
    return nearest_cell(idx, lat, lng, 3, False)

places = {}
for f in load('ne_10m_populated_places_simple'):
    p = f['properties']
    code = p['iso_a2'] if p['iso_a2'] not in ('-99', None) else a3_to_a2.get(p['adm0_a3'])
    if not code:
        continue
    places.setdefault(code, []).append(p)

cities = {}
dropped = []
for code, plist in places.items():
    idx = codes.index(code) if code in codes else None
    plist.sort(key=lambda p: (-(p['adm0cap'] or 0), -(p['pop_max'] or 0)))
    picked = []
    for p in plist:
        if len(picked) >= CITIES_PER_COUNTRY:
            break
        lat, lng = p['latitude'], p['longitude']
        if idx is not None:
            point = on_land(idx, lat, lng)
        else:
            point = (round(lat, 4), round(lng, 4))
            if cells[cell_of(*point)] == 0:
                point = None
        if point is None:
            dropped.append(f"{code} {p['name']}")
            continue
        picked.append([p['nameascii'] or p['name'], point[0], point[1], p['adm1name'] or ''])
    if picked:
        cities[code] = picked

# Countries with no listed city: the inland cell nearest the middle of the country.
for code in codes[2:]:
    if code in cities:
        continue
    idx = codes.index(code)
    rs, cs = np.nonzero(cells == idx)
    if len(rs) == 0:
        continue
    lat, lng = centre(int(np.median(rs)), int(np.median(cs)))
    point = nearest_cell(idx, lat, lng, 40, True) or nearest_cell(idx, lat, lng, 40, False) or centre(rs[0], cs[0])
    cities[code] = [['', point[0], point[1], '']]

b64 = lambda buf: base64.b64encode(bytes(buf)).decode()
with open(OUT, 'w') as fh:
    fh.write('// Generated by scripts/build-world-geo.py from Natural Earth 1:10m (public domain). Do not edit.\n')
    fh.write('/* eslint-disable */\n\n')
    fh.write(f'/** Grid cells per degree of latitude and longitude. */\nexport const GRID_RESOLUTION = {R};\n\n')
    fh.write('/** Country of each grid index: "" is water (sea, ocean or lake), "?" is land outside any listed country. */\n')
    fh.write(f'export const GRID_COUNTRIES = {json.dumps(codes)};\n\n')
    fh.write('/** Run-length encoded grid, rows from 90°N southwards and columns from 180°W, base64. */\n')
    fh.write('export const GRID_RLE = {\n')
    fh.write('  /** Runs in each row (LEB128 varints). */\n')
    fh.write(f'  rowRuns: "{b64(row_runs)}",\n')
    fh.write('  /** Cells in each run (LEB128 varints). */\n')
    fh.write(f'  runLengths: "{b64(run_lengths)}",\n')
    fh.write('  /** GRID_COUNTRIES index of each run (one byte each). */\n')
    fh.write(f'  runCountries: "{b64(run_values)}",\n')
    fh.write('};\n\n')
    fh.write('/** Capital first, then the largest cities: [name, latitude, longitude, region]. Every point is on land in its country. */\n')
    fh.write('export const COUNTRY_CITIES: Record<string, [string, number, number, string][]> = ')
    fh.write(json.dumps(cities, separators=(',', ':'), ensure_ascii=False))
    fh.write(';\n')

print('countries', len(codes) - 2, 'grid bytes', len(row_runs) + len(run_lengths) + len(run_values), 'cities', sum(map(len, cities.values())), 'dropped', dropped)
