import { useEffect, useState } from 'react';
import { sceneChapters, type SceneId } from '../data/portfolio';

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
}

export function useMediaQuery(queryString: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(queryString);
    const update = () => setMatches(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [queryString]);

  return matches;
}

/** Tracks which narrative scene sits in the middle band of the viewport. */
export function useActiveScene(): SceneId {
  const [active, setActive] = useState<SceneId>('home');

  useEffect(() => {
    const elements = sceneChapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!elements.length || !('IntersectionObserver' in window)) return;

    const inView = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inView.set(entry.target.id, entry.isIntersecting);
        });
        const current = sceneChapters.find((chapter) => inView.get(chapter.id));
        if (current) setActive(current.id);
      },
      { rootMargin: '-42% 0px -48% 0px', threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return active;
}
