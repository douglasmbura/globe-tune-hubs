import { describe, expect, it } from 'vitest';
import type { RadioStation } from '@/data/radioStations';
import {
  canonicalStationId,
  dedupeStations,
  hasGlobePosition,
  mergeStations,
  normalizeName,
  normalizeStreamUrl,
  placeStations,
  stationCountry,
} from '@/services/stationCatalog';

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

  it('falls back to the country centre when the country has no located stations', () => {
    const s = station({ countryCode: 'IS', country: 'Iceland', city: 'Iceland' });
    const placed = placeStations([s])[0];
    expect(placed.approxLocation).toBe(true);
    expect(placed.latitude).toBeGreaterThan(62);
    expect(placed.latitude).toBeLessThan(67);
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
