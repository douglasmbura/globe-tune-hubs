import type { RadioStation } from '@/data/radioStations';

const UUID_RE = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

/** URL-safe slug from a station name (keeps letters from any script). */
export const slugify = (name: string): string =>
  name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'station';

/** Station page path: /stations/{name-slug}-{uuid}. Only Radio Browser stations (UUID ids) get pages. */
export const stationPath = (station: Pick<RadioStation, 'id' | 'name'>): string | null =>
  UUID_RE.test(station.id) ? `/stations/${slugify(station.name)}-${station.id.toLowerCase()}` : null;

/** Extract the station UUID from the last path segment. */
export const parseStationId = (param: string | undefined): string | null => param?.match(UUID_RE)?.[1]?.toLowerCase() ?? null;
