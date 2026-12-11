import { describe, expect, it } from 'vitest';
import { lonLatToTile, parentTile, tileUrl, tileXToLon, tileYToLat, tilesAround, zoomForAltitude } from '@/lib/geoTiles';

describe('geoTiles', () => {
  it('maps lon/lat to slippy tiles and back', () => {
    // Nairobi at zoom 10.
    const t = lonLatToTile(36.8219, -1.2921, 10);
    expect(Math.floor(t.x)).toBe(616);
    expect(Math.floor(t.y)).toBe(515);
    expect(tileXToLon(t.x, 10)).toBeCloseTo(36.8219, 6);
    expect(tileYToLat(t.y, 10)).toBeCloseTo(-1.2921, 6);
  });

  it('puts the equator and the antimeridian on tile edges', () => {
    expect(lonLatToTile(-180, 0, 3)).toEqual({ x: 0, y: 4 });
    expect(tileYToLat(0, 0)).toBeCloseTo(85.0511, 3);
    expect(tileYToLat(1, 0)).toBeCloseTo(-85.0511, 3);
  });

  it('picks deeper zooms as the camera comes down', () => {
    const z = (alt: number) => zoomForAltitude(alt, 0, 900, 45, 2, 3, 18);
    expect(z(3)).toBe(4);
    expect(z(0.003)).toBeGreaterThan(12);
    expect(z(0.45 * (2 / 6371))).toBe(18);
    expect(z(0.003)).toBeGreaterThan(z(0.03));
  });

  it('lists the tiles around a point, nearest first, wrapping at the antimeridian', () => {
    const tiles = tilesAround(179.9, 0, 4, 0.5, 2, 2);
    expect(tiles[0]).toEqual({ z: 4, x: 15, y: 7 });
    expect(tiles.some((t) => t.x === 0)).toBe(true);
    expect(tiles.length).toBeLessThanOrEqual(25);
    expect(new Set(tiles.map((t) => `${t.x}/${t.y}`)).size).toBe(tiles.length);
  });

  it('does not repeat tiles at zoom levels narrower than the window', () => {
    const tiles = tilesAround(0, 0, 1, 10, 2, 5);
    expect(tiles.length).toBe(4);
  });

  it('builds URLs and parents', () => {
    expect(tileUrl('https://t/{z}/{y}/{x}', { z: 5, x: 3, y: 9 })).toBe('https://t/5/9/3');
    expect(parentTile({ z: 5, x: 3, y: 9 })).toEqual({ z: 4, x: 1, y: 4 });
  });
});
