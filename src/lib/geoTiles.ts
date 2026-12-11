/**
 * Web Mercator ("slippy map") tile maths for draping map tiles over the 3D globe.
 * Pure functions, no three.js, so they are cheap to unit test.
 */

export interface TileId {
  z: number;
  x: number;
  y: number;
}

/** Web Mercator stops at about ±85.05°: beyond that the base globe texture shows. */
export const MERCATOR_MAX_LAT = 85.05112878;

const DEG = Math.PI / 180;

export const tileKey = (t: TileId) => `${t.z}/${t.x}/${t.y}`;

/** Fractional tile coordinates of a point at zoom `z`. */
export const lonLatToTile = (lon: number, lat: number, z: number) => {
  const n = 2 ** z;
  const clampedLat = Math.max(-MERCATOR_MAX_LAT, Math.min(MERCATOR_MAX_LAT, lat));
  const latRad = clampedLat * DEG;
  const x = ((((lon + 180) / 360) % 1) + 1) % 1 * n;
  const y = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;
  return { x, y: Math.max(0, Math.min(n - 1e-9, y)) };
};

/** Latitude (degrees) of the fractional tile row `y` at zoom `z`. */
export const tileYToLat = (y: number, z: number) => {
  const m = Math.PI * (1 - (2 * y) / 2 ** z);
  return Math.atan(Math.sinh(m)) / DEG;
};

/** Longitude (degrees) of the fractional tile column `x` at zoom `z`. */
export const tileXToLon = (x: number, z: number) => (x / 2 ** z) * 360 - 180;

export const parentTile = (t: TileId): TileId => ({ z: t.z - 1, x: t.x >> 1, y: t.y >> 1 });

/**
 * The tile zoom whose pixels best match the screen when the camera looks straight down
 * from `altitude` (world units, same as `radius`) at latitude `lat`.
 *
 * `bias` < 0 picks slightly coarser tiles, which keeps the request count down.
 */
export const zoomForAltitude = (
  altitude: number,
  lat: number,
  viewportHeightPx: number,
  fovDeg: number,
  radius: number,
  minZoom: number,
  maxZoom: number,
  bias = -0.25,
) => {
  const worldPerPx = (2 * altitude * Math.tan((fovDeg * DEG) / 2)) / Math.max(1, viewportHeightPx);
  const cosLat = Math.max(0.05, Math.cos(Math.min(MERCATOR_MAX_LAT, Math.abs(lat)) * DEG));
  const tilePx = 256;
  const z = Math.log2((2 * Math.PI * radius * cosLat) / (tilePx * worldPerPx)) + bias;
  return Math.max(minZoom, Math.min(maxZoom, Math.round(z)));
};

/**
 * Tiles at zoom `z` covering a square of half-width `halfWidth` (world units on the
 * surface) around the point under the camera, nearest first. At most
 * (2·maxRadius + 1)² tiles.
 */
export const tilesAround = (
  lon: number,
  lat: number,
  z: number,
  halfWidth: number,
  radius: number,
  maxRadius = 5,
): TileId[] => {
  const n = 2 ** z;
  const { x: fx, y: fy } = lonLatToTile(lon, lat, z);
  const cx = Math.floor(fx);
  const cy = Math.floor(fy);
  // Mercator is conformal: locally, a tile is equally wide in x and y.
  const cosLat = Math.max(0.05, Math.cos(Math.min(MERCATOR_MAX_LAT, Math.abs(lat)) * DEG));
  const tileWorld = (2 * Math.PI * radius * cosLat) / n;
  const r = Math.min(maxRadius, Math.ceil(halfWidth / tileWorld));
  // At coarse zooms the window can be wider than the world: then take every column once.
  const xs: number[] = [];
  if (2 * r + 1 >= n) for (let x = 0; x < n; x++) xs.push(x);
  else for (let dx = -r; dx <= r; dx++) xs.push((((cx + dx) % n) + n) % n);

  const out: (TileId & { d: number })[] = [];
  for (let dy = -r; dy <= r; dy++) {
    const y = cy + dy;
    if (y < 0 || y >= n) continue;
    for (const x of xs) {
      const t = { z, x, y };
      // Distance from the camera point to the tile centre, in tiles, across the antimeridian too.
      const ddx = Math.abs(x + 0.5 - fx);
      out.push({ ...t, d: Math.hypot(Math.min(ddx, n - ddx), y + 0.5 - fy) });
    }
  }
  out.sort((a, b) => a.d - b.d);
  return out.map(({ z: tz, x, y }) => ({ z: tz, x, y }));
};

/** Fill a `{z}/{x}/{y}` URL template. */
export const tileUrl = (template: string, t: TileId) =>
  template.replace('{z}', String(t.z)).replace('{x}', String(t.x)).replace('{y}', String(t.y));
