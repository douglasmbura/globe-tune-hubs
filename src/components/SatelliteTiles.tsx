import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  type TileId,
  parentTile,
  tileKey,
  tileUrl,
  tileXToLon,
  tileYToLat,
  tilesAround,
  zoomForAltitude,
} from '@/lib/geoTiles';

interface SatelliteTilesProps {
  radius: number;
  fov: number;
  urlTemplate: string;
  maxZoom: number;
  /** Tiles appear once the camera is lower than this altitude (world units). */
  activeBelowAltitude: number;
  /** Called when the imagery layer starts or stops showing (for the attribution). */
  onActiveChange?: (active: boolean) => void;
}

interface Entry {
  tile: TileId;
  state: 'loading' | 'ready' | 'error';
  mesh?: THREE.Mesh;
  lastUsed: number;
}

/** Coarsest tile zoom drawn. Above it the 1280 px base texture is used. */
const MIN_ZOOM = 3;
const MAX_IN_FLIGHT = 8;
const MAX_CACHED = 320;
/** Tiles are re-picked every few frames, not every frame. */
const UPDATE_EVERY = 4;
/** How many levels up to look for a loaded tile to show while a sharper one loads. */
const MAX_FALLBACK_LEVELS = 8;

const segmentsFor = (z: number) => (z <= 5 ? 24 : z <= 8 ? 12 : z <= 11 ? 6 : 2);

const lonLatToVector = (lat: number, lon: number, r: number, out = new THREE.Vector3()) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return out.set(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
};

/**
 * A curved patch of the sphere for one tile. Vertices are relative to the tile's centre
 * (the mesh sits at the centre), so they stay precise in float32 at street level.
 */
