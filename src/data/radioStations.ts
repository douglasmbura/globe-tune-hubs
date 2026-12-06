export interface RadioStation {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  city: string;
  genre: string;
  streamUrl: string;
  latitude: number;
  longitude: number;
  language?: string;
  favicon?: string;
  clickcount?: number;
  /** All tags from Radio Browser, lower case. */
  tags?: string[];
  homepage?: string;
  bitrate?: number;
  codec?: string;
  /** True when Radio Browser had no coordinates and the position was estimated from the station's region or country. */
  approxLocation?: boolean;
}

export const getCountries = (stations: RadioStation[]): string[] => {
  const countries = new Set(stations.map(s => s.country));
  return Array.from(countries).sort();
};

export const searchStations = (stations: RadioStation[], query: string): RadioStation[] => {
  const q = query.toLowerCase();
  return stations.filter(
    s =>
      s.name.toLowerCase().includes(q) ||
      s.country.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.genre.toLowerCase().includes(q)
  );
};
