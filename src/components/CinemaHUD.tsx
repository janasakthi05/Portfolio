import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Film, Keyboard } from 'lucide-react';
import { SCENES } from '../data/portfolio';

interface CinemaHUDProps {
  activeSceneIndex: number;
  scrollProgress: number;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenChapters: () => void;
  onOpenShortcuts: () => void;
  isMobile: boolean;
  reducedMotion: boolean;
  isFinePointer: boolean;
}

function formatTimecode(progress: number): string {
  // Maps 0..1 scroll progress to 00:00:00:00 .. 00:03:45:23 at 24fps
  const totalFrames = Math.round(Math.max(0, Math.min(1, progress)) * (225 * 24));
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

export const CinemaHUD: React.FC<CinemaHUDProps> = ({
  activeSceneIndex,
  scrollProgress,
  soundOn,
  onToggleSound,
  onOpenChapters,
  onOpenShortcuts,
  isMobile,
  reducedMotion,
  isFinePointer,
}) => {
  const [timecode, setTimecode] = useState('00:00:00:00');
  const activeScene = SCENES[activeSceneIndex] ?? SCENES[0];

  useEffect(() => {
    setTimecode(formatTimecode(scrollProgress));
  }, [scrollProgress]);

  // Subtle letterbox height varies slightly with scene transitions for 2.39:1 feel
  const barHeight = isMobile ? '10px' : activeSceneIndex % 2 === 0 ? '26px' : '20px';

  return (
    <>
      {/* Film Grain & Vignette Atmosphere */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-30 opacity-[0.045] mix-blend-overlay"
        />
      )}
      <div
        aria-hidden="true"
        className="cinema-vignette pointer-events-none fixed inset-0 z-30"
      />

      {/* Spotlight Cursor (Desktop fine pointer) or Ambient Light Drift (Touch/Mobile) */}
      {!reducedMotion && (
        isFinePointer ? (
          <div
            aria-hidden="true"
            className="spotlight-overlay pointer-events-none fixed inset-0 z-20 transition-opacity duration-300"
          />
        ) : (
          <div
            aria-hidden="true"
            className="ambient-drift pointer-events-none fixed inset-0 z-20 opacity-65"
            style={{
              background:
                'radial-gradient(circle 260px at 50% 42%, rgba(245,176,65,0.09), rgba(45,212,191,0.03) 45%, transparent 72%)',
            }}
          />
        )
      )}

      {/* 2.39:1 Cinema Letterbox Bars */}
      <div
        aria-hidden="true"
        style={{ height: barHeight }}
        className="pointer-events-none fixed left-0 right-0 top-0 z-40 border-b border-bone/[0.06] bg-void/95 transition-[height] duration-700 ease-out"
      />
      <div
        aria-hidden="true"
        style={{ height: barHeight }}
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 border-t border-bone/[0.06] bg-void/95 transition-[height] duration-700 ease-out"
      />

      {/* Fixed Top HUD Controls */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between gap-2 px-3 pt-3.5 sm:px-7 sm:pt-9">
        {/* Top-Left: Timecode + Scene Counter */}
        <div className="pointer-events-auto flex flex-col gap-1 rounded-sm border border-bone/10 bg-void/75 px-2.5 py-1.5 backdrop-blur-md sm:px-3">
          <div className="flex items-center gap-1.5 whitespace-nowrap font-mono text-[10px] tracking-[0.14em] text-bone/85 sm:gap-2.5 sm:text-[11px] sm:tracking-[0.2em]">
            <span
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-ember-highlight"
              aria-hidden="true"
            />
            <span aria-label="Film timecode">{timecode}</span>
            <span className="text-bone/30">|</span>
            <span className="text-amber-projector">
              <span className="sm:hidden">{activeScene.number}/08</span>
              <span className="hidden sm:inline">Scene {activeScene.number} / 08</span>
            </span>
          </div>
          {!isMobile && (
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/50">
              {activeScene.act} · {activeScene.title}
            </div>
          )}
        </div>

        {/* Top-Right: Sound Toggle + Chapters Menu */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          {!isMobile && (
            <button
              type="button"
              onClick={onOpenShortcuts}
              data-cursor="Keys"
              title="Keyboard shortcuts (C: Chapters, P: Projects, Esc: Close)"
              className="hidden items-center gap-1.5 rounded-full border border-bone/15 bg-void/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/65 backdrop-blur-md transition hover:border-amber-projector/50 hover:text-bone lg:inline-flex"
            >
              <Keyboard className="h-3 w-3 text-amber-projector/80" aria-hidden="true" />
              <span>Shortcuts</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute ambient soundtrack' : 'Enable ambient soundtrack'}
            data-cursor={soundOn ? 'Mute' : 'Sound'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-md transition sm:px-3 sm:tracking-[0.18em] ${
              soundOn
                ? 'border-amber-projector/60 bg-amber-projector/15 text-amber-projector'
                : 'border-bone/15 bg-void/75 text-bone/70 hover:border-bone/35 hover:text-bone'
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenChapters}
            data-cursor="Open"
            aria-label="Open chapters navigation"
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-projector/35 bg-charcoal/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bone backdrop-blur-md transition hover:border-amber-projector hover:text-amber-projector sm:gap-2 sm:px-3.5 sm:text-[11px] sm:tracking-[0.2em]"
          >
            <Film className="h-3.5 w-3.5 text-amber-projector" aria-hidden="true" />
            <span>Chapters</span>
          </button>
        </div>
      </header>

      {/* Bottom-Left subtle progress rail integrated inside bottom letterbox (Desktop) */}
      {!isMobile && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-1.5 left-7 z-40 hidden items-center gap-3 md:flex"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-bone/55">
            REEL PROGRESS
          </span>
          <div className="h-px w-28 overflow-hidden bg-bone/20">
            <div
              className="h-full bg-amber-projector transition-[width] duration-150"
              style={{ width: `${Math.round(scrollProgress * 100)}%` }}
            />
          </div>
          <span className="font-mono text-[9px] text-bone/55">
            {Math.round(scrollProgress * 100)}%
          </span>
        </div>
      )}
    </>
  );
};
