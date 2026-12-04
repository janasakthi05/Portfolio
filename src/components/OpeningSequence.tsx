import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OpeningSequenceProps {
  isOpen: boolean;
  onComplete: () => void;
  reducedMotion: boolean;
}

const TITLE_CHARS = 'JANASAKTHI P'.split('');

export const OpeningSequence: React.FC<OpeningSequenceProps> = ({
  isOpen,
  onComplete,
  reducedMotion,
}) => {
  const [phase, setPhase] = useState<'flicker' | 'line' | 'title' | 'tagline' | 'done'>('flicker');

  useEffect(() => {
    if (!isOpen) return;
    if (reducedMotion) {
      onComplete();
      return;
    }

    setPhase('flicker');
    const t1 = window.setTimeout(() => setPhase('line'), 450);
    const t2 = window.setTimeout(() => setPhase('title'), 1150);
    const t3 = window.setTimeout(() => setPhase('tagline'), 2500);
    const t4 = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 4100);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [isOpen, reducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && !reducedMotion && (
        <motion.div
          key="opening-sequence"
          role="dialog"
          aria-modal="true"
          aria-label="Opening title sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-void px-6 select-none"
        >
          {/* Projector flicker core */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={
              phase === 'flicker'
                ? { opacity: [0, 0.7, 0.15, 0.9, 0.45], scale: [0.6, 1.05, 0.95, 1.1, 1] }
                : { opacity: 0.55, scale: 1.4 }
            }
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(245,176,65,0.28) 0%, rgba(45,212,191,0.06) 45%, transparent 72%)',
            }}
          />

          {/* Thin amber line expanding into letterbox frame */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              phase === 'flicker'
                ? { scaleX: 0.08, opacity: 0.6 }
                : { scaleX: 1, opacity: 1 }
            }
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[11vh] h-px w-[min(86vw,1080px)] origin-center bg-gradient-to-r from-transparent via-amber-projector/70 to-transparent"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              phase === 'flicker'
                ? { scaleX: 0.08, opacity: 0.6 }
                : { scaleX: 1, opacity: 1 }
            }
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[11vh] h-px w-[min(86vw,1080px)] origin-center bg-gradient-to-r from-transparent via-amber-projector/70 to-transparent"
          />

          {/* Skip intro always visible */}
          <button
            type="button"
            onClick={onComplete}
            data-cursor="Skip"
            className="fixed right-5 top-5 z-50 rounded-full border border-bone/20 bg-charcoal/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/80 backdrop-blur-sm transition hover:border-amber-projector/60 hover:text-amber-projector"
          >
            Skip intro →
          </button>

          {/* Center Title */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={
                phase === 'title' || phase === 'tagline'
                  ? { opacity: 0.75, y: 0 }
                  : { opacity: 0, y: 6 }
              }
              transition={{ duration: 0.5 }}
              className="mb-4 font-mono text-[10px] uppercase tracking-[0.38em] text-amber-projector/80 sm:text-xs"
            >
              A PORTFOLIO FILM · 2.39:1
            </motion.p>

            <h1
              aria-label="JANASAKTHI P"
              className="font-display text-4xl font-semibold tracking-[0.2em] text-bone sm:text-6xl md:text-7xl"
            >
              {TITLE_CHARS.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
                  animate={
                    phase === 'title' || phase === 'tagline'
                      ? {
                          opacity: 1,
                          y: 0,
                          filter: 'blur(0px)',
                          textShadow: '0 0 28px rgba(245, 176, 65, 0.32)',
                        }
                      : { opacity: 0, y: 14, filter: 'blur(8px)' }
                  }
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={phase === 'tagline' ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="mt-5 font-display text-lg italic tracking-wide text-bone/80 sm:text-2xl"
            >
              A Computer Science &amp; Design story.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={phase === 'tagline' ? { opacity: 0.8 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-amber-projector/85"
            >
              <span className="h-px w-6 bg-amber-projector/60" />
              <span>Scroll to begin</span>
              <span className="h-px w-6 bg-amber-projector/60" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
