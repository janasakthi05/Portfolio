import React, { Suspense, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { HERO_ROLES, CONTACT_INFO } from '../data/portfolio';
import { CanvasDustFallback } from '../components/CanvasDustFallback';
import { MagneticWrapper } from '../components/MagneticButton';

const LazyWebGLHero = React.lazy(() => import('../components/WebGLProjectorHero'));

class WebGLErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface SceneOpeningProps {
  onWatchProjects: () => void;
  onPlayClick: () => void;
  reducedMotion: boolean;
  isMobile: boolean;
}

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const cores = navigator.hardwareConcurrency || 4;
    if (cores <= 2) return false;
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export const SceneOpening: React.FC<SceneOpeningProps> = ({
  onWatchProjects,
  onPlayClick,
  reducedMotion,
  isMobile,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    if (reducedMotion || isMobile) {
      setEnableWebGL(false);
      return;
    }
    setEnableWebGL(supportsWebGL());
  }, [reducedMotion, isMobile]);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  return (
    <section
      id="scene-opening"
      data-scene-index="0"
      aria-label="Scene 1: Opening Titles"
      className="cinema-scene relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-void px-5 pb-20 pt-24 sm:px-10"
    >
      {/* Background: Lazy WebGL on capable desktop, lightweight canvas/gradient fallback otherwise */}
      {enableWebGL ? (
        <WebGLErrorBoundary fallback={<CanvasDustFallback reducedMotion={reducedMotion} />}>
          <Suspense fallback={<CanvasDustFallback reducedMotion={reducedMotion} />}>
            <LazyWebGLHero />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <CanvasDustFallback reducedMotion={reducedMotion} />
      )}

      {/* Subtle anamorphic horizontal flare */}
      <div
        aria-hidden="true"
        className="anamorphic-streak pointer-events-none absolute left-1/2 top-[34%] h-[1.5px] w-[min(92vw,980px)] -translate-x-1/2 opacity-45"
      />

      {/* Main Title Card */}
      <div
        className={`relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center ${
          reducedMotion ? '' : 'lens-breathe'
        }`}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-amber-projector/85 sm:text-xs">
          ACT I · SCENE 01 · OPENING TITLES
        </p>

        <h1 className="mt-5 whitespace-nowrap font-display text-[2.2rem] font-semibold tracking-[0.08em] text-bone sm:text-7xl sm:tracking-[0.12em] md:text-8xl lg:text-[6.4rem] lg:leading-[0.95]">
          JANASAKTHI P
        </h1>

        <p className="mt-4 font-display text-xl italic tracking-wide text-bone/85 sm:text-3xl">
          A Computer Science &amp; Design story.
        </p>

        {/* Rotating one-line role billing */}
        <div
          aria-live="polite"
          className="mt-6 flex h-8 items-center justify-center overflow-hidden"
        >
          {reducedMotion ? (
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-teal-anamorphic sm:text-sm">
              {HERO_ROLES.join(' · ')}
            </p>
          ) : (
            <AnimatePresence mode="wait">
              <motion.p
                key={HERO_ROLES[roleIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs uppercase tracking-[0.26em] text-teal-anamorphic sm:text-sm"
              >
                {HERO_ROLES[roleIndex]}
              </motion.p>
            </AnimatePresence>
          )}
        </div>

        {/* Primary CTA Buttons */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <MagneticWrapper disabled={reducedMotion || isMobile}>
            <button
              type="button"
              onClick={() => {
                onPlayClick();
                onWatchProjects();
              }}
              data-cursor="Play"
              className="inline-flex items-center gap-2.5 rounded-full bg-amber-projector px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-void shadow-[0_0_32px_rgba(245,176,65,0.28)] transition hover:brightness-110"
            >
              <span>Watch the projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </MagneticWrapper>

          <MagneticWrapper disabled={reducedMotion || isMobile}>
            <a
              href={CONTACT_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onPlayClick}
              data-cursor="View"
              className="inline-flex items-center gap-2.5 rounded-full border border-bone/25 bg-charcoal/70 px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-bone backdrop-blur-sm transition hover:border-amber-projector hover:text-amber-projector"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download resume</span>
            </a>
          </MagneticWrapper>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex items-center gap-5">
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            data-cursor="GitHub"
            onClick={onPlayClick}
            className="rounded-full border border-bone/15 bg-charcoal/60 p-2.5 text-bone/75 transition hover:border-amber-projector/70 hover:text-amber-projector"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            data-cursor="LinkedIn"
            onClick={onPlayClick}
            className="rounded-full border border-bone/15 bg-charcoal/60 p-2.5 text-bone/75 transition hover:border-amber-projector/70 hover:text-amber-projector"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            aria-label="Send email"
            data-cursor="Email"
            onClick={onPlayClick}
            className="rounded-full border border-bone/15 bg-charcoal/60 p-2.5 text-bone/75 transition hover:border-amber-projector/70 hover:text-amber-projector"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Scroll cue at bottom */}
      <div className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-12">
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone/50">
          SCROLL TO BEGIN
        </span>
        <span className="h-6 w-px bg-gradient-to-b from-amber-projector/70 to-transparent" />
      </div>
    </section>
  );
};
