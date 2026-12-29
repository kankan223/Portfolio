import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { LoadingExperience } from './components/LoadingExperience';
import { Navigation } from './components/Navigation';
import { ScrollIndicator } from './components/ScrollIndicator';
import { CursorGlow } from './components/CursorGlow';
import { SvgDefs } from './components/SvgDefs';
import { SiteFooter } from './components/SiteFooter';
import { HeroScene } from './scenes/HeroScene';
import { CelestialScene } from './scenes/CelestialScene';
import { CityScene } from './scenes/CityScene';
import { EducationScene } from './scenes/EducationScene';
import { LearningJourneyScene } from './scenes/LearningJourneyScene';
import { SkillsScene } from './scenes/SkillsScene';
import { ProjectsScene } from './scenes/ProjectsScene';
import { ResearchScene } from './scenes/ResearchScene';
import { LabScene } from './scenes/LabScene';
import { ContactScene } from './scenes/ContactScene';
import { useActiveScene, usePrefersReducedMotion } from './hooks/useEnvironment';
import { lockScroll, registerLenis } from './lib/scroll';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const activeScene = useActiveScene();

  const handleIntroDone = useCallback(() => {
    setIntroDone(true);
  }, []);

  // Hold the page still while the opening curtain is shown.
  useEffect(() => {
    lockScroll(!introDone);
    return () => lockScroll(false);
  }, [introDone]);

  // Smooth scrolling shared with GSAP ScrollTrigger.
  useEffect(() => {
    if (reducedMotion) {
      registerLenis(null);
      return;
    }
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });
    registerLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      registerLenis(null);
    };
  }, [reducedMotion]);

  // Start from the top and re-measure once the curtain lifts.
  useEffect(() => {
    if (!introDone) return;
    window.scrollTo(0, 0);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);
    const timer = window.setTimeout(refresh, 400);
    return () => window.clearTimeout(timer);
  }, [introDone]);

  // Entrance reveals for every element marked with data-reveal.
  useEffect(() => {
    if (!introDone || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        const type = element.dataset.reveal ?? 'fade';
        const from: gsap.TweenVars = { autoAlpha: 0 };
        const to: gsap.TweenVars = { autoAlpha: 1, duration: 1, ease: 'power3.out' };

        if (type === 'left') {
          from.x = -44;
          to.x = 0;
        } else if (type === 'right') {
          from.x = 44;
          to.x = 0;
        } else if (type === 'scale') {
          from.scale = 0.86;
          to.scale = 1;
          to.duration = 1.25;
          to.ease = 'power2.out';
        } else if (type === 'mask') {
          from.y = 18;
          from.clipPath = 'inset(0 0 100% 0)';
          to.y = 0;
          to.clipPath = 'inset(0 0 0% 0)';
          to.duration = 1.25;
        } else if (type === 'lines') {
          from.y = 40;
          from.clipPath = 'inset(0 -4% 100% -4%)';
          to.y = 0;
          to.clipPath = 'inset(0 -4% -12% -4%)';
          to.duration = 1.3;
          to.ease = 'power4.out';
        } else {
          from.y = 28;
          to.y = 0;
        }

        gsap.fromTo(element, from, {
          ...to,
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
    });

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  // Gentle parallax for scene layers that opt in with data-parallax.
  useEffect(() => {
    if (!introDone || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        const speed = Number.parseFloat(element.dataset.speed ?? '0.2');
        const scene = element.closest<HTMLElement>('.scene') ?? element;
        gsap.fromTo(
          element,
          { yPercent: -speed * 34 },
          {
            yPercent: speed * 34,
            ease: 'none',
            scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          },
        );
      });
    });

    return () => ctx.revert();
  }, [introDone, reducedMotion]);

  return (
    <>
      <SvgDefs />
      <CursorGlow />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {!introDone && <LoadingExperience onDone={handleIntroDone} reducedMotion={reducedMotion} />}

      <Navigation visible={introDone} activeScene={activeScene} />

      <main id="main" className={`portfolio ${introDone ? 'is-ready' : ''}`}>
        <HeroScene ready={introDone} reducedMotion={reducedMotion} />
        <CelestialScene />
        <CityScene />
        <EducationScene />
        <LearningJourneyScene />
        <SkillsScene />
        <ProjectsScene />
        <ResearchScene />
        <LabScene />
        <ContactScene />
      </main>

      <SiteFooter />
      <ScrollIndicator activeScene={activeScene} />
    </>
  );
}
