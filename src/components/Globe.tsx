import { useRef, useMemo, useCallback, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree, useLoader, type ThreeEvent } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { Plus, Minus } from 'lucide-react';
import { RadioStation } from '@/data/radioStations';
import { SpatialGrid } from '@/utils/spatialGrid';

export interface GlobeProps {
  stations: RadioStation[];
  focusedStation: RadioStation | null;
  /** The station that should sit under the focus circle (the one playing). The globe turns to it. */
  centerStation: RadioStation | null;
  isPlaying: boolean;
  onStationFocus: (station: RadioStation | null) => void;
  onGlobeClick: () => void;
  /** Called once the earth texture has loaded and the globe is on screen. */
  onReady?: () => void;
}

interface GlobeSceneProps extends GlobeProps {
  controlsRef: React.RefObject<OrbitControlsImpl>;
}

export const EARTH_TEXTURE_URL = '/textures/earth.webp';

const GLOBE_RADIUS = 2;
const STATION_ALT = 0.005;
const FOCUS_THRESHOLD = 0.12;
/** A station closer than this to the reticle counts as centred (world units on the surface). */
const CENTERED_EPSILON = 0.004;
/** Camera movement per frame (radians) below which a released drag has settled. */
const SETTLE_SPEED = 0.0006;
/** Auto-rotation resumes after this long without interaction, when nothing is playing. */
const IDLE_RESUME_MS = 20000;
const MIN_DISTANCE = 2.5;
const MAX_DISTANCE = 8;
const FOV = 45;

/** Camera distance at which the whole globe fits the canvas, with a little margin. */
const fitDistance = (width: number, height: number) => {
  const halfV = THREE.MathUtils.degToRad(FOV / 2);
  const halfH = Math.atan(Math.tan(halfV) * (width / Math.max(1, height)));
  const half = Math.min(halfV, halfH);
  return THREE.MathUtils.clamp((GLOBE_RADIUS * 1.12) / Math.sin(half), 5, 14);
};
/** Pointer travel (px) above which a release is a drag, not a click. */
const CLICK_TOLERANCE = 6;

const latLongToVector3 = (lat: number, lon: number, radius: number): THREE.Vector3 => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
};

const hasCoords = (s: RadioStation | null): s is RadioStation =>
  !!s && Number.isFinite(s.latitude) && Number.isFinite(s.longitude) && !(s.latitude === 0 && s.longitude === 0);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* ── All station dots as a single Points cloud with LOD ── */
const StationPoints = ({ positions }: { positions: Float32Array }) => {
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [positions]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.012,
        color: new THREE.Color('#4ade80'),
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  // Dynamic LOD: larger, brighter dots when zoomed in
  useFrame(({ camera }) => {
    const dist = camera.position.length();
    material.size = THREE.MathUtils.clamp(THREE.MathUtils.mapLinear(dist, 2.5, 8, 0.018, 0.008), 0.006, 0.022);
    material.opacity = THREE.MathUtils.clamp(THREE.MathUtils.mapLinear(dist, 2.5, 8, 0.95, 0.6), 0.5, 1.0);
  });

  return <points geometry={geometry} material={material} />;
};

/* ── Pulsing highlight for the focused station ── */
const FocusedMarker = ({ station }: { station: RadioStation }) => {
  const coreRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const position = useMemo(
    () => latLongToVector3(station.latitude, station.longitude, GLOBE_RADIUS + 0.01),
    [station.latitude, station.longitude]
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (coreRef.current) coreRef.current.scale.setScalar(1 + Math.sin(t * 4) * 0.3);
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1.5 + Math.sin(t * 3) * 0.5);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = 0.3 + Math.sin(t * 4) * 0.15;
    }
  });

  return (
    <group position={position}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.9} />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
};

interface Flight {
  from: THREE.Vector3; // unit vector
  rotation: THREE.Quaternion; // from -> to
  distance: number;
  start: number;
  duration: number;
  station: RadioStation;
}

/* ── Scene with Earth, points, raycasting and camera centring ── */
const RAYCAST_INTERVAL = 3; // only raycast every N frames
const SCREEN_CENTER = new THREE.Vector2(0, 0);

