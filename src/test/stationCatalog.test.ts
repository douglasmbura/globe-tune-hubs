import { beforeAll, describe, expect, it } from 'vitest';
import type { RadioStation } from '@/data/radioStations';
import {
  canonicalStationId,
  dedupeStations,
  hasGlobePosition,
  mergeStations,
  normalizeName,
  normalizeStreamUrl,
  isWellPlaced,
  placeStations,
  stationCountry,
} from '@/services/stationCatalog';
import { loadWorldGeo, type WorldGeo } from '@/lib/worldGeo';
import { COUNTRY_GEO } from '@/data/countryGeo';

let geo: WorldGeo;
beforeAll(async () => {
  geo = await loadWorldGeo();
});

let n = 0;
const station = (over: Partial<RadioStation> = {}): RadioStation => {
  n++;
  return {
    id: `00000000-0000-0000-0000-${String(n).padStart(12, '0')}`,
    name: `Station ${n}`,
    country: 'Kenya',
    countryCode: 'KE',
    city: 'Kenya',
    genre: 'pop',
    streamUrl: `https://stream.example.com/s${n}`,
    latitude: 0,
    longitude: 0,
    clickcount: 0,
    ...over,
  };
};

describe('normalizers', () => {
  it('ignores scheme, www, trailing slash, Shoutcast ";" and query in stream URLs', () => {
    expect(normalizeStreamUrl('https://www.Radio.com/live/;')).toBe(normalizeStreamUrl('http://radio.com/live?x=1'));
    expect(normalizeStreamUrl('http://radio.com:8000/live')).not.toBe(normalizeStreamUrl('http://radio.com/live'));
  });

  it('drops format words from names', () => {
    expect(normalizeName('Capital FM (128k AAC)')).toBe(normalizeName('capital fm'));
    expect(normalizeName('Radio Café')).toBe('radio cafe');
  });
});

describe('dedupeStations', () => {
  it('keeps the most listened copy when stream URLs match', () => {
    const low = station({ name: 'Classic 105', streamUrl: 'http://s.example.com/c105', clickcount: 3 });
    const high = station({ name: 'Classic 105 FM', streamUrl: 'https://s.example.com/c105/', clickcount: 90 });
    const out = dedupeStations([low, high]);
    expect(out.map((s) => s.id)).toEqual([high.id]);
    expect(canonicalStationId(low.id)).toBe(high.id);
  });

  it('merges same name in the same country and region, but not across countries or regions', () => {
    const a = station({ name: 'Kiss FM', clickcount: 50 });
    const b = station({ name: 'KISS FM 128k', clickcount: 5 });
    const c = station({ name: 'Kiss FM', countryCode: 'UA', country: 'Ukraine', city: 'Ukraine', clickcount: 1 });
    const d = station({ name: 'Kiss FM', countryCode: 'US', country: 'USA', city: 'Texas', clickcount: 1 });
    const e = station({ name: 'Kiss FM', countryCode: 'US', country: 'USA', city: 'Ohio', clickcount: 1 });
    expect(dedupeStations([a, b, c, d, e]).map((s) => s.id).sort()).toEqual([a.id, c.id, d.id, e.id].sort());
  });

  it('does not merge short generic names', () => {
    const a = station({ name: 'FM' });
    const b = station({ name: 'FM' });
    expect(dedupeStations([a, b])).toHaveLength(2);
  });

  it('sorts most listened first and drops repeated ids', () => {
    const a = station({ clickcount: 1 });
    const b = station({ clickcount: 10 });
    expect(dedupeStations([a, b, a]).map((s) => s.id)).toEqual([b.id, a.id]);
  });
});

describe('placeStations', () => {
  it('leaves stations with real coordinates alone', () => {
    const s = station({ latitude: -1.28, longitude: 36.82 });
    expect(placeStations([s])[0]).toBe(s);
  });

  it('places a station near real stations of the same region', () => {
    const mombasa = station({ city: 'Mombasa', latitude: -4.04, longitude: 39.66 });
    const nairobi = [1, 2, 3].map(() => station({ city: 'Nairobi', latitude: -1.28, longitude: 36.82 }));
    const unknown = station({ city: 'Mombasa' });
    const placed = placeStations([mombasa, ...nairobi, unknown]).at(-1)!;
    expect(placed.approxLocation).toBe(true);
    expect(Math.abs(placed.latitude - -4.04)).toBeLessThan(0.1);
    expect(Math.abs(placed.longitude - 39.66)).toBeLessThan(0.2);
  });

  it('falls back to a main city when the country has no located stations', () => {
    const s = station({ countryCode: 'IS', country: 'Iceland', city: 'Iceland' });
    const placed = placeStations([s])[0];
    expect(placed.approxLocation).toBe(true);
    expect(placed.latitude).toBeGreaterThan(62);
    expect(placed.latitude).toBeLessThan(67);
    expect(geo.countryAt(placed.latitude, placed.longitude)).toBe('IS');
  });

  it('uses the city named in the station region', () => {
    const s = station({ countryCode: 'KE', city: 'Kisumu' });
    const placed = placeStations([s])[0];
    expect(Math.abs(placed.latitude - -0.09)).toBeLessThan(0.1);
    expect(Math.abs(placed.longitude - 34.75)).toBeLessThan(0.15);
  });

  it('guesses the country from the website domain, ignoring vanity domains like .fm', () => {
    expect(stationCountry(station({ countryCode: '', homepage: 'https://radio.example.de/' }))).toBe('DE');
    expect(stationCountry(station({ countryCode: '', homepage: 'https://example.co.uk' }))).toBe('GB');
    expect(stationCountry(station({ countryCode: '', homepage: 'https://best.fm', streamUrl: 'https://cdn.example.com/x' }))).toBeNull();
  });

  it('leaves stations with no country off the globe', () => {
    const s = station({ countryCode: '', homepage: '', streamUrl: 'https://cdn.example.com/x' });
    expect(hasGlobePosition(placeStations([s])[0])).toBe(false);
  });

  it('keeps an estimated position stable as more stations load', () => {
    const s = station({ countryCode: 'NO', country: 'Norway', city: 'Norway' });
    const first = placeStations([s])[0];
    const more = [1, 2, 3, 4].map((i) => station({ countryCode: 'NO', latitude: 59 + i, longitude: 10 }));
    const second = placeStations([s, ...more])[0];
    expect([second.latitude, second.longitude]).toEqual([first.latitude, first.longitude]);
  });
});

