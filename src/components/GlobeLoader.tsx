import { useEffect, useState } from 'react';

export type GlobeLoadStage = 'globe' | 'stations' | 'done';

interface GlobeLoaderProps {
  /** 'globe': full loader while the 3D globe loads. 'stations': the globe is up and a small
   *  pill shows while stations arrive. 'done': fades out and unmounts. */
  stage: GlobeLoadStage;
  message: string;
}

const FADE_MS = 500;

/** Keeps a piece of UI mounted for the length of its fade-out. */
const useFadeOut = (visible: boolean) => {
  const [mounted, setMounted] = useState(visible);
  useEffect(() => {
    if (visible) {
      setMounted(true);
      return;
    }
    const t = setTimeout(() => setMounted(false), FADE_MS);
    return () => clearTimeout(t);
  }, [visible]);
  return mounted;
};

const ProgressTrack = ({ progress, label, className = '' }: { progress: number; label: string; className?: string }) => {
  const pct = Math.round(progress * 100);
  return (
    <div
      className={`relative h-[3px] overflow-hidden rounded-full bg-muted-foreground/15 ${className}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={label}
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary/70 to-primary transition-[width] duration-700 ease-out"
        style={{ width: `${pct}%` }}
      />
      <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent motion-safe:animate-progress-sheen" />
    </div>
  );
};

/**
 * Loading state for the globe page. Pure CSS animation (no JS, no framer-motion), so the
 * prerendered page shows it immediately and it keeps moving while the app boots.
 */
export const GlobeLoader = ({ stage, message }: GlobeLoaderProps) => {
  const showFull = stage === 'globe';
  const showPill = stage === 'stations';
  const fullMounted = useFadeOut(showFull);
  const pillMounted = useFadeOut(showPill);

  return (
    <>
      {fullMounted && (
        <div
          className={`absolute inset-0 z-30 flex flex-col items-center justify-center gap-7 transition-opacity duration-500 ease-out ${
            showFull ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          role="status"
          aria-live="polite"
          aria-busy={showFull}
        >
          {/* Globe mark */}
          <div className="relative w-28 h-28 md:w-32 md:h-32" aria-hidden="true">
            <div className="absolute -inset-6 rounded-full bg-primary/10 blur-2xl" />

            {/* Sphere */}
            <div className="absolute inset-3 rounded-full overflow-hidden bg-[radial-gradient(circle_at_35%_30%,hsl(var(--primary)/0.22),hsl(222_47%_9%)_70%)] ring-1 ring-primary/25">
              {/* Meridians drift sideways to suggest rotation */}
              <div className="absolute inset-y-0 left-0 w-[200%] motion-safe:animate-meridian bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(12.5%-1px),hsl(var(--primary)/0.28)_calc(12.5%-1px),hsl(var(--primary)/0.28)_12.5%)]" />
              {/* Parallels */}
              <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0,transparent_calc(25%-1px),hsl(var(--primary)/0.18)_calc(25%-1px),hsl(var(--primary)/0.18)_25%)]" />
              {/* Shading makes the flat grid read as a sphere */}
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_45%,hsl(222_47%_5%/0.85)_100%)]" />
            </div>

            {/* Orbit with a signal dot */}
            <div className="absolute inset-0 rounded-full border border-primary/15" />
            <div className="absolute inset-0 motion-safe:animate-orbit">
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_2px_hsl(var(--primary)/0.7)]" />
            </div>
            <div className="absolute -inset-3 rounded-full border border-dashed border-muted-foreground/10 motion-safe:animate-orbit-slow" />
          </div>

          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <p className="text-[11px] font-mono uppercase tracking-[0.35em] text-primary/80">CartoFM</p>
            <p className="text-sm text-muted-foreground min-h-[1.25rem]">{message}</p>
            <ProgressTrack progress={showFull ? 0.35 : 0.7} label={message} className="w-44" />
          </div>
        </div>
      )}

      {pillMounted && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 bottom-28 md:bottom-32 z-20 transition-all duration-500 ease-out ${
            showPill ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
          role="status"
          aria-live="polite"
        >
          <div className="glass flex items-center gap-3 rounded-full pl-3 pr-4 py-2">
            <span className="relative flex w-2 h-2" aria-hidden="true">
              <span className="absolute inset-0 rounded-full bg-primary/60 motion-safe:animate-ping" />
              <span className="relative w-2 h-2 rounded-full bg-primary" />
            </span>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{message}</span>
            <ProgressTrack progress={0.7} label={message} className="w-14" />
          </div>
        </div>
      )}
    </>
  );
};