const GlobeScene = ({ stations, focusedStation, centerStation, isPlaying, onStationFocus, onGlobeClick, onReady, controlsRef }: GlobeSceneProps) => {
  const globeMeshRef = useRef<THREE.Mesh>(null);
  const focusedIdRef = useRef<string | null>(focusedStation?.id ?? null);
  const frameCount = useRef(0);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const maxDistance = Math.max(MAX_DISTANCE, fitDistance(size.width, size.height) * 1.1);
  const fitted = useRef(false);

  // Portrait phones need the camera further back for the whole globe to fit the width.
  useEffect(() => {
    const fit = fitDistance(size.width, size.height);
    const d = camera.position.length();
    if (!fitted.current) {
      fitted.current = true;
      camera.position.setLength(fit);
    } else if (d > maxDistance) {
      camera.position.setLength(maxDistance);
    }
  }, [size.width, size.height, camera, maxDistance]);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);

  // Interaction state lives in refs: it changes every frame and must not re-render.
  const dragging = useRef(false);
  const settlePending = useRef(false);
  const flight = useRef<Flight | null>(null);
  const lastCameraDir = useRef(new THREE.Vector3());
  const [idle, setIdle] = useState(true);
  const idleTimer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(idleTimer.current), []);

  const earthTexture = useLoader(THREE.TextureLoader, EARTH_TEXTURE_URL);
  earthTexture.colorSpace = THREE.SRGBColorSpace;
  earthTexture.anisotropy = 8;

  useEffect(() => { onReady?.(); }, [onReady]);

  // Pre-compute coords + spatial grid for O(1) nearest lookup
  const { stationCoords, grid, indexById } = useMemo(() => {
    const arr = new Float32Array(stations.length * 3);
    const byId = new Map<string, number>();
    for (let i = 0; i < stations.length; i++) {
      const p = latLongToVector3(stations[i].latitude, stations[i].longitude, GLOBE_RADIUS + STATION_ALT);
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
      byId.set(stations[i].id, i);
    }
    const g = new SpatialGrid(0.15);
    g.build(arr, stations.length);
    return { stationCoords: arr, grid: g, indexById: byId };
  }, [stations]);

  /** Kill leftover damping momentum so it cannot drift the camera after we place it. */
  const stopMomentum = useCallback(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const damping = controls.enableDamping;
    const autoRotate = controls.autoRotate;
    controls.enableDamping = false;
    controls.autoRotate = false;
    controls.update();
    controls.enableDamping = damping;
    controls.autoRotate = autoRotate;
  }, [controlsRef]);

  /** Turn the globe so `station` sits exactly under the focus circle (screen centre). */
  const flyTo = useCallback((station: RadioStation) => {
    stopMomentum();
    const from = camera.position.clone().normalize();
    const to = latLongToVector3(station.latitude, station.longitude, 1).normalize();
    const angle = from.angleTo(to);
    const distance = camera.position.length();
    if (angle * GLOBE_RADIUS < CENTERED_EPSILON) return;
    flight.current = {
      from,
      rotation: new THREE.Quaternion().setFromUnitVectors(from, to),
      distance,
      start: performance.now(),
      duration: prefersReducedMotion() ? 0 : THREE.MathUtils.clamp(450 + angle * 380, 450, 1500),
      station,
    };
  }, [camera, stopMomentum]);

  // Centre the playing station whenever it changes (list pick, click, deep link).
  useEffect(() => {
    if (!hasCoords(centerStation)) return;
    // While the user is steering, the settle step centres whatever they land on.
    if (dragging.current || settlePending.current) return;
    flyTo(centerStation);
  }, [centerStation?.id, centerStation?.latitude, centerStation?.longitude, flyTo]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStart = useCallback(() => {
    dragging.current = true;
    settlePending.current = false;
    flight.current = null; // the user takes over mid-flight
    clearTimeout(idleTimer.current);
    setIdle(false);
  }, []);

  const handleEnd = useCallback(() => {
    dragging.current = false;
    settlePending.current = true;
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setIdle(true), IDLE_RESUME_MS);
  }, []);

  const setFocus = useCallback((station: RadioStation | null) => {
    const id = station?.id ?? null;
    if (id === focusedIdRef.current) return;
    focusedIdRef.current = id;
    onStationFocus(station);
  }, [onStationFocus]);

  // Runs after OrbitControls.update() (children subscribe first), so camera writes here win.
  useFrame(() => {
    const f = flight.current;
    if (f) {
      const t = f.duration === 0 ? 1 : Math.min(1, (performance.now() - f.start) / f.duration);
      const q = new THREE.Quaternion().slerp(f.rotation, easeInOutCubic(t));
      camera.position.copy(f.from).applyQuaternion(q).multiplyScalar(f.distance);
      camera.lookAt(0, 0, 0);
      lastCameraDir.current.copy(camera.position).normalize();
      if (t >= 1) {
        flight.current = null;
        setFocus(f.station);
      }
      return; // no focus changes while flying, so nothing in between starts playing
    }

    const dir = camera.position.clone().normalize();
    const speed = dir.angleTo(lastCameraDir.current);
    lastCameraDir.current.copy(dir);

    frameCount.current++;
    if (frameCount.current % RAYCAST_INTERVAL === 0 && globeMeshRef.current && stations.length > 0) {
      raycaster.setFromCamera(SCREEN_CENTER, camera);
      const hit = raycaster.intersectObject(globeMeshRef.current);
      if (hit.length > 0) {
        const { x: px, y: py, z: pz } = hit[0].point;
        const nearestIdx = grid.findNearest(px, py, pz, stationCoords, FOCUS_THRESHOLD);
        let next = nearestIdx >= 0 ? stations[nearestIdx] : null;

        // Stick with the current station while it is still (one of) the closest. Many stations
        // share a city's coordinates, and flipping between them would switch the stream.
        const currentIdx = focusedIdRef.current ? indexById.get(focusedIdRef.current) : undefined;
        if (next && currentIdx !== undefined && currentIdx !== nearestIdx) {
          const d = (i: number) => Math.hypot(px - stationCoords[i * 3], py - stationCoords[i * 3 + 1], pz - stationCoords[i * 3 + 2]);
          if (d(currentIdx) <= d(nearestIdx) + 0.01) next = stations[currentIdx];
        }
        setFocus(next);
      }
    }

    // Once a released drag (and its momentum) settles, centre the station under the reticle.
    if (settlePending.current && !dragging.current && speed < SETTLE_SPEED) {
      settlePending.current = false;
      const id = focusedIdRef.current;
      const idx = id ? indexById.get(id) : undefined;
      if (idx !== undefined) flyTo(stations[idx]);
    }
  });

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > CLICK_TOLERANCE) return; // end of a drag, not a click
    onGlobeClick();
  }, [onGlobeClick]);

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 3, 5]} intensity={1.5} />
      <pointLight position={[-5, -3, -5]} intensity={0.5} color="#14b8a6" />

      {/* Earth */}
      <mesh ref={globeMeshRef} onClick={handleClick}>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <meshStandardMaterial map={earthTexture} roughness={0.6} metalness={0.05} />
      </mesh>

      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS + 0.05, 64, 64]} />
        <meshBasicMaterial color="#14b8a6" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>

      {stations.length > 0 && <StationPoints positions={stationCoords} />}

      {hasCoords(focusedStation) && <FocusedMarker station={focusedStation} />}

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom
        minDistance={MIN_DISTANCE}
        maxDistance={maxDistance}
        rotateSpeed={0.4}
        zoomSpeed={0.5}
        autoRotate={idle && !isPlaying && !centerStation}
        autoRotateSpeed={0.3}
        onStart={handleStart}
        onEnd={handleEnd}
      />
    </>
  );
};

export const Globe = (props: GlobeProps) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const handleZoom = useCallback((direction: 'in' | 'out') => {
    const controls = controlsRef.current;
    if (!controls) return;
    const camera = controls.object;
    const target = controls.target;
    const offset = camera.position.clone().sub(target);
    const distance = offset.length();
    const factor = direction === 'in' ? 0.8 : 1.25;
    const newDistance = Math.max(controls.minDistance, Math.min(controls.maxDistance, distance * factor));
    offset.normalize().multiplyScalar(newDistance);
    camera.position.copy(target).add(offset);
    controls.update();
  }, []);

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: FOV }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent', touchAction: 'none' }}
        aria-label="Interactive 3D globe of radio stations"
      >
        <Suspense fallback={null}>
          <GlobeScene {...props} controlsRef={controlsRef} />
        </Suspense>
      </Canvas>

      {/* Zoom controls */}
      <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-20">
        <button
          type="button"
          onClick={() => handleZoom('in')}
          className="glass w-10 h-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-primary hover:glow-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all"
          aria-label="Zoom in"
        >
          <Plus className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => handleZoom('out')}
          className="glass w-10 h-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-primary hover:glow-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all"
          aria-label="Zoom out"
        >
          <Minus className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
