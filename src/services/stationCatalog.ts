/**
 * Station catalogue rules shared by the app and the prerenderer:
 *
 * - dedupeStations() keeps one entry per real station. Radio Browser often lists the same
 *   station several times (resubmissions, a second bitrate, http and https copies).
 * - placeStations() gives every station a position on land in its own country. About half of
 *   Radio Browser's stations have no coordinates, and some have coordinates in the sea or in
 *   another country; those are placed near real stations of the same region or country, or in
 *   one of the country's main cities, and marked `approxLocation`.
 */
import type { RadioStation } from '@/data/radioStations';
import { COUNTRY_GEO, ODD_CCTLDS, VANITY_CCTLDS } from '@/data/countryGeo';
import { getWorldGeo, type City, type WorldGeo } from '@/lib/worldGeo';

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

/** Station objects whose own coordinates were checked and are fine. */
const verified = new WeakSet<RadioStation>();

/** Spread around a real station or a city: roughly the size of a city. */
const NEAR_STATION_RADIUS = 0.08;

/**
 * True when a point is on land and, when the country is known, inside that country.
 * `strict` (for positions we make up) also keeps the point about one grid cell (5 km)
 * away from any sea, lake or other country.
 */
export const isWellPlaced = (geo: WorldGeo, lat: number, lng: number, code: string | null, strict = false): boolean => {
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return false;
  const here = geo.countryAt(lat, lng);
  if (here === '') return false;
  const checkCountry = !!code && geo.hasCountry(code);
  if (strict) {
    const around = geo.countriesAround(lat, lng);
    return checkCountry ? around.every((c) => c === code) : around.every((c) => c !== '');
  }
  if (!checkCountry || here === code) return true;
  // Within a cell of the border: accept, the grid is only about 5 km fine.
  return geo.countriesAround(lat, lng).includes(code!);
};

/**
 * A point near the anchor that passes isWellPlaced (strict where possible), the same every
 * time for the same id. Falls back to the anchor itself, which callers have checked.
 */
const scatterOnLand = (
  geo: WorldGeo,
  id: string,
  code: string | null,
  anchor: [number, number],
  radius: number,
): [number, number] => {
  let fallback: [number, number] | null = null;
  for (let attempt = 0; attempt < 8; attempt++) {
    const r = radius * (1 - attempt / 8);
    const point = scatter(attempt ? `${id}:${attempt}` : id, anchor[0], anchor[1], r);
    if (isWellPlaced(geo, point[0], point[1], code, true)) return point;
    if (!fallback && isWellPlaced(geo, point[0], point[1], code)) fallback = point;
  }
  return fallback ?? anchor;
};

const distance2 = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const dLng = Math.abs(lng1 - lng2) > 180 ? 360 - Math.abs(lng1 - lng2) : Math.abs(lng1 - lng2);
  return (lat1 - lat2) ** 2 + (dLng * Math.cos(((lat1 + lat2) / 2) * (Math.PI / 180))) ** 2;
};

/**
 * A city of the station's country: the one named in its region text, else the nearest to
 * `near` (the station's own, wrong, coordinates), else one of the largest (capital most often).
 */
const pickCity = (geo: WorldGeo, s: RadioStation, code: string, near?: [number, number]): City | null => {
  const cities = geo.cities(code);
  if (!cities.length) return null;
  const region = regionOf(s);
  if (region) {
    const byName = cities.find((c) => fold(c.name) === region);
    if (byName) return byName;
    const byRegion = cities.find((c) => c.region && fold(c.region) === region);
    if (byRegion) return byRegion;
  }
  if (near) {
    let best = cities[0];
    let bestD = Infinity;
    for (const c of cities) {
      const d = distance2(near[0], near[1], c.lat, c.lng);
      if (d < bestD) [best, bestD] = [c, d];
    }
    return best;
  }
  const [u] = hash2(`${s.id}:city`);
  return cities[Math.floor(u * u * cities.length)];
};

