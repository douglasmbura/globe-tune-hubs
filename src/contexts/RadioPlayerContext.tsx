import { createContext, useContext, ReactNode, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRadioPlayer } from '@/hooks/useRadioPlayer';
import { useEqualizer } from '@/hooks/useEqualizer';
import type { EQPreset } from '@/components/Equalizer';
import { useFavorites } from '@/hooks/useFavorites';
import { RadioStation } from '@/data/radioStations';
import { fetchCountryStations, fetchInitialStations, fetchRemainingStations, stationHasGeo } from '@/services/radioBrowserApi';

interface RadioPlayerContextType {
  currentStation: RadioStation | null;
  isPlaying: boolean;
  isLoading: boolean;
  volume: number;
  error: string | null;
  play: (station: RadioStation) => void;
  pause: () => void;
  setVolume: (volume: number) => void;
  stop: () => void;
  audioElement: HTMLAudioElement | null;
  bands: number[];
  activePreset: string;
  updateBands: (bands: number[]) => void;
  applyPreset: (preset: EQPreset) => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  favoriteIds: Set<string>;
  // Shared stations
  stations: RadioStation[];
  geoStations: RadioStation[];
  isLoadingStations: boolean;
  isBackgroundLoading: boolean;
  /** Start loading the worldwide station list (globe page). Safe to call repeatedly. */
  requestAllStations: () => void;
  /** Load one country's stations (country pages). Resolves when they are in `stations`. */
  requestCountryStations: (countryCode: string) => Promise<void>;
  /** Merge stations fetched elsewhere (genre and station pages) into the shared list. */
  addStations: (list: RadioStation[]) => void;
}

const RadioPlayerContext = createContext<RadioPlayerContextType | null>(null);

declare global {
  interface Window {
    /** Stations embedded in prerendered pages so lists show before the API answers. */
    __CARTOFM_SEED__?: RadioStation[];
  }
}

const readSeed = (): RadioStation[] =>
  typeof window !== 'undefined' && Array.isArray(window.__CARTOFM_SEED__) ? window.__CARTOFM_SEED__ : [];

/** Append stations whose id is not already present. */
const mergeById = (stations: RadioStation[], extra: RadioStation[]): RadioStation[] => {
  if (extra.length === 0) return stations;
  const ids = new Set(stations.map((s) => s.id));
  const fresh = extra.filter((s) => !ids.has(s.id));
  return fresh.length ? [...stations, ...fresh] : stations;
};

interface RadioPlayerProviderProps {
  children: ReactNode;
  /** Stations to show before the API responds (prerendering passes these on the server). */
  seedStations?: RadioStation[];
}

export const RadioPlayerProvider = ({ children, seedStations }: RadioPlayerProviderProps) => {
  const player = useRadioPlayer();
  const { bands, activePreset, updateBands, applyPreset, initEQ } = useEqualizer();
  const { toggleFavorite, isFavorite, favoriteIds } = useFavorites();

  // Shared station state - loaded once, used everywhere
  const [seed] = useState<RadioStation[]>(() => seedStations ?? readSeed());
  const [stations, setStations] = useState<RadioStation[]>(seed);
  // True until the worldwide list arrives; only the globe page waits on it.
  const [isLoadingStations, setIsLoadingStations] = useState(true);
  const [isBackgroundLoading, setIsBackgroundLoading] = useState(false);

  const geoStations = useMemo(() => stations.filter(stationHasGeo), [stations]);

  // The worldwide list is large (tens of thousands of stations), so it only loads
  // when a page asks for it. Country pages load just their own country.
  const allRequested = useRef(false);
  const unmounted = useRef(false);
  useEffect(() => () => { unmounted.current = true; }, []);

  const requestAllStations = useCallback(() => {
    if (allRequested.current) return;
    allRequested.current = true;
    setIsLoadingStations(true);
    fetchInitialStations()
      .then((initial) => {
        if (unmounted.current) return;
        // API results first so the globe order stays "most listened first".
        setStations((prev) => mergeById(initial, prev));
        setIsLoadingStations(false);
        setIsBackgroundLoading(true);
        fetchRemainingStations(
          (batch) => { if (!unmounted.current) setStations((prev) => mergeById(prev, batch)); },
          () => { if (!unmounted.current) setIsBackgroundLoading(false); },
        );
      })
      .catch((err) => {
        console.error('Failed to load stations:', err);
        if (!unmounted.current) setIsLoadingStations(false);
      });
  }, []);

  const addStations = useCallback((list: RadioStation[]) => {
    setStations((prev) => mergeById(prev, list));
  }, []);

  const countryRequests = useRef(new Map<string, Promise<void>>());
  const requestCountryStations = useCallback((countryCode: string) => {
    const code = countryCode.toUpperCase();
    let pending = countryRequests.current.get(code);
    if (!pending) {
      pending = fetchCountryStations(code)
        .then((list) => { if (!unmounted.current) setStations((prev) => mergeById(prev, list)); })
        .catch((err) => {
          console.error(`Failed to load stations for ${code}:`, err);
          countryRequests.current.delete(code); // allow a retry on next visit
        });
      countryRequests.current.set(code, pending);
    }
    return pending;
  }, []);

  useEffect(() => {
    if (player.audioElement) {
      initEQ(player.audioElement);
    }
  }, [player.audioElement, initEQ]);

  const handlePlay = useCallback((station: RadioStation) => {
    if (player.audioElement) {
      initEQ(player.audioElement);
    }
    player.play(station);
  }, [player.audioElement, initEQ, player.play]);

  return (
    <RadioPlayerContext.Provider value={{
      ...player,
      play: handlePlay,
      bands,
      activePreset,
      updateBands,
      applyPreset,
      toggleFavorite,
      isFavorite,
      favoriteIds,
      stations,
      geoStations,
      isLoadingStations,
      isBackgroundLoading,
      requestAllStations,
      requestCountryStations,
      addStations,
    }}>
      {children}
    </RadioPlayerContext.Provider>
  );
};

export const useGlobalPlayer = () => {
  const ctx = useContext(RadioPlayerContext);
  if (!ctx) throw new Error('useGlobalPlayer must be used within RadioPlayerProvider');
  return ctx;
};
