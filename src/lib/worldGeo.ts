/**
 * Which country (or sea) a point is in, and the main cities of each country, from
 * Natural Earth data packed into src/data/worldGeo.generated.ts by scripts/build-world-geo.py.
 *
 * The data is about 220 KB compressed, so it is loaded on demand with loadWorldGeo().
 * Station placement waits for it (see stationCatalog.ts).
 */

export interface City {
  name: string;
  lat: number;
  lng: number;
  /** First-level region (state, province) the city is in; may be empty. */
  region: string;
}

export interface WorldGeo {
  /** ISO code of the country at a point, '' for water (sea, ocean, lake), '?' for land outside any listed country. */
  countryAt(lat: number, lng: number): string;
  /** Country codes of the point's cell and its 8 neighbours (about 5 km around), '' for water. */
  countriesAround(lat: number, lng: number): string[];
  /** True when the grid knows this country's land (overseas territories such as RE are part of their country). */
  hasCountry(code: string): boolean;
  /** Capital first, then the largest cities. Every point is on land in the country. */
  cities(code: string): City[];
}

interface GeoData {
  GRID_RESOLUTION: number;
  GRID_COUNTRIES: string[];
  GRID_RLE: { rowRuns: string; runLengths: string; runCountries: string };
  COUNTRY_CITIES: Record<string, [string, number, number, string][]>;
}

const fromBase64 = (b64: string): Uint8Array => {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};

/** Builds the lookup from the generated data. Exported for tests. */
export const buildWorldGeo = (data: GeoData): WorldGeo => {
  const res = data.GRID_RESOLUTION;
  const width = 360 * res;
  const height = 180 * res;
  const rowRuns = fromBase64(data.GRID_RLE.rowRuns);
  const runLengths = fromBase64(data.GRID_RLE.runLengths);
  const runCountries = fromBase64(data.GRID_RLE.runCountries);

  // Per row: where its runs start in runEnds/runCountries, and the column after each run ends.
  const rowStart = new Uint32Array(height + 1);
  const runEnds = new Uint16Array(runCountries.length);
  let ri = 0;
  let li = 0;
  let run = 0;
  const readVarint = (buf: Uint8Array, at: number): [number, number] => {
    let n = 0;
    let shift = 0;
    let b: number;
    do {
      b = buf[at++];
      n |= (b & 0x7f) << shift;
      shift += 7;
    } while (b & 0x80);
    return [n, at];
  };
  for (let row = 0; row < height; row++) {
    let count: number;
    [count, ri] = readVarint(rowRuns, ri);
    rowStart[row] = run;
    let col = 0;
    for (let k = 0; k < count; k++) {
      let len: number;
      [len, li] = readVarint(runLengths, li);
      col += len;
      runEnds[run++] = col;
    }
  }
  rowStart[height] = run;

  const indexAt = (row: number, col: number): number => {
    let lo = rowStart[row];
    let hi = rowStart[row + 1] - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (runEnds[mid] <= col) lo = mid + 1;
      else hi = mid;
    }
    return runCountries[lo];
  };

  const cellOf = (lat: number, lng: number): [number, number] => {
    const row = Math.min(height - 1, Math.max(0, Math.floor((90 - lat) * res)));
    const col = ((Math.floor((lng + 180) * res) % width) + width) % width;
    return [row, col];
  };

  const codes = data.GRID_COUNTRIES;
  const known = new Set(codes.slice(2));
  const cityCache = new Map<string, City[]>();

  return {
    countryAt(lat, lng) {
      const [row, col] = cellOf(lat, lng);
      return codes[indexAt(row, col)];
    },
    countriesAround(lat, lng) {
      const [row, col] = cellOf(lat, lng);
      const out: string[] = [];
      for (let dr = -1; dr <= 1; dr++) {
        const r = row + dr;
        if (r < 0 || r >= height) continue;
        for (let dc = -1; dc <= 1; dc++) out.push(codes[indexAt(r, (col + dc + width) % width)]);
      }
      return out;
    },
    hasCountry: (code) => known.has(code),
    cities(code) {
      let list = cityCache.get(code);
      if (!list) {
        list = (data.COUNTRY_CITIES[code] ?? []).map(([name, lat, lng, region]) => ({ name, lat, lng, region }));
        cityCache.set(code, list);
      }
      return list;
    },
  };
};

let loaded: WorldGeo | null = null;
let loading: Promise<WorldGeo> | null = null;

/** The world data once loadWorldGeo() has finished, else null. */
export const getWorldGeo = (): WorldGeo | null => loaded;

/** Load the world data (once). */
export const loadWorldGeo = (): Promise<WorldGeo> => {
  loading ??= import('@/data/worldGeo.generated')
    .then((data) => (loaded = buildWorldGeo(data)))
    .catch((err) => {
      loading = null;
      throw err;
    });
  return loading;
};
