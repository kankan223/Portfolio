import type Lenis from 'lenis';

let lenis: Lenis | null = null;

/** Calm start, gentle middle, soft landing. */
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** A far jump gets more time, so long trips glide through the scenes instead of whipping past them. */
function glideDuration(distance: number) {
  return Math.min(2.6, Math.max(1.05, 0.85 + Math.sqrt(Math.max(0, distance)) / 62));
}

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

export function scrollToSelector(selector: string, offset = 0) {
  const target = document.querySelector<HTMLElement>(selector);
  if (!target) return;

  if (prefersReducedMotion()) {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo(0, top);
    return;
  }

  if (lenis) {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    lenis.scrollTo(target, {
      offset,
      duration: glideDuration(Math.abs(top - window.scrollY)),
      easing: easeInOutCubic,
      force: true,
    });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function scrollToTop() {
  if (prefersReducedMotion()) {
    window.scrollTo(0, 0);
    return;
  }

  if (lenis) {
    lenis.scrollTo(0, {
      duration: glideDuration(window.scrollY),
      easing: easeInOutCubic,
      force: true,
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.classList.toggle('scroll-locked', locked);
}
