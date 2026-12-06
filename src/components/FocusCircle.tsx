import { m, AnimatePresence } from 'framer-motion';
import { MapPin, Music, Globe, Signal, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { RadioStation } from '@/data/radioStations';
import { AudioVisualizer } from './AudioVisualizer';

interface FocusCircleProps {
  station: RadioStation | null;
  isPlaying: boolean;
  /** True when `station` is the one currently loaded in the player. */
  isCurrent: boolean;
  onPlay?: () => void;
}

/**
 * The reticle sits at the exact centre of the globe canvas (it shares the canvas's
 * positioned parent), which is the point the globe raycasts from and turns stations to.
 */
export const FocusCircle = ({ station, isPlaying, isCurrent, onPlay }: FocusCircleProps) => {
  const { t } = useTranslation();
  const live = !!station && isCurrent && isPlaying;
  const tone = !station ? 'idle' : live ? 'live' : 'focus';

  return (
    <div className="absolute inset-0 pointer-events-none z-10" aria-live="polite" data-focus-circle>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* Reticle: the box is exactly the circle, so its centre is the canvas centre */}
        <div className="relative w-14 h-14 md:w-20 md:h-20">
          <div
            className={`absolute inset-0 rounded-full border-2 transition-[border-color,box-shadow] duration-500 ${
              tone === 'live'
                ? 'border-accent/70 shadow-[0_0_30px_hsl(var(--accent)/0.3)]'
                : tone === 'focus'
                  ? 'border-primary/60 shadow-[0_0_30px_hsl(var(--primary)/0.3)]'
                  : 'border-muted-foreground/20'
            }`}
          />

          {/* Tick marks */}
          {['top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-2', 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-px h-2', 'left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 h-px w-2', 'right-0 top-1/2 -translate-y-1/2 translate-x-1/2 h-px w-2'].map((pos) => (
            <span
              key={pos}
              className={`absolute ${pos} transition-colors duration-500 ${
                tone === 'live' ? 'bg-accent/80' : tone === 'focus' ? 'bg-primary/80' : 'bg-muted-foreground/30'
              }`}
            />
          ))}

          {/* Inner ring */}
          <div
            className={`absolute inset-2 rounded-full border transition-all duration-500 ${
              tone === 'live' ? 'border-accent/30 opacity-100 scale-100' : tone === 'focus' ? 'border-primary/25 opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
          />

          {/* Scanning pulse when nothing is under the reticle */}
          {tone === 'idle' && (
            <span className="absolute inset-0 rounded-full border border-muted-foreground/20 motion-safe:animate-reticle-ping" />
          )}
          {tone === 'live' && (
            <span className="absolute inset-0 rounded-full border border-accent/40 motion-safe:animate-reticle-ping" />
          )}
        </div>

        {/* Station info card. The wrapper does the centring: framer-motion writes its own
            transform on the animated element, which would cancel a translate class there. */}
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[min(240px,80vw)]">
        <AnimatePresence>
          {station && (
            <m.div
              key="card"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="glass-strong px-3 py-2.5 md:px-4 md:py-3 rounded-xl">
                <div className="flex items-center justify-center gap-2 mb-1.5 min-w-0">
                  {live && <AudioVisualizer isPlaying variant="mini" />}
                  <h3 className="text-xs md:text-sm font-semibold text-foreground truncate">{station.name}</h3>
                  {live && <AudioVisualizer isPlaying variant="mini" />}
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mb-1 min-w-0">
                  <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                  <span className="truncate">
                    {station.city && station.city !== station.country ? `${station.city}, ${station.country}` : station.country}
                  </span>
                </div>

                <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground/70">
                  {station.genre && (
                    <span className="flex items-center gap-1 min-w-0">
                      <Music className="w-3 h-3 text-accent flex-shrink-0" />
                      <span className="capitalize truncate max-w-[90px]">{station.genre}</span>
                    </span>
                  )}
                  {station.language && (
                    <span className="flex items-center gap-1 min-w-0">
                      <Globe className="w-3 h-3 flex-shrink-0" />
                      <span className="capitalize truncate max-w-[80px]">{station.language.split(',')[0]}</span>
                    </span>
                  )}
                </div>

                {live ? (
                  <div className="flex items-center justify-center gap-1.5 mt-2 pt-2 border-t border-border/30">
                    <Signal className="w-3 h-3 text-accent" />
                    <span className="text-[10px] font-mono text-accent uppercase tracking-wider">{t('globe.onAir')}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
                  </div>
                ) : (
                  !isCurrent && onPlay && (
                    <button
                      type="button"
                      onClick={onPlay}
                      className="pointer-events-auto mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary/15 hover:bg-primary/25 text-primary px-3 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      {t('globe.play')}
                    </button>
                  )
                )}
              </div>
            </m.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
