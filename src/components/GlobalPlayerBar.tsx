import { PlayerControls } from '@/components/PlayerControls';
import { useGlobalPlayer } from '@/contexts/RadioPlayerContext';

/** The bottom player, wired to the shared player state. */
export const GlobalPlayerBar = () => {
  const {
    currentStation, isPlaying, isLoading, volume, error,
    play, pause, setVolume, stop,
    bands, activePreset, updateBands, applyPreset,
    isFavorite, toggleFavorite,
  } = useGlobalPlayer();

  return (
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
  );
};