const buildTileGeometry = (t: TileId, radius: number) => {
  const s = segmentsFor(t.z);
  const center = lonLatToVector(tileYToLat(t.y + 0.5, t.z), tileXToLon(t.x + 0.5, t.z), radius);
  const positions = new Float32Array((s + 1) * (s + 1) * 3);
  const uvs = new Float32Array((s + 1) * (s + 1) * 2);
  const v = new THREE.Vector3();
  for (let j = 0; j <= s; j++) {
    const lat = tileYToLat(t.y + j / s, t.z);
    for (let i = 0; i <= s; i++) {
      const lon = tileXToLon(t.x + i / s, t.z);
      lonLatToVector(lat, lon, radius, v).sub(center);
      const k = j * (s + 1) + i;
      positions.set([v.x, v.y, v.z], k * 3);
      uvs.set([i / s, 1 - j / s], k * 2);
    }
  }
  const index: number[] = [];
  for (let j = 0; j < s; j++) {
    for (let i = 0; i < s; i++) {
      const a = j * (s + 1) + i + 1;
      const b = j * (s + 1) + i;
      const c = (j + 1) * (s + 1) + i;
      const d = (j + 1) * (s + 1) + i + 1;
      index.push(a, b, d, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return { geo, center };
};

const disposeEntry = (e: Entry) => {
  if (!e.mesh) return;
  e.mesh.removeFromParent();
  e.mesh.geometry.dispose();
  const mat = e.mesh.material as THREE.MeshStandardMaterial;
  mat.map?.dispose();
  mat.dispose();
};

/**
 * Satellite imagery draped over the globe when zoomed in, from an XYZ tile service.
 * Tiles are drawn over the base globe (no depth test, ordered by zoom so sharper tiles
 * win). While a tile loads, its nearest loaded ancestor fills in for it.
 */
export const SatelliteTiles = ({
  radius,
  fov,
  urlTemplate,
  maxZoom,
  activeBelowAltitude,
  onActiveChange,
}: SatelliteTilesProps) => {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const gl = useThree((s) => s.gl);
  const group = useRef<THREE.Group>(null);

  const cache = useRef(new Map<string, Entry>());
  const queue = useRef<TileId[]>([]);
  const inFlight = useRef(0);
  const frame = useRef(0);
  const active = useRef(false);
  const loader = useMemo(() => {
    const l = new THREE.TextureLoader();
    l.setCrossOrigin('anonymous');
    return l;
  }, []);
  const anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());

  const onActiveRef = useRef(onActiveChange);
  onActiveRef.current = onActiveChange;

  useEffect(() => {
    const entries = cache.current;
    return () => {
      entries.forEach(disposeEntry);
      entries.clear();
    };
  }, []);

  const pump = () => {
    while (inFlight.current < MAX_IN_FLIGHT && queue.current.length > 0) {
      const tile = queue.current.shift()!;
      const key = tileKey(tile);
      if (cache.current.has(key)) continue;
      const entry: Entry = { tile, state: 'loading', lastUsed: performance.now() };
      cache.current.set(key, entry);
      inFlight.current++;
      loader.load(
        tileUrl(urlTemplate, tile),
        (texture) => {
          inFlight.current--;
          if (cache.current.get(key) !== entry) {
            texture.dispose();
          } else {
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.anisotropy = anisotropy;
            const { geo, center } = buildTileGeometry(tile, radius);
            const mat = new THREE.MeshStandardMaterial({
              map: texture,
              roughness: 0.6,
              metalness: 0.05,
              depthTest: false,
              depthWrite: false,
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.copy(center);
            mesh.renderOrder = 1 + tile.z;
            mesh.visible = false;
            mesh.raycast = () => {}; // the base globe handles clicks and focus
            group.current?.add(mesh);
            entry.mesh = mesh;
            entry.state = 'ready';
            frame.current = UPDATE_EVERY - 1; // show it on the next frame
          }
          pump();
        },
        undefined,
        () => {
          inFlight.current--;
          entry.state = 'error';
          pump();
        },
      );
    }
  };

  const setActive = (next: boolean) => {
    if (active.current === next) return;
    active.current = next;
    onActiveRef.current?.(next);
  };

  useFrame(() => {
    if (frame.current++ % UPDATE_EVERY !== 0) return;
    const distance = camera.position.length();
    const altitude = distance - radius;
    const entries = cache.current;

    if (altitude >= activeBelowAltitude) {
      entries.forEach((e) => e.mesh && (e.mesh.visible = false));
      queue.current = [];
      setActive(false);
      return;
    }

    // The camera always looks at the globe centre, so the point under it is the view centre.
    const p = camera.position;
    const lat = 90 - Math.acos(THREE.MathUtils.clamp(p.y / distance, -1, 1)) * (180 / Math.PI);
    let lon = Math.atan2(p.z, -p.x) * (180 / Math.PI) - 180;
    if (lon < -180) lon += 360;

    const z = zoomForAltitude(altitude, lat, size.height, fov, radius, MIN_ZOOM, maxZoom);
    const aspect = size.width / Math.max(1, size.height);
    // Ground half-width of the view, capped at the horizon.
    const halfView = altitude * Math.tan(THREE.MathUtils.degToRad(fov / 2)) * Math.max(1, aspect) * 1.15;
    const horizon = radius * Math.acos(radius / distance);
    const wanted = tilesAround(lon, lat, z, Math.min(halfView, horizon), radius);

    const now = performance.now();
    const draw = new Set<string>();
    const missing: TileId[] = [];
    for (const t of wanted) {
      const key = tileKey(t);
      const e = entries.get(key);
      if (e) e.lastUsed = now;
      if (e?.state === 'ready') {
        draw.add(key);
        continue;
      }
      if (!e) missing.push(t);
      // Show the closest loaded ancestor meanwhile.
      let a = t;
      for (let i = 0; i < MAX_FALLBACK_LEVELS && a.z > MIN_ZOOM; i++) {
        a = parentTile(a);
        const ae = entries.get(tileKey(a));
        if (ae?.state === 'ready') {
          ae.lastUsed = now;
          draw.add(tileKey(a));
          break;
        }
      }
    }

    entries.forEach((e, key) => {
      if (e.mesh) e.mesh.visible = draw.has(key);
    });
    queue.current = missing; // nearest first; stale requests are dropped
    pump();
    setActive(draw.size > 0);

    // Drop the least recently used tiles.
    if (entries.size > MAX_CACHED) {
      const old = [...entries.entries()]
        .filter(([key, e]) => !draw.has(key) && e.state !== 'loading')
        .sort((a, b) => a[1].lastUsed - b[1].lastUsed)
        .slice(0, entries.size - MAX_CACHED);
      for (const [key, e] of old) {
        disposeEntry(e);
        entries.delete(key);
      }
    }
  });

  return <group ref={group} />;
};
