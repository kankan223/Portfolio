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

/** A masked blur band that straddles a seam, so one scene melts into the next. */
function SceneBlend() {
  return <div className="scene-blend" aria-hidden="true" />;
}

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
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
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
  // Motion settles slowly (expo out), arrives from a small blur, and then
  // clears its inline styles so CSS hover lifts work again on the same node.
  useEffect(() => {
    if (!introDone || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        const type = element.dataset.reveal ?? 'fade';
        const from: gsap.TweenVars = { autoAlpha: 0 };
        const to: gsap.TweenVars = { autoAlpha: 1, duration: 1.15, ease: 'expo.out' };

        if (type === 'left') {
          from.x = -56;
          to.x = 0;
          to.duration = 1.2;
        } else if (type === 'right') {
          from.x = 56;
          to.x = 0;
          to.duration = 1.2;
        } else if (type === 'scale') {
          from.scale = 0.9;
          from.filter = 'blur(10px)';
          to.scale = 1;
          to.filter = 'blur(0px)';
          to.duration = 1.35;
          to.ease = 'power2.out';
        } else if (type === 'mask') {
          from.y = 22;
          from.clipPath = 'inset(0 0 100% 0)';
          to.y = 0;
          to.clipPath = 'inset(0 0 0% 0)';
          to.duration = 1.35;
          to.ease = 'power3.out';
        } else if (type === 'lines') {
          from.y = 46;
          from.clipPath = 'inset(0 -4% 100% -4%)';
          to.y = 0;
          to.clipPath = 'inset(0 -4% -12% -4%)';
          to.duration = 1.45;
          to.ease = 'power4.out';
        } else {
          from.y = 34;
          from.filter = 'blur(8px)';
          to.y = 0;
          to.filter = 'blur(0px)';
        }

        gsap.fromTo(element, from, {
          ...to,
          clearProps: 'transform,filter,clipPath,opacity,visibility',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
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
            scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: 1 },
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
        <SceneBlend />
        <CelestialScene />
        <SceneBlend />
        <CityScene />
        <SceneBlend />
        <EducationScene />
        <SceneBlend />
        <LearningJourneyScene />
        <SceneBlend />
        <SkillsScene />
        <SceneBlend />
        <ProjectsScene />
        <SceneBlend />
        <ResearchScene />
        <SceneBlend />
        <LabScene />
        <SceneBlend />
        <ContactScene />
        <SceneBlend />
      </main>

      <SiteFooter />
      <ScrollIndicator activeScene={activeScene} />
    </>
  );
}
