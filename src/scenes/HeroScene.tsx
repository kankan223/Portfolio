import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { Cloud } from '../components/Clouds';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { Comet, MeteorShower } from '../components/SkyEvents';
import { scrollToSelector } from '../lib/scroll';

interface HeroSceneProps {
  ready: boolean;
  reducedMotion: boolean;
}

const FIRST = 'KANKAN'.split('');
const LAST = 'KALITA'.split('');

export function HeroScene({ ready, reducedMotion }: HeroSceneProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [burst, setBurst] = useState(0);
  const [caught, setCaught] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  // Phones get a real portrait crop instead of a squeezed landscape film.
  const [mobileFilm] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches,
  );
  // Data-saving visitors get the still poster instead of the autoplaying film.
  const [saveData] = useState(() => {
    if (typeof navigator === 'undefined') return false;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    return Boolean(connection?.saveData);
  });
  const stillOnly = reducedMotion || saveData;
  const showVideo = !videoFailed && (stillOnly || videoReady);

  useLayoutEffect(() => {
    if (!ready || reducedMotion) return;
    const root = rootRef.current;
    if (!root) return;
    const q = gsap.utils.selector(root);

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(q('.hero__eyebrow'), { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9 }, 0.1)
      .fromTo(
        q('.hero__letter'),
        { yPercent: 116, rotate: 5, autoAlpha: 0 },
        { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 1.18, stagger: 0.055, ease: 'power4.out' },
        0.28,
      )
      .fromTo(q('.hero__subtitle'), { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.95 }, 0.88)
      .fromTo(q('.hero__description'), { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85 }, 1.02)
      .fromTo(
        q('.hero__actions > *'),
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.12 },
        1.14,
      )
      .fromTo(q('.hero__rail-item'), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1 }, 1.3)
      .fromTo(q('.hero__comet-hint'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9 }, 1.8);

    return () => {
      tl.kill();
    };
  }, [ready, reducedMotion]);

  const handlePointer = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const mx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const my = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    root.style.setProperty('--mx', mx.toFixed(3));
    root.style.setProperty('--my', my.toFixed(3));
  };

  const catchComet = () => {
    setBurst((value) => value + 1);
    setCaught(true);
  };

  return (
    <section
      id="home"
      ref={rootRef}
      className={`scene hero ${ready ? 'is-ready' : ''} ${showVideo ? 'has-video' : ''}`}
      data-scene="home"
      data-nav="home"
      onPointerMove={handlePointer}
      aria-labelledby="hero-title"
    >
      <div className="hero__sky" aria-hidden="true">
        {stillOnly ? (
          !videoFailed && (
            <img
              className={`hero__video hero__video--still${videoReady ? ' is-ready' : ''}`}
              src="./images/hero-poster.webp"
              alt=""
              decoding="async"
              onLoad={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
            />
          )
        ) : (
          !videoFailed && (
            <video
              className={`hero__video${videoReady ? ' is-ready' : ''}`}
              src={mobileFilm ? './videos/hero-mobile.mp4' : './videos/hero-desktop.mp4'}
              poster="./images/hero-poster.webp"
              muted
              playsInline
              loop
              autoPlay
              preload="auto"
              tabIndex={-1}
              onCanPlay={(event) => {
                setVideoReady(true);
                void event.currentTarget.play().catch(() => undefined);
              }}
              onError={() => setVideoFailed(true)}
            />
          )
        )}
        <div className={`hero__scrim${showVideo ? ' is-on' : ''}`} />
        <div className="hero__sun" />
        <div className="hero__rays" />
        <div className="hero__veil" />

        <div className="hero__layer hero__layer--far">
          <Cloud tone="day" className="hero-cloud hero-cloud--f1" puff />
          <Cloud tone="day" className="hero-cloud hero-cloud--f2" puff />
          <Cloud tone="day" className="hero-cloud hero-cloud--f3" />
          <Cloud tone="day" className="hero-cloud hero-cloud--f4" puff />
        </div>

        <div className="hero__layer hero__layer--mid">
          <Cloud tone="day" className="hero-cloud hero-cloud--m1" />
          <Cloud tone="day" className="hero-cloud hero-cloud--m2" />
          <Cloud tone="day" className="hero-cloud hero-cloud--m3" puff />
          <Cloud tone="day" className="hero-cloud hero-cloud--m4" />
        </div>

        <ParticleCanvas variant="motes" density={0.9} className="hero__particles" />
        <MeteorShower burst={burst} />
        <Comet onCatch={catchComet} top="9%" rise="21vw" duration={12.5} delay={2.4} />

        <div className="hero__birds">
          <svg viewBox="0 0 110 40" width="110" height="40">
            <path d="M4 24c8-10 15-10 22-2 7-9 14-8 21 4M66 18c6-8 12-8 17-2 6-7 12-6 18 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        <div className="hero__horizon">
          <div className="hero__horizon-haze" />
          <svg className="hero__mountains" viewBox="0 0 1440 430" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="hero-far" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8eaed6" />
                <stop offset="100%" stopColor="#4c70a4" />
              </linearGradient>
              <linearGradient id="hero-mid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4d75a7" />
                <stop offset="100%" stopColor="#24466f" />
              </linearGradient>
              <linearGradient id="hero-near" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1d3f65" />
                <stop offset="100%" stopColor="#0a1d35" />
              </linearGradient>
              <linearGradient id="hero-sunlit" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffdca8" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#ffb37a" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#ffb37a" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 278 96 238l72 20 112-78 78 44 72-28 122 66 112-52 92 34 118-74 86 42 106-58 92 54 84-28 90 42v164H0Z" fill="url(#hero-far)" opacity="0.86" />
            <path d="M506 258l74-52 50 28 40-16 82 40 36-14 78 36-112-20-58 18-72-32-50 22Z" fill="url(#hero-sunlit)" />
            <path d="M0 328 90 278l80 32 112-56 84 42 64-14 100 52 96-38 130 38 96-52 104 56 94-34 122 22 98-40 110 54v96H0Z" fill="url(#hero-mid)" />
            <path d="M0 360c122-24 206-16 320 2 124 20 230-8 356-22 134-15 242 16 354 12 134-5 244-26 410-8v96H0Z" fill="url(#hero-near)" />
            <path d="M0 398c178-18 312-12 490 4 182 16 328-18 522-14 160 3 292-2 428-15v57H0Z" fill="#08172c" />
            <g fill="#ffe2b0" opacity="0.88">
              <circle cx="198" cy="354" r="2" /><circle cx="214" cy="361" r="1.5" /><circle cx="236" cy="357" r="1.8" />
              <circle cx="262" cy="368" r="1.4" /><circle cx="612" cy="361" r="1.8" /><circle cx="638" cy="368" r="1.4" />
              <circle cx="902" cy="349" r="1.8" /><circle cx="924" cy="355" r="1.4" /><circle cx="1212" cy="370" r="1.6" />
              <circle cx="1238" cy="362" r="1.4" /><circle cx="1308" cy="377" r="1.8" />
            </g>
          </svg>
        </div>

        <div className="hero__layer hero__layer--near">
          <Cloud tone="day" className="hero-cloud hero-cloud--n1" />
          <Cloud tone="day" className="hero-cloud hero-cloud--n2" />
        </div>
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span className="hero__eyebrow-star" aria-hidden="true">✦</span>
          WELCOME TO MY WORLD
          <span className="hero__eyebrow-star" aria-hidden="true">✦</span>
        </p>

        <h1 id="hero-title" className="hero__name" aria-label="Kankan Kalita">
          <span className="hero__name-line" aria-hidden="true">
            {FIRST.map((letter, index) => (
              <span className="hero__letter-wrap" key={`${letter}-${index}`}>
                <span className="hero__letter">{letter}</span>
              </span>
            ))}
          </span>
          <span className="hero__name-line hero__name-line--second" aria-hidden="true">
            {LAST.map((letter, index) => (
              <span className="hero__letter-wrap" key={`${letter}-${index}`}>
                <span className="hero__letter">{letter}</span>
              </span>
            ))}
          </span>
        </h1>

        <p className="hero__subtitle">
          Curiosity Builds. <em>Code Connects.</em> Innovation Begins.
        </p>
        <p className="hero__description">{`${'Computer Science Student · Developer · Cybersecurity Enthusiast'}`}</p>

        <div className="hero__actions">
          <button type="button" className="button button--primary hero__cta" onClick={() => scrollToSelector('#about')}>
            <span>Begin the Journey</span>
            <ArrowDown size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button type="button" className="button button--ghost-dark" onClick={() => scrollToSelector('#projects')}>
            <span>Explore My Work</span>
            <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="hero__comet-hint"
        onClick={() => {
          catchComet();
        }}
        aria-label="Tap the comet in the sky to trigger a meteor shower"
      >
        <span className="hero__comet-hint-icon" aria-hidden="true">✦</span>
        <span>Psst — tap the comet</span>
      </button>

      <div className="hero__rail">
        <button type="button" className="hero__scroll hero__rail-item" onClick={() => scrollToSelector('#about')}>
          <span className="hero__scroll-line" aria-hidden="true" />
          <span>Scroll to explore</span>
        </button>
        <p className="hero__rail-item hero__rail-center">A cinematic portfolio · Chapter 01</p>
        <p className="hero__rail-item hero__rail-right">Assam, India · 24.8°N</p>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {caught ? 'A meteor shower crosses the sky.' : ''}
      </p>
    </section>
  );
}
