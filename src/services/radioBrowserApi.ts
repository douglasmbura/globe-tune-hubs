import { RadioStation } from '@/data/radioStations';
import { hasGlobePosition } from './stationCatalog';

// ─── Radio Browser API ───────────────────────────────────────────────
//
// Radio Browser (https://www.radio-browser.info) is CartoFM's only station source: an open,
// community-maintained directory (public-domain data) with stable station UUIDs, coordinates,
// tags, click counts and a regular stream health check (`hidebroken=true` drops stations whose
// stream failed its last check). Duplicates and missing coordinates are handled in stationCatalog.ts.

const API_SERVERS = [
  'https://de1.api.radio-browser.info',
  'https://nl1.api.radio-browser.info',
  'https://at1.api.radio-browser.info',
  'https://de2.api.radio-browser.info',
  'https://fi1.api.radio-browser.info',
];

interface RadioBrowserStation {
  stationuuid: string;
  name: string;
  url: string;
  url_resolved: string;
  country: string;
  countrycode: string;
  state: string;
  tags: string;
  language: string;
  geo_lat: number | null;
  geo_long: number | null;
  favicon: string;
  clickcount: number;
  homepage?: string;
  bitrate?: number;
  codec?: string;
}

const mapStation = (s: RadioBrowserStation): RadioStation => ({
  id: s.stationuuid,
  name: s.name.trim(),
  country: s.country,
  countryCode: s.countrycode,
  city: s.state || s.country,
  genre: s.tags ? s.tags.split(',')[0].trim() : 'Radio',
  streamUrl: s.url_resolved || s.url,
  latitude: Number(s.geo_lat) || 0,
  longitude: Number(s.geo_long) || 0,
  language: s.language,
  favicon: s.favicon,
  clickcount: s.clickcount,
  tags: s.tags ? s.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean).slice(0, 12) : [],
  homepage: s.homepage || undefined,
  bitrate: s.bitrate || undefined,
  codec: s.codec || undefined,
});

const isValidStation = (s: RadioBrowserStation): boolean =>
  !!s.stationuuid && (s.name ?? '').trim().length > 0 && /^https?:\/\//i.test(s.url_resolved || s.url || '');

/** Mirrors that answered recently first. Refreshed from Radio Browser's own server list if all fail. */
let servers = [...API_SERVERS];
let discovery: Promise<void> | null = null;

/** Radio Browser asks clients to discover mirrors instead of hard-coding one. */
const discoverServers = (): Promise<void> => {
  discovery ??= fetch('https://all.api.radio-browser.info/json/servers')
    .then((res) => (res.ok ? res.json() : []))
    .then((list: { name?: string }[]) => {
      const names = [...new Set(list.map((s) => s.name).filter((n): n is string => !!n && /\.api\.radio-browser\.info$/.test(n)))];
      if (names.length) servers = [...new Set([...servers, ...names.map((n) => `https://${n}`)])];
    })
    .catch(() => undefined);
  return discovery;
};

type Attempt<T> = { ok: boolean; value?: T; error?: unknown };

const tryServers = async <T,>(pathAndQuery: string): Promise<Attempt<T>> => {
  let error: unknown;
  for (const server of servers) {
    try {
      const res = await fetch(`${server}${pathAndQuery}`);
      if (res.ok) {
        // Prefer the mirror that answered for the next request.
        if (servers[0] !== server) servers = [server, ...servers.filter((s) => s !== server)];
        return { ok: true, value: (await res.json()) as T };
      }
      error = new Error(`HTTP ${res.status} from ${server}`);
    } catch (err) {
      error = err;
    }
  }
  return { ok: false, error };
};

/** GET a JSON path from the first Radio Browser mirror that answers. */
const fetchWithFallback = async <T,>(pathAndQuery: string): Promise<T> => {
  let result = await tryServers<T>(pathAndQuery);
  if (!result.ok) {
    const before = servers.length;
    await discoverServers();
    if (servers.length > before) result = await tryServers<T>(pathAndQuery);
  }
  if (result.ok) return result.value as T;
  throw result.error;
};

