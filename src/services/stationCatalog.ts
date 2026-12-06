/**
 * Station catalogue rules shared by the app and the prerenderer:
 *
 * - dedupeStations() keeps one entry per real station. Radio Browser often lists the same
 *   station several times (resubmissions, a second bitrate, http and https copies).
 * - placeStations() gives every station a position on the globe. About half of Radio Browser's
 *   stations have no coordinates; those are placed near real stations of the same region or
 *   country (falling back to the country's centre), and marked `approxLocation`.
 */
import type { RadioStation } from '@/data/radioStations';
import { COUNTRY_GEO, ODD_CCTLDS, VANITY_CCTLDS } from '@/data/countryGeo';

// ─── Deduplication ───────────────────────────────────────────────────

/** Words that describe a stream's format rather than the station ("Radio X 128k AAC"). */
const FORMAT_WORDS = /\b(\d{2,3}\s?k(?:bps|b)?|\d{2,3}\s?kbit|mp3|aacp?|aac\+|ogg|opus|flac|hq|lq|hd|low|high|mobile|stream|hls|ssl|https?)\b/g;

const fold = (text: string): string =>
  text.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Station name without format words, punctuation or case. */
export const normalizeName = (name: string): string =>
  fold(name).replace(FORMAT_WORDS, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/** Stream URL without scheme, query, trailing slash or Shoutcast's ";" suffix. */
export const normalizeStreamUrl = (url: string): string => {
  try {
    const u = new URL(url.trim());
    const port = u.port && u.port !== '80' && u.port !== '443' ? `:${u.port}` : '';
    return (u.hostname.replace(/^www\./, '') + port + u.pathname).replace(/[/;]+$/, '').toLowerCase();
  } catch {
    return url.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/[?#].*$/, '').replace(/[/;]+$/, '');
  }
};

/** Region text as Radio Browser gives it ("state"); empty when it only repeats the country. */
const regionOf = (s: RadioStation): string => (s.city && s.city !== s.country ? fold(s.city).trim() : '');

/** Keys per station object; the shared list is re-merged on every batch, so this saves re-parsing URLs. */
const keyCache = new WeakMap<RadioStation, string[]>();

const dedupeKeys = (s: RadioStation): string[] => {
  const cached = keyCache.get(s);
  if (cached) return cached;
  const keys: string[] = [];
  const url = normalizeStreamUrl(s.streamUrl);
  if (url) keys.push(`u:${url}`);
  const name = normalizeName(s.name);
  // Very short names ("FM", "Radio 1") are too generic to merge on name alone.
  if (name.replace(/\s/g, '').length >= 4) {
    keys.push(`n:${(s.countryCode || '').toUpperCase()}|${regionOf(s)}|${name}`);
  }
  keyCache.set(s, keys);
  return keys;
};

/** Dropped duplicate id -> id of the station kept in its place. */
const aliases = new Map<string, string>();

/** The id a station is listed under after deduplication (itself unless it was a duplicate). */
export const canonicalStationId = (id: string): string => {
  let current = id.toLowerCase();
  for (let i = 0; i < 5 && aliases.has(current); i++) current = aliases.get(current)!;
  return current;
};

const rank = (s: RadioStation): number =>
  (s.clickcount ?? 0) * 4 + (hasRealGeo(s) ? 2 : 0) + (s.streamUrl.startsWith('https://') ? 1 : 0);

/**
 * One entry per station, most listened first. Two entries are the same station when their
 * stream URLs match, or when their names match within the same country and region.
 * The most listened copy wins (ties go to the one with coordinates, then to https).
 */
export const dedupeStations = (list: RadioStation[]): RadioStation[] => {
  const ranked = list.map((s) => ({ s, r: rank(s) })).sort((a, b) => b.r - a.r);
  const claimed = new Map<string, RadioStation>();
  const seenIds = new Set<string>();
  const out: RadioStation[] = [];
  for (const { s } of ranked) {
    const id = s.id.toLowerCase();
    if (seenIds.has(id)) continue;
    const keys = dedupeKeys(s);
    const winner = keys.map((k) => claimed.get(k)).find(Boolean);
    if (winner) {
      if (winner.id.toLowerCase() !== id) aliases.set(id, winner.id.toLowerCase());
      // Remember the loser's other keys too, so a third copy matching only those also merges.
      for (const k of keys) if (!claimed.has(k)) claimed.set(k, winner);
      continue;
    }
    seenIds.add(id);
    for (const k of keys) claimed.set(k, s);
    out.push(s);
  }
  return out;
};

// ─── Placement on the globe ──────────────────────────────────────────

/** True when the station carries coordinates from its source (not an approximation). */
export const hasRealGeo = (s: Pick<RadioStation, 'latitude' | 'longitude' | 'approxLocation'>): boolean =>
  !s.approxLocation &&
  Number.isFinite(s.latitude) &&
  Number.isFinite(s.longitude) &&
  Math.abs(s.latitude) <= 90 &&
  Math.abs(s.longitude) <= 180 &&
  !(s.latitude === 0 && s.longitude === 0);

/** True when the station can be drawn on the globe (real or approximate position). */
export const hasGlobePosition = (s: Pick<RadioStation, 'latitude' | 'longitude' | 'approxLocation'>): boolean =>
  hasRealGeo(s) || (!!s.approxLocation && Number.isFinite(s.latitude) && Number.isFinite(s.longitude));

const hostCountry = (url: string | undefined): string | null => {
  if (!url) return null;
  try {
    const tld = new URL(url).hostname.split('.').pop()?.toLowerCase() ?? '';
    if (tld.length !== 2 || VANITY_CCTLDS.has(tld)) return null;
    const code = ODD_CCTLDS[tld] ?? tld.toUpperCase();
    return COUNTRY_GEO[code] ? code : null;
  } catch {
    return null;
  }
};

/** ISO country code from the station, or guessed from its website's or stream's domain. */
export const stationCountry = (s: RadioStation): string | null => {
  const code = (s.countryCode || '').toUpperCase();
  if (/^[A-Z]{2}$/.test(code)) return code;
  return hostCountry(s.homepage) ?? hostCountry(s.streamUrl);
};

/** Two stable pseudo-random numbers in [0, 1) from a station id. */
const hash2 = (id: string): [number, number] => {
  let a = 2166136261;
  let b = 5381;
  for (let i = 0; i < id.length; i++) {
    const c = id.charCodeAt(i);
    a = Math.imul(a ^ c, 16777619);
    b = (Math.imul(b, 33) + c) | 0;
  }
  return [(a >>> 0) / 4294967296, (b >>> 0) / 4294967296];
};

const clampLat = (lat: number) => Math.max(-85, Math.min(85, lat));
const wrapLng = (lng: number) => ((((lng + 180) % 360) + 360) % 360) - 180;

/** A point within `radius` degrees of the anchor, the same every time for the same id. */
const scatter = (id: string, lat: number, lng: number, radius: number): [number, number] => {
  const [u, v] = hash2(id);
  const r = radius * Math.sqrt(u);
  const angle = v * Math.PI * 2;
  const lngScale = Math.max(0.2, Math.cos((lat * Math.PI) / 180));
  return [clampLat(lat + r * Math.sin(angle)), wrapLng(lng + (r * Math.cos(angle)) / lngScale)];
};

/** Positions already given out, so an approximate marker never jumps while more stations load. */
const placements = new Map<string, [number, number]>();

/** Spread around a real station: roughly the size of a city. */
const NEAR_STATION_RADIUS = 0.08;

const locate = (
  s: RadioStation,
  byRegion: Map<string, [number, number][]>,
  byCountry: Map<string, [number, number][]>,
): [number, number] | null => {
  const code = stationCountry(s);
  if (!code) return null;
  const [u] = hash2(`${s.id}:pick`);
  const region = regionOf(s);
  const regionPool = region ? byRegion.get(`${code}|${region}`) : undefined;
  if (regionPool?.length) {
    const [lat, lng] = regionPool[Math.floor(u * regionPool.length)];
    return scatter(s.id, lat, lng, NEAR_STATION_RADIUS);
  }
  const countryPool = byCountry.get(code);
  if (countryPool && countryPool.length >= 3) {
    const [lat, lng] = countryPool[Math.floor(u * countryPool.length)];
    return scatter(s.id, lat, lng, NEAR_STATION_RADIUS);
  }
  const geo = COUNTRY_GEO[code];
  if (geo) {
    // Spread over a quarter of the country's width, at most 2 degrees.
    const radius = Math.min(2, (Math.sqrt(geo[2]) / 111) * 0.25);
    return scatter(s.id, geo[0], geo[1], Math.max(0.05, radius));
  }
  if (countryPool?.length) {
    const [lat, lng] = countryPool[Math.floor(u * countryPool.length)];
    return scatter(s.id, lat, lng, NEAR_STATION_RADIUS);
  }
  return null;
};

/**
 * Fill in coordinates for stations that have none. Stations with real coordinates come back
 * unchanged. Placed stations get `approxLocation: true` and keep the same position for the
 * rest of the session. Stations with no usable country stay at 0,0 (not drawn).
 */
export const placeStations = (list: RadioStation[]): RadioStation[] => {
  const byRegion = new Map<string, [number, number][]>();
  const byCountry = new Map<string, [number, number][]>();
  for (const s of list) {
    if (!hasRealGeo(s)) continue;
    const code = (s.countryCode || '').toUpperCase();
    if (!code) continue;
    const point: [number, number] = [s.latitude, s.longitude];
    (byCountry.get(code) ?? byCountry.set(code, []).get(code)!).push(point);
    const region = regionOf(s);
    if (region) {
      const key = `${code}|${region}`;
      (byRegion.get(key) ?? byRegion.set(key, []).get(key)!).push(point);
    }
  }

  return list.map((s) => {
    if (hasRealGeo(s)) return s;
    const key = s.id.toLowerCase();
    let point = placements.get(key);
    if (!point) {
      if (s.approxLocation && hasGlobePosition(s)) {
        point = [s.latitude, s.longitude];
      } else {
        const found = locate(s, byRegion, byCountry);
        if (!found) return s;
        point = found;
      }
      placements.set(key, point);
    }
    if (s.approxLocation && s.latitude === point[0] && s.longitude === point[1]) return s;
    return { ...s, latitude: point[0], longitude: point[1], approxLocation: true };
  });
};

/** Merge new stations into a list: deduplicate, then place any without coordinates. */
export const mergeStations = (current: RadioStation[], incoming: RadioStation[]): RadioStation[] =>
  incoming.length === 0 && current.length > 0 ? current : placeStations(dedupeStations([...current, ...incoming]));
