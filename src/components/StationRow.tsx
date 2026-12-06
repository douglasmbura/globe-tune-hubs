import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { Play, Radio } from 'lucide-react';
import type { RadioStation } from '@/data/radioStations';
import { stationPath } from '@/lib/stationUrl';

interface StationRowProps {
  station: RadioStation;
  isActive: boolean;
  isPlaying: boolean;
  onPlay: (station: RadioStation) => void;
}

/** A station in a list: the name links to its page, the buttons play it. */
export const StationRow = ({ station, isActive, isPlaying, onPlay }: StationRowProps) => {
  const path = stationPath(station);
  const nameClass = `text-sm font-medium truncate block ${isActive ? 'text-accent' : 'text-foreground'}`;

  return (
    <li
      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
        isActive ? 'bg-accent/10 border border-accent/30' : 'hover:bg-muted/50'
      }`}
    >
      <button
        type="button"
        onClick={() => onPlay(station)}
        aria-label={`Play ${station.name}`}
        className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${isActive ? 'bg-accent/20' : 'bg-muted/50'}`}
      >
        {station.favicon ? (
          <img
            src={station.favicon}
            alt=""
            width={28}
            height={28}
            loading="lazy"
            className="w-7 h-7 rounded-md object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        ) : (
          <Radio className={`w-4 h-4 ${isActive ? 'text-accent' : 'text-muted-foreground'}`} aria-hidden="true" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        {path ? (
          <Link to={path} className={`${nameClass} hover:underline`}>{station.name}</Link>
        ) : (
          <span className={nameClass}>{station.name}</span>
        )}
        <p className="text-[10px] text-muted-foreground truncate">
          {[station.city, station.genre].filter(Boolean).join(' · ')}
        </p>
      </div>

      {isActive && isPlaying ? (
        <div className="flex items-center gap-1 flex-shrink-0">
          <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
          <span className="text-[10px] font-mono text-accent">LIVE</span>
        </div>
      ) : (
        <button type="button" onClick={() => onPlay(station)} aria-label={`Play ${station.name}`} className="p-1 flex-shrink-0">
          <Play className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
        </button>
      )}
    </li>
  );
};
