import { m, AnimatePresence } from 'framer-motion';
import { X, Globe2, Radio, Headphones, MousePointer, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InfoModal = ({ isOpen, onClose }: InfoModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          
          {/* The wrapper centres the dialog; framer-motion owns the transform of the m.div. */}
          <div key="dialog" className="fixed inset-3 md:inset-0 z-50 flex items-center justify-center pointer-events-none">
          <m.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            role="dialog"
            aria-modal="true"
            className="pointer-events-auto w-full h-full md:h-auto md:max-w-lg glass-strong rounded-2xl overflow-auto max-h-[calc(100dvh-24px)]"
          >
            <div className="p-4 md:p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <img src="/logo-128.png" alt="CartoFM" className="w-10 h-10 rounded-xl" />
                  <div>
                    <h2 className="text-xl font-bold">
                      <span className="text-gradient-primary">Carto</span>
                      <span className="text-gradient-accent">FM</span>
                    </h2>
                    <p className="text-xs text-muted-foreground">Explore the world through radio</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <Globe2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium text-sm">Explore the Globe</h3>
                    <p className="text-xs text-muted-foreground">
                      Click and drag to rotate the 3D globe. Zoom in and out with scroll or pinch gestures.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <MousePointer className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium text-sm">Select Stations</h3>
                    <p className="text-xs text-muted-foreground">
                      Click on any glowing marker to tune into that radio station. Hover to see station details.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <Headphones className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <h3 className="font-medium text-sm">Listen Live</h3>
                    <p className="text-xs text-muted-foreground">
                      All stations stream live radio from around the world. Audio quality depends on the station.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <Volume2 className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <h3 className="font-medium text-sm">Playback Controls</h3>
                    <p className="text-xs text-muted-foreground">
                      Use the player bar at the bottom to control playback and volume.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-border/50 text-center">
                <p className="text-xs text-muted-foreground">
                  Made with ❤️ • Inspired by Radio Garden
                </p>
              </div>
            </div>
          </m.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