const nearCity = (geo: WorldGeo, s: RadioStation, code: string, near?: [number, number]): [number, number] | null => {
  const city = pickCity(geo, s, code, near);
  return city ? scatterOnLand(geo, s.id, code, [city.lat, city.lng], NEAR_STATION_RADIUS / 2) : null;
};

const locate = (
  geo: WorldGeo,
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
    return scatterOnLand(geo, s.id, code, regionPool[Math.floor(u * regionPool.length)], NEAR_STATION_RADIUS);
  }
  const countryPool = byCountry.get(code);
  if (countryPool && countryPool.length >= 3) {
    return scatterOnLand(geo, s.id, code, countryPool[Math.floor(u * countryPool.length)], NEAR_STATION_RADIUS);
  }
  const city = nearCity(geo, s, code);
  if (city) return city;
  if (countryPool?.length) {
    return scatterOnLand(geo, s.id, code, countryPool[Math.floor(u * countryPool.length)], NEAR_STATION_RADIUS);
  }
  const centre = COUNTRY_GEO[code];
  if (centre && isWellPlaced(geo, centre[0], centre[1], code)) {
    return scatterOnLand(geo, s.id, code, [centre[0], centre[1]], NEAR_STATION_RADIUS);
  }
  return null;
};

/** True when the station's own coordinates are real and on land in its country. */
const ownCoordinatesFine = (geo: WorldGeo, s: RadioStation): boolean => {
  if (verified.has(s)) return true;
  if (!hasRealGeo(s) || !isWellPlaced(geo, s.latitude, s.longitude, stationCountry(s))) return false;
  verified.add(s);
  return true;
};

/** Same station with no position, so it is left off the globe. */
const unplaced = (s: RadioStation): RadioStation =>
  s.latitude === 0 && s.longitude === 0 && !s.approxLocation ? s : { ...s, latitude: 0, longitude: 0, approxLocation: false };

/**
 * Give every station a position on land in its own country.
 *
 * - Real coordinates on land in the station's country come back unchanged.
 * - Real coordinates in a sea, ocean or lake, or in another country, are moved to a city of
 *   the station's country (the one its region names, else the nearest) and marked `approxLocation`.
 * - Stations without coordinates are placed near real stations of the same region or country,
 *   else in one of the country's main cities, and marked `approxLocation`.
 *
 * Positions keep for the rest of the session. Stations that cannot be placed get 0,0 (not drawn).
 * Until loadWorldGeo() has finished nothing is checked or placed, so callers should wait for it
 * before drawing (see RadioPlayerContext).
 */
export const placeStations = (list: RadioStation[]): RadioStation[] => {
  const geo = getWorldGeo();
  if (!geo) return list;

  const byRegion = new Map<string, [number, number][]>();
  const byCountry = new Map<string, [number, number][]>();
  for (const s of list) {
    if (!ownCoordinatesFine(geo, s)) continue;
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
    const key = s.id.toLowerCase();
    let point = placements.get(key);
    if (!point) {
      if (ownCoordinatesFine(geo, s)) return s;
      const code = stationCountry(s);
      if (hasRealGeo(s)) {
        // Coordinates in the water or in the wrong country.
        point = code ? nearCity(geo, s, code, [s.latitude, s.longitude]) ?? undefined : undefined;
      } else if (s.approxLocation && hasGlobePosition(s) && isWellPlaced(geo, s.latitude, s.longitude, code)) {
        point = [s.latitude, s.longitude];
      } else {
        point = locate(geo, s, byRegion, byCountry) ?? undefined;
      }
      if (!point) return unplaced(s);
      placements.set(key, point);
    }
    if (s.approxLocation && s.latitude === point[0] && s.longitude === point[1]) return s;
    return { ...s, latitude: point[0], longitude: point[1], approxLocation: true };
  });
};

/** Merge new stations into a list: deduplicate, then place any without coordinates. */
export const mergeStations = (current: RadioStation[], incoming: RadioStation[]): RadioStation[] =>
  incoming.length === 0 && current.length > 0 ? current : placeStations(dedupeStations([...current, ...incoming]));
