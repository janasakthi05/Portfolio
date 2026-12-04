import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { SCENES } from './data/portfolio';
import type { ProjectItem } from './data/projects';
import { CERTIFICATES } from './data/certificates';

import { useReducedMotion } from './hooks/useReducedMotion';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useVisibilityPause } from './hooks/useVisibilityPause';
import { useCinemaAudio } from './hooks/useCinemaAudio';
import { registerLenis, scrollToScene, scrollToTop } from './utils/scrollNavigation';

import { CinemaHUD } from './components/CinemaHUD';
import { CustomCursor } from './components/CustomCursor';
import { OpeningSequence } from './components/OpeningSequence';
import { ChaptersDrawer } from './components/ChaptersDrawer';
import { ShortcutsModal } from './components/ShortcutsModal';
import { ClapperboardEasterEgg } from './components/ClapperboardEasterEgg';
import { ProjectModal } from './components/ProjectModal';
import { CertificateLightbox } from './components/CertificateLightbox';

import { SceneOpening } from './scenes/SceneOpening';
import { SceneProtagonist } from './scenes/SceneProtagonist';
import { SceneProjects } from './scenes/SceneProjects';
import { SceneCertificates } from './scenes/SceneCertificates';
import { SceneToolkit } from './scenes/SceneToolkit';
import { SceneJourney } from './scenes/SceneJourney';
import { SceneAchievements } from './scenes/SceneAchievements';
import { SceneCredits } from './scenes/SceneCredits';

gsap.registerPlugin(ScrollTrigger);

const INTRO_STORAGE_KEY = 'jp_intro_seen';

