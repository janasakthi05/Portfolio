import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function registerLenis(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function scrollToScene(sceneId: string, instant = false): void {
  const el = document.getElementById(sceneId);
  if (!el) return;

  if (lenisInstance && !instant) {
    lenisInstance.scrollTo(el, {
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  el.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
}

export function scrollToTop(instant = false): void {
  if (lenisInstance && !instant) {
    lenisInstance.scrollTo(0, { duration: 1.35 });
    return;
  }
  window.scrollTo({ top: 0, behavior: instant ? 'auto' : 'smooth' });
}