describe('mergeStations', () => {
  it('dedupes and places in one step', () => {
    const a = station({ name: 'Radio Citizen', latitude: -1.28, longitude: 36.82, clickcount: 100 });
    const dup = station({ name: 'Radio Citizen', clickcount: 1 });
    const other = station({ name: 'Ghetto Radio' });
    const out = mergeStations([a], [dup, other]);
    expect(out.map((s) => s.id)).toEqual([a.id, other.id]);
    expect(out.every(hasGlobePosition)).toBe(true);
  });
});

describe('keeping markers on land', () => {
  it('knows seas, oceans and lakes from land', () => {
    expect(isWellPlaced(geo, 0, -30, null)).toBe(false); // Atlantic
    expect(isWellPlaced(geo, -20, 80, null)).toBe(false); // Indian Ocean
    expect(isWellPlaced(geo, 42, 50.5, null)).toBe(false); // Caspian Sea
    expect(isWellPlaced(geo, -1, 33, 'UG')).toBe(false); // Lake Victoria
    expect(isWellPlaced(geo, 47.7, -87.5, 'US')).toBe(false); // Lake Superior
    expect(isWellPlaced(geo, 43, 5, 'FR')).toBe(false); // Mediterranean off Marseille
    expect(isWellPlaced(geo, -1.28, 36.82, 'KE')).toBe(true); // Nairobi
    expect(isWellPlaced(geo, 48.85, 2.35, 'FR')).toBe(true); // Paris
    expect(isWellPlaced(geo, 48.85, 2.35, 'DE')).toBe(false); // Paris is not in Germany
  });

  it('moves real coordinates in the sea to a city of the station country', () => {
    const s = station({ countryCode: 'KE', latitude: -3, longitude: 45 });
    const placed = placeStations([s])[0];
    expect(placed.approxLocation).toBe(true);
    expect(geo.countryAt(placed.latitude, placed.longitude)).toBe('KE');
  });

  it('moves real coordinates in a lake to land', () => {
    const s = station({ countryCode: 'UG', country: 'Uganda', city: 'Uganda', latitude: -1, longitude: 33 });
    const placed = placeStations([s])[0];
    expect(isWellPlaced(geo, placed.latitude, placed.longitude, 'UG')).toBe(true);
  });

  it('moves real coordinates in another country into the station country', () => {
    const s = station({ countryCode: 'DE', country: 'Germany', city: 'Germany', latitude: 48.85, longitude: 2.35 });
    const placed = placeStations([s])[0];
    expect(geo.countryAt(placed.latitude, placed.longitude)).toBe('DE');
  });

  it('has every listed city on land in its country', () => {
    for (const code of Object.keys(COUNTRY_GEO)) {
      for (const c of geo.cities(code)) {
        expect(isWellPlaced(geo, c.lat, c.lng, code), `${code} ${c.name}`).toBe(true);
      }
    }
  });

  it('places stations without coordinates on land, also in island and coastal countries', () => {
    const codes = ['MV', 'BS', 'FJ', 'KI', 'PH', 'ID', 'JP', 'NO', 'CL', 'GR', 'HR', 'NZ', 'MT', 'CV', 'SC', 'MU', 'TO', 'UG', 'MW', 'DK'];
    for (const code of codes) {
      const list = Array.from({ length: 40 }, (_, i) => station({ countryCode: code, country: code, city: i % 2 ? code : '' }));
      for (const placed of placeStations(list)) {
        if (!hasGlobePosition(placed)) continue;
        expect(isWellPlaced(geo, placed.latitude, placed.longitude, code), `${code} ${placed.latitude},${placed.longitude}`).toBe(true);
      }
    }
  });

  it('keeps stations scattered around coastal stations off the water', () => {
    const coastal = [
      ['AU', -33.87, 151.21], ['IN', 18.94, 72.83], ['NG', 6.45, 3.4], ['US', 40.71, -74.0], ['BR', -22.91, -43.2],
    ] as const;
    for (const [code, lat, lng] of coastal) {
      const real = [1, 2, 3].map(() => station({ countryCode: code, latitude: lat, longitude: lng }));
      const list = Array.from({ length: 60 }, () => station({ countryCode: code }));
      for (const placed of placeStations([...real, ...list]).slice(3)) {
        expect(geo.countryAt(placed.latitude, placed.longitude), `${code} ${placed.latitude},${placed.longitude}`).toBe(code);
      }
    }
  });
});