export function App() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isFinePointer = useMediaQuery('(pointer: fine)');
  useVisibilityPause();

  const { soundOn, toggleSound, playClick, playWhoosh, playClap } = useCinemaAudio();

  const [introOpen, setIntroOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem(INTRO_STORAGE_KEY);
  });

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);
  const [easterEggActive, setEasterEggActive] = useState(false);

  const mainRef = useRef<HTMLElement | null>(null);
  const keyBufferRef = useRef<string>('');

  const closeIntro = useCallback(() => {
    setIntroOpen(false);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  const replayIntro = useCallback(() => {
    scrollToTop(true);
    if (!reducedMotion) {
      setIntroOpen(true);
    }
  }, [reducedMotion]);

  const handleNavigateScene = useCallback(
    (sceneId: string) => {
      playWhoosh();
      scrollToScene(sceneId, reducedMotion);
    },
    [playWhoosh, reducedMotion]
  );

  // Lenis Smooth Scroll + GSAP Ticker Sync (Desktop non-reduced-motion)
  useEffect(() => {
    if (reducedMotion || isMobile) {
      registerLenis(null);
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    registerLenis(lenis);

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      registerLenis(null);
    };
  }, [reducedMotion, isMobile]);

  // Global scroll progress & active scene tracking
  useEffect(() => {
    const updateScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);

    const sections = Array.from(document.querySelectorAll<HTMLElement>('.cinema-scene'));
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          const idx = Number((bestEntry.target as HTMLElement).dataset.sceneIndex ?? 0);
          setActiveSceneIndex(idx);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      observer.disconnect();
    };
  }, []);

  // GSAP ScrollTrigger Cinematography (distinct cuts per scene + horizontal film strip)
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Scene 2: Fade-through-black & reveal
      gsap.from('#scene-protagonist .scene-reveal', {
        opacity: 0,
        y: 36,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#scene-protagonist',
          start: 'top 76%',
          once: true,
        },
      });

      // Scene 3: Horizontal cinema wipe entrance
      gsap.fromTo(
        '#scene-projects',
        { clipPath: isMobile ? 'none' : 'inset(0% 6% 0% 6%)' },
        {
          clipPath: isMobile ? 'none' : 'inset(0% 0% 0% 0%)',
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#scene-projects',
            start: 'top 80%',
            end: 'top 35%',
            scrub: isMobile ? false : 0.6,
          },
        }
      );

      gsap.from('#scene-projects .scene-reveal', {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-projects',
          start: 'top 74%',
          once: true,
        },
      });

      // Scene 4: Match-cut scale-in reveal
      gsap.from('#scene-certificates .scene-reveal', {
        opacity: 0,
        scale: 0.96,
        y: 24,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#scene-certificates',
          start: 'top 75%',
          once: true,
        },
      });

      // Scene 5: Depth focus pull
      gsap.from('#scene-toolkit .scene-reveal', {
        opacity: 0,
        y: 28,
        stagger: 0.09,
        duration: 0.75,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-toolkit',
          start: 'top 75%',
          once: true,
        },
      });

      // Scene 6: Horizontal scrubbed film strip on desktop
      if (!isMobile) {
        const track = document.getElementById('journey-film-track');
        const triggerEl = document.getElementById('scene-journey');
        if (track && triggerEl) {
          const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);
          gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: triggerEl,
              pin: true,
              scrub: 0.9,
              invalidateOnRefresh: true,
              start: 'top top',
              end: () => `+=${Math.max(700, getDistance())}`,
            },
          });
        }
      }

      // Scene 7: Cross-dissolve review cards
      gsap.from('#scene-achievements .scene-reveal', {
        opacity: 0,
        y: 26,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-achievements',
          start: 'top 75%',
          once: true,
        },
      });

      // Scene 8: Rolling credits rise
      gsap.from('#scene-credits .scene-reveal', {
        opacity: 0,
        y: 40,
        stagger: 0.14,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#scene-credits',
          start: 'top 78%',
          once: true,
        },
      });
    }, mainRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile]);

  // Global keyboard shortcuts & "action" easter egg
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (e.key === 'Escape') {
        if (chaptersOpen) setChaptersOpen(false);
        if (shortcutsOpen) setShortcutsOpen(false);
        if (selectedProject) setSelectedProject(null);
        if (activeCertIndex !== null) setActiveCertIndex(null);
        return;
      }

      if (isTypingField || e.ctrlKey || e.metaKey || e.altKey) return;

      const lower = e.key.toLowerCase();

      if (lower === 'c' && !selectedProject && activeCertIndex === null) {
        e.preventDefault();
        playClick();
        setShortcutsOpen(false);
        setChaptersOpen((prev) => !prev);
      } else if (lower === 'p' && !selectedProject && activeCertIndex === null) {
        e.preventDefault();
        setChaptersOpen(false);
        setShortcutsOpen(false);
        handleNavigateScene('scene-projects');
      }

      if (/^[a-z]$/.test(lower)) {
        keyBufferRef.current = (keyBufferRef.current + lower).slice(-6);
        if (keyBufferRef.current === 'action') {
          keyBufferRef.current = '';
          playClap();
          setEasterEggActive(true);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    chaptersOpen,
    shortcutsOpen,
    selectedProject,
    activeCertIndex,
    playClick,
    playClap,
    handleNavigateScene,
  ]);

  const handleEasterEggFinish = useCallback(() => {
    setEasterEggActive(false);
    handleNavigateScene('scene-credits');
  }, [handleNavigateScene]);

  return (
    <div className="relative min-h-screen bg-void text-bone">
      {/* Skip to main content for keyboard accessibility */}
      <a
        href="#main-film"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded focus:bg-amber-projector focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-void"
      >
        Skip to main portfolio film
      </a>

      {/* Desktop Custom Cursor Ring */}
      <CustomCursor enabled={isFinePointer && !isMobile && !reducedMotion} />

      {/* 4-Second Skippable Opening Sequence */}
      <OpeningSequence isOpen={introOpen} onComplete={closeIntro} reducedMotion={reducedMotion} />

      {/* Fixed Cinema HUD + Grain + Vignette + Letterbox + Spotlight */}
      <CinemaHUD
        activeSceneIndex={activeSceneIndex}
        scrollProgress={scrollProgress}
        soundOn={soundOn}
        onToggleSound={() => {
          toggleSound();
        }}
        onOpenChapters={() => {
          playClick();
          setChaptersOpen(true);
        }}
        onOpenShortcuts={() => {
          playClick();
          setShortcutsOpen(true);
        }}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        isFinePointer={isFinePointer}
      />

      {/* Main 8-Scene Portfolio Film */}
      <main id="main-film" ref={mainRef}>
        <SceneOpening
          onWatchProjects={() => handleNavigateScene(SCENES[2].id)}
          onPlayClick={playClick}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />

        <SceneProtagonist reducedMotion={reducedMotion} />

        <SceneProjects
          onSelectProjectDetails={(project) => setSelectedProject(project)}
          onPlayClick={playClick}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />

        <SceneCertificates
          onOpenCertificate={(idx) => setActiveCertIndex(idx)}
          onPlayClick={playClick}
        />

        <SceneToolkit />

        <SceneJourney reducedMotion={reducedMotion} isMobile={isMobile} />

        <SceneAchievements />

        <SceneCredits
          onReplayBeginning={() => {
            playWhoosh();
            replayIntro();
          }}
          onPlayClick={playClick}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </main>

      {/* Modals & Overlays */}
      <ChaptersDrawer
        isOpen={chaptersOpen}
        onClose={() => setChaptersOpen(false)}
        activeSceneIndex={activeSceneIndex}
        onSelectScene={handleNavigateScene}
        onReplayIntro={replayIntro}
      />

      <ShortcutsModal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CertificateLightbox
        certificates={CERTIFICATES}
        activeIndex={activeCertIndex}
        onClose={() => setActiveCertIndex(null)}
        onChangeIndex={(next) => setActiveCertIndex(next)}
      />

      <ClapperboardEasterEgg active={easterEggActive} onFinish={handleEasterEggFinish} />
    </div>
  );
}

export default App;
