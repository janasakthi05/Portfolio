import React, { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ClapperboardEasterEggProps {
  active: boolean;
  onFinish: () => void;
}

export const ClapperboardEasterEgg: React.FC<ClapperboardEasterEggProps> = ({
  active,
  onFinish,
}) => {
  const sparks = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const dist = 110 + (i % 4) * 55;
        return {
          id: i,
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          color: i % 3 === 0 ? '#F5B041' : i % 3 === 1 ? '#2DD4BF' : '#F2EEE6',
          size: 4 + (i % 3) * 2,
        };
      }),
    []
  );

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => {
      onFinish();
    }, 1850);
    return () => window.clearTimeout(timer);
  }, [active, onFinish]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Action! Jumping to contact credits"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-void/75 backdrop-blur-sm"
        >
          {/* Sparks */}
          <div className="relative flex items-center justify-center">
            {sparks.map((s) => (
              <motion.span
                key={s.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ x: s.x, y: s.y, scale: [0, 1.3, 0], opacity: [1, 1, 0] }}
                transition={{ duration: 1.05, delay: 0.28, ease: 'easeOut' }}
                style={{
                  width: s.size,
                  height: s.size,
                  backgroundColor: s.color,
                }}
                className="absolute rounded-full"
              />
            ))}

            {/* Clapperboard */}
            <motion.div
              initial={{ scale: 0.8, rotate: -4, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-72 overflow-hidden rounded-md border border-amber-projector/60 bg-charcoal shadow-2xl sm:w-80"
            >
              {/* Top clapper arm */}
              <motion.div
                initial={{ rotate: -22 }}
                animate={{ rotate: [-22, -26, 0] }}
                transition={{ duration: 0.38, times: [0, 0.3, 1], ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left bottom' }}
                className="h-9 border-b-2 border-bone/20"
              >
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-55deg, #F2EEE6 0px, #F2EEE6 14px, #050507 14px, #050507 28px)',
                  }}
                />
              </motion.div>

              {/* Slate body */}
              <div className="p-5 text-center">
                <div className="flex justify-between border-b border-bone/15 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60">
                  <span>SCENE 08</span>
                  <span>TAKE 01</span>
                </div>
                <p className="mt-3 font-display text-3xl font-semibold tracking-wider text-amber-projector">
                  ACTION!
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-bone/75">
                  Rolling to End Credits…
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
