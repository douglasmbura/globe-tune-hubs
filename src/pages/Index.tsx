import { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { m } from 'framer-motion';
import { Header } from '@/components/Header';
import { PlayerControls } from '@/components/PlayerControls';
import { StationList } from '@/components/StationList';
import { InfoModal } from '@/components/InfoModal';
import { FocusCircle } from '@/components/FocusCircle';
import { GlobeLoader } from '@/components/GlobeLoader';
import { loadGlobe } from '@/lib/loadGlobe';
import { SEOHead } from '@/components/SEOHead';
import { useGlobalPlayer } from '@/contexts/RadioPlayerContext';
import { RadioStation } from '@/data/radioStations';
import { useUrlLang } from '@/components/LocalizedLink';
import { seoCopy } from '@/i18n/seoContent';
import { graph, organizationLd, webApplicationLd, websiteLd } from '@/lib/structuredData';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';
import { HomeGuide } from '@/components/HomeGuide';

if (typeof window !== 'undefined') void loadGlobe();
const Globe = lazy(() => loadGlobe().then((mod) => ({ default: mod.Globe })));

/** While a station is playing, a new station under the reticle starts after this pause. */
const RETUNE_DELAY_MS = 700;

const Index = () => {
  const [focusedStation, setFocusedStation] = useState<RadioStation | null>(null);
  const [isStationListOpen, setIsStationListOpen] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isGlobeReady, setIsGlobeReady] = useState(false);
  const handleGlobeReady = useCallback(() => setIsGlobeReady(true), []);
  // WebGL only exists in the browser; the prerendered page ships the loader instead.
  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);
  const { t } = useTranslation();
  const copy = seoCopy(useUrlLang());

  const {
    stations, geoStations, isLoadingStations, isBackgroundLoading,
    currentStation, isPlaying, isLoading, volume, error,
    play, pause, setVolume, stop, audioElement,
    bands, activePreset, updateBands, applyPreset,
    toggleFavorite, isFavorite, favoriteIds,
    requestAllStations,
  } = useGlobalPlayer();

  useEffect(() => { requestAllStations(); }, [requestAllStations]);

  const handlePlay = useCallback((station: RadioStation) => {
    play(station);
  }, [play]);

  // Steering the globe while listening retunes to the station under the reticle, but only
  // once it rests there, so sweeping across a continent does not start dozens of streams.
  useEffect(() => {
    if (!isPlaying || !focusedStation || focusedStation.id === currentStation?.id) return;
    const t = setTimeout(() => handlePlay(focusedStation), RETUNE_DELAY_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusedStation]);

  const handleGlobeClick = useCallback(() => {
    if (focusedStation) handlePlay(focusedStation);
  }, [focusedStation, handlePlay]);

  const handleStationSelect = useCallback((station: RadioStation) => {
    handlePlay(station);
    setIsStationListOpen(false);
  }, [handlePlay]);

  const isReady = isGlobeReady && !isLoadingStations;

  const jsonLd = graph(websiteLd(), organizationLd(), webApplicationLd(copy.homeDescription));

  return (
    <div className="min-h-screen overflow-x-hidden">
      <SEOHead
        title={copy.homeTitle}
        description={copy.homeDescription}
        jsonLd={jsonLd}
      />

      <Header
        onMenuClick={() => setIsStationListOpen(true)}
        onInfoClick={() => setIsInfoModalOpen(true)}
        stationCount={stations.length}
        isBackgroundLoading={isBackgroundLoading}
        currentStation={currentStation}
        isPlaying={isPlaying}
        favoriteCount={favoriteIds.size}
        favoriteStations={stations.filter(s => favoriteIds.has(s.id))}
        onStationSelect={handleStationSelect}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
      />

      <main className="relative h-[100dvh] overflow-hidden">
        <h1 className="sr-only">{copy.homeH1}</h1>
        {/* Full-bleed stage behind the glass header and player bar. */}
        <div className="absolute inset-0">
          {isClient && (
            <Suspense fallback={null}>
              <div className={`absolute inset-0 transition-opacity duration-700 ease-out ${isGlobeReady ? 'opacity-100' : 'opacity-0'}`}>
                <Globe
                  stations={geoStations}
                  focusedStation={focusedStation}
                  centerStation={currentStation}
                  isPlaying={isPlaying}
                  onStationFocus={setFocusedStation}
                  onGlobeClick={handleGlobeClick}
                  onReady={handleGlobeReady}
                />
              </div>
            </Suspense>
          )}

          {/* Same positioned parent as the canvas, so the reticle is at the canvas centre. */}
          {isGlobeReady && (
            <FocusCircle
              station={focusedStation}
              isPlaying={isPlaying}
              isCurrent={!!focusedStation && focusedStation.id === currentStation?.id}
              onPlay={handleGlobeClick}
            />
          )}

          <GlobeLoader
            stage={!isGlobeReady ? 'globe' : isLoadingStations ? 'stations' : 'done'}
            message={isGlobeReady ? t('loader.stations') : t('loader.globe')}
          />
        </div>

        {!currentStation && isReady && (
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="fixed bottom-28 md:bottom-32 left-0 right-0 flex justify-center pointer-events-none px-4 z-10"
          >
            <div className="text-center">
              <p className="text-muted-foreground text-sm md:text-base">
                {t('globe.rotateHint')} <span className="text-primary font-medium">{t('globe.station')}</span>
              </p>
              <p className="text-muted-foreground/60 text-xs mt-1">
                {t('globe.dragHint')}
              </p>
            </div>
          </m.div>
        )}

        {/* The globe captures wheel and touch input, so the written guide below gets its own way in. */}
        <a
          href="#explore"
          className="absolute left-3 md:left-4 bottom-24 md:bottom-28 z-20 glass rounded-full px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
        >
          {t('home.learnMore')}
          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </main>

      <HomeGuide />

      <StationList
        stations={stations}
        currentStation={currentStation}
        isPlaying={isPlaying}
        onStationSelect={handleStationSelect}
        isOpen={isStationListOpen}
        onClose={() => setIsStationListOpen(false)}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        favoriteIds={favoriteIds}
      />

      <PlayerControls
        station={currentStation}
        isPlaying={isPlaying}
        isLoading={isLoading}
        volume={volume}
        error={error}
        onPlay={() => currentStation && play(currentStation)}
        onPause={pause}
        onVolumeChange={setVolume}
        onStop={stop}
        eqBands={bands}
        eqActivePreset={activePreset}
        onEqBandsChange={updateBands}
        onEqPresetChange={applyPreset}
        isFavorite={currentStation ? isFavorite(currentStation.id) : false}
        onToggleFavorite={() => currentStation && toggleFavorite(currentStation.id)}
      />

      <InfoModal isOpen={isInfoModalOpen} onClose={() => setIsInfoModalOpen(false)} />
    </div>
  );
};

export default Index;