/** All stations for one country, most listened first. Used by country pages. */
export const fetchCountryStations = async (countryCode: string, limit = 1000): Promise<RadioStation[]> => {
  const data = await fetchWithFallback<RadioBrowserStation[]>(
    `/json/stations/bycountrycodeexact/${encodeURIComponent(countryCode.toUpperCase())}?hidebroken=true&order=clickcount&reverse=true&limit=${limit}`,
  );
  return data.filter(isValidStation).map(mapStation);
};

/** Most-listened stations carrying any of the given tags (exact tag match), merged and de-duplicated. */
export const fetchTagStations = async (tags: string[], limit = 300): Promise<RadioStation[]> => {
  const lists = await Promise.all(
    tags.map((tag) =>
      fetchWithFallback<RadioBrowserStation[]>(
        `/json/stations/bytagexact/${encodeURIComponent(tag)}?hidebroken=true&order=clickcount&reverse=true&limit=${limit}`,
      ).catch(() => [] as RadioBrowserStation[]),
    ),
  );
  const seen = new Set<string>();
  return lists
    .flat()
    .filter((s) => isValidStation(s) && !seen.has(s.stationuuid) && seen.add(s.stationuuid))
    .sort((a, b) => b.clickcount - a.clickcount)
    .slice(0, limit)
    .map(mapStation);
};

/** One station by its Radio Browser UUID, or null if it no longer exists. */
export const fetchStationById = async (id: string): Promise<RadioStation | null> => {
  const data = await fetchWithFallback<RadioBrowserStation[]>(`/json/stations/byuuid/${encodeURIComponent(id)}`);
  const s = data.find(isValidStation);
  return s ? mapStation(s) : null;
};

/** Station count per ISO country code, from one small request. */
export const fetchCountryCounts = async (): Promise<Record<string, number>> => {
  const data = await fetchWithFallback<{ iso_3166_1: string; stationcount: number }[]>('/json/countries?hidebroken=true');
  const counts: Record<string, number> = {};
  for (const c of data) {
    if (c.iso_3166_1) counts[c.iso_3166_1.toUpperCase()] = (counts[c.iso_3166_1.toUpperCase()] ?? 0) + c.stationcount;
  }
  return counts;
};

// ─── Worldwide list ──────────────────────────────────────────────────

const FIRST_BATCH = 5000;
const BATCH_SIZE = 10000;

const fetchBatch = async (offset: number, limit: number): Promise<{ stations: RadioStation[]; received: number }> => {
  const data = await fetchWithFallback<RadioBrowserStation[]>(
    `/json/stations?limit=${limit}&offset=${offset}&hidebroken=true&order=clickcount&reverse=true`,
  );
  return { stations: data.filter(isValidStation).map(mapStation), received: data.length };
};

/** The most listened stations, for the first globe render. */
export const fetchInitialStations = async (): Promise<RadioStation[]> => (await fetchBatch(0, FIRST_BATCH)).stations;

/**
 * Load the rest of Radio Browser's working stations in batches after the first render.
 * Each batch is handed to onBatch as it arrives; the caller deduplicates and places them.
 */
export const fetchRemainingStations = async (
  onBatch: (stations: RadioStation[]) => void,
  onComplete?: (total: number) => void,
): Promise<void> => {
  let offset = FIRST_BATCH;
  let total = 0;
  let failures = 0;
  while (failures < 3) {
    try {
      const { stations, received } = await fetchBatch(offset, BATCH_SIZE);
      failures = 0;
      if (stations.length) {
        onBatch(stations);
        total += stations.length;
      }
      if (received < BATCH_SIZE) break; // last page
      offset += BATCH_SIZE;
      await new Promise((r) => setTimeout(r, 300));
    } catch (err) {
      failures++;
      console.warn(`Station batch at offset ${offset} failed (attempt ${failures})`, err);
      await new Promise((r) => setTimeout(r, 1000 * failures));
    }
  }
  onComplete?.(total);
};

/** True when a station can be drawn on the globe (real or estimated position). */
export const stationHasGeo = hasGlobePosition;
