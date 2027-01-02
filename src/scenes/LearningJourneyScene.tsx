import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Pause, X } from 'lucide-react';
import { Cloud } from '../components/Clouds';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { SceneLabel } from '../components/SceneLabel';
import { ScenePhoto } from '../components/ScenePhoto';
import { journeyStations, type JourneyStation } from '../data/portfolio';
import { usePrefersReducedMotion } from '../hooks/useEnvironment';

gsap.registerPlugin(ScrollTrigger);

export function LearningJourneyScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [activeStation, setActiveStation] = useState<JourneyStation | null>(null);

  const activeRef = useRef<JourneyStation | null>(null);
  const pausedRef = useRef(false);
  const scrollProgressRef = useRef(0);
  const proxyRef = useRef({ value: 0 });
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const setTrainPosition = useCallback((p: number) => {
    const track = trackRef.current;
    const train = trainRef.current;
    if (!track || !train) return;
    const maxX = Math.max(0, track.clientWidth - train.offsetWidth);
    const x = Math.max(0, Math.min(maxX, p * track.clientWidth - train.offsetWidth / 2));
    gsap.set(train, { x });
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    setTrainPosition(0);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
        if (!pausedRef.current) {
          proxyRef.current.value = self.progress;
          setTrainPosition(self.progress);
        }
      },
      onRefresh: () => {
        setTrainPosition(pausedRef.current ? proxyRef.current.value : scrollProgressRef.current);
      },
    });

    const resizeObserver = new ResizeObserver(() => {
      setTrainPosition(pausedRef.current ? proxyRef.current.value : scrollProgressRef.current);
    });
    resizeObserver.observe(track);

    return () => {
      trigger.kill();
      resizeObserver.disconnect();
      tweenRef.current?.kill();
      gsap.killTweensOf(proxyRef.current);
      if (stageRef.current) gsap.killTweensOf(stageRef.current);
    };
  }, [reducedMotion, setTrainPosition]);

  const moveTrainTo = useCallback(
    (station: JourneyStation, fromClose = false) => {
      pausedRef.current = true;
      tweenRef.current?.kill();
      tweenRef.current = gsap.to(proxyRef.current, {
        value: station.progress,
        duration: fromClose ? 0.8 : reducedMotion ? 0.01 : 1.2,
        ease: fromClose ? 'power2.inOut' : 'power3.inOut',
        onUpdate: () => setTrainPosition(proxyRef.current.value),
      });

      gsap.to(stageRef.current, {
        scale: reducedMotion ? 1 : 1.035,
        x: reducedMotion ? 0 : (station.progress - 0.5) * -36,
        duration: reducedMotion ? 0.01 : 1.1,
        ease: 'power2.out',
      });
    },
    [reducedMotion, setTrainPosition],
  );

  const openStation = useCallback(
    (station: JourneyStation) => {
      const wasOpen = Boolean(activeRef.current);
      activeRef.current = station;
      setActiveStation(station);
      moveTrainTo(station, wasOpen);
      if (!wasOpen) {
        window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), reducedMotion ? 30 : 360);
      }
    },
    [moveTrainTo, reducedMotion],
  );

  const closeStation = useCallback(() => {
    const fallbackStation = journeyStations[0];
    activeRef.current = null;
    setActiveStation(null);
    tweenRef.current?.kill();
    tweenRef.current = gsap.to(proxyRef.current, {
      value: scrollProgressRef.current,
      duration: reducedMotion ? 0.01 : 1,
      ease: 'power2.inOut',
      onUpdate: () => setTrainPosition(proxyRef.current.value),
      onComplete: () => {
        proxyRef.current.value = scrollProgressRef.current;
        pausedRef.current = false;
      },
    });
    gsap.to(stageRef.current, {
      scale: 1,
      x: 0,
      duration: reducedMotion ? 0.01 : 0.9,
      ease: 'power2.inOut',
    });
    if (!fallbackStation) pausedRef.current = false;
    sectionRef.current?.focus({ preventScroll: true });
  }, [reducedMotion, setTrainPosition]);

  const stepStation = (direction: -1 | 1) => {
    const currentIndex = activeStation ? journeyStations.findIndex((station) => station.id === activeStation.id) : 0;
    const nextIndex = (currentIndex + direction + journeyStations.length) % journeyStations.length;
    openStation(journeyStations[nextIndex]);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activeRef.current) closeStation();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [closeStation]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className={`scene journey ${activeStation ? 'has-panel' : ''}`}
      data-scene="journey"
      data-nav="journey"
      tabIndex={-1}
      aria-labelledby="journey-title"
    >
      <div className="journey__sky" aria-hidden="true">
        <ScenePhoto src="./images/scenes/journey.webp" className="journey__photo" position="50% 48%" />
        <div className="journey__sun" />
        <Cloud tone="warm" className="journey-cloud journey-cloud--a" />
        <Cloud tone="dusk" className="journey-cloud journey-cloud--b" puff />
        <Cloud tone="warm" className="journey-cloud journey-cloud--c" />
      </div>

      <div ref={stageRef} className="journey__world">
        <div className="journey__landscape" aria-hidden="true">
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="jr-haze" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffd5a6" stopOpacity="0" />
                <stop offset="55%" stopColor="#ffc18f" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ffb285" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="jr-far" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b6f9c" />
                <stop offset="100%" stopColor="#60588c" />
              </linearGradient>
              <linearGradient id="jr-mid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4c6e82" />
                <stop offset="100%" stopColor="#315666" />
              </linearGradient>
              <linearGradient id="jr-field" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3f7166" />
                <stop offset="100%" stopColor="#183f48" />
              </linearGradient>
              <linearGradient id="jr-ground" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#715f6d" />
                <stop offset="100%" stopColor="#2a2c46" />
              </linearGradient>
              <linearGradient id="jr-rail-shine" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff2df" />
                <stop offset="100%" stopColor="#9e8a8b" />
              </linearGradient>
              <radialGradient id="jr-sun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff6dc" />
                <stop offset="45%" stopColor="#ffd69a" />
                <stop offset="100%" stopColor="#ffb07b" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="1230" cy="435" r="170" fill="url(#jr-sun)" opacity="0.86" />
            <circle cx="1230" cy="435" r="52" fill="#fff3d3" opacity="0.92" />
            <ellipse cx="800" cy="560" rx="1000" ry="180" fill="url(#jr-haze)" />

            <path d="M0 552 118 496l84 22 126-76 92 46 104-26 124 54 118-62 96 38 132-74 114 56 100-24 126 44 96-26 120 38v122H0Z" fill="url(#jr-far)" opacity="0.88" />
            <path d="M1136 582l142-72 94 46 72-26 156 54v30Z" fill="#ffd5a3" opacity="0.3" />
            <path d="M0 610c176-48 320-52 492-18 192 38 352 18 552-16 208-36 376-18 556 22v110H0Z" fill="url(#jr-mid)" />
            <path d="M0 646c190-32 352-26 548 4 202 30 372-22 596-16 172 4 312 6 456-8v274H0Z" fill="url(#jr-field)" />

            {/* layered field textures */}
            <g fill="none" stroke="#8cc3a4" strokeWidth="3" opacity="0.18">
              <path d="M0 690c260 24 520 12 800-10s560-28 800 0" />
              <path d="M0 722c280 22 530 6 800-14s520-20 800 4" />
              <path d="M0 756c260 16 530 2 810-18s510-14 790 8" />
            </g>

            {/* distant farmhouse */}
            <g opacity="0.85">
              <rect x="252" y="594" width="74" height="44" fill="#c98f7e" />
              <path d="M240 596 288 562l50 34Z" fill="#814e5e" />
              <rect x="276" y="606" width="12" height="14" fill="#ffd48a" />
              <rect x="306" y="610" width="10" height="12" fill="#ffd48a" />
              <path d="M268 600v-32h10v32Z" fill="#6f4a5c" />
            </g>

            {/* tree lines */}
            <g fill="#1d454b" opacity="0.86">
              <circle cx="60" cy="628" r="64" /><circle cx="128" cy="642" r="48" /><circle cx="12" cy="660" r="54" />
              <circle cx="1510" cy="620" r="70" /><circle cx="1578" cy="650" r="58" /><circle cx="1446" cy="648" r="46" />
            </g>
            <g fill="#2f665e" opacity="0.72">
              <circle cx="84" cy="604" r="38" /><circle cx="1520" cy="596" r="42" /><circle cx="604" cy="640" r="32" />
              <circle cx="646" cy="652" r="22" /><circle cx="986" cy="636" r="34" /><circle cx="1028" cy="648" r="22" />
            </g>

            {/* telegraph poles along the field */}
            <g fill="#222a44" opacity="0.82">
              {[360, 560, 800, 1060, 1310].map((x, i) => {
                const h = 72 + i * 8;
                return (
                  <g key={x}>
                    <rect x={x} y={640 - h} width="6" height={h + 36} />
                    <rect x={x - 15} y={646 - h} width="36" height="4" />
                    <rect x={x - 10} y={654 - h} width="26" height="3" />
                  </g>
                );
              })}
            </g>
            <g fill="none" stroke="#222a44" strokeWidth="1.5" opacity="0.5">
              <path d="M345 576Q460 604 560 566" /><path d="M545 566Q680 604 800 562" />
              <path d="M785 562Q930 602 1060 552" /><path d="M1045 552Q1190 590 1310 544" />
              <path d="M353 584Q460 618 568 574" /><path d="M553 574Q680 618 808 570" />
            </g>

            {/* rail bed */}
            <path d="M0 782h1600v118H0Z" fill="url(#jr-ground)" />
            <path d="M0 786h1600v8H0Z" fill="#ffd9af" opacity="0.24" />
          </svg>
        </div>

        <div className="journey__railway">
          <div ref={trackRef} className="journey__track">
            <div className="journey__sleepers" aria-hidden="true" />
            <div className="journey__rail" aria-hidden="true" />
            <div className="journey__rail journey__rail--front" aria-hidden="true" />

            <div ref={trainRef} className="journey__train" aria-hidden="true">
              <div className="journey__train-inner">
                <svg viewBox="0 0 330 130" width="100%" height="100%">
                  <defs>
                    <linearGradient id="train-body" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fff2e2" />
                      <stop offset="55%" stopColor="#d8c9cf" />
                      <stop offset="100%" stopColor="#8b849d" />
                    </linearGradient>
                    <linearGradient id="train-accent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f17e78" />
                      <stop offset="100%" stopColor="#a94c62" />
                    </linearGradient>
                  </defs>
                  {/* trailing smoke */}
                  <g fill="#fff5ea" className="train-smoke-group">
                    <circle cx="286" cy="26" r="8" className="train-smoke train-smoke--1" />
                    <circle cx="292" cy="22" r="11" className="train-smoke train-smoke--2" />
                    <circle cx="300" cy="18" r="7" className="train-smoke train-smoke--3" />
                  </g>
                  {/* carriages */}
                  <rect x="4" y="48" width="108" height="52" rx="7" fill="url(#train-body)" />
                  <rect x="4" y="48" width="108" height="9" rx="4" fill="url(#train-accent)" />
                  <rect x="122" y="48" width="92" height="52" rx="7" fill="url(#train-body)" />
                  <rect x="122" y="48" width="92" height="9" rx="4" fill="url(#train-accent)" />
                  {/* windows */}
                  <g fill="#ffe2a1">
                    <rect x="15" y="64" width="17" height="16" rx="2" /><rect x="39" y="64" width="17" height="16" rx="2" />
                    <rect x="63" y="64" width="17" height="16" rx="2" /><rect x="87" y="64" width="17" height="16" rx="2" />
                    <rect x="133" y="64" width="17" height="16" rx="2" /><rect x="157" y="64" width="17" height="16" rx="2" />
                    <rect x="181" y="64" width="17" height="16" rx="2" />
                  </g>
                  {/* locomotive */}
                  <rect x="226" y="52" width="86" height="48" rx="8" fill="url(#train-body)" />
                  <rect x="252" y="34" width="46" height="34" rx="5" fill="url(#train-accent)" />
                  <rect x="260" y="41" width="15" height="15" rx="2" fill="#ffe2a1" />
                  <rect x="279" y="41" width="13" height="15" rx="2" fill="#ffe2a1" />
                  <rect x="226" y="52" width="86" height="8" rx="4" fill="url(#train-accent)" />
                  <rect x="266" y="22" width="16" height="16" rx="3" fill="#4b4664" />
                  <rect x="262" y="18" width="24" height="6" rx="3" fill="#4b4664" />
                  <circle cx="310" cy="82" r="7" fill="#ffe7b3" />
                  <rect x="226" y="96" width="86" height="6" rx="3" fill="#3d3b5c" opacity="0.55" />
                  {/* wheels */}
                  <g fill="#2c2f4c">
                    <circle cx="28" cy="101" r="10" /><circle cx="84" cy="101" r="10" />
                    <circle cx="146" cy="101" r="10" /><circle cx="192" cy="101" r="10" />
                    <circle cx="246" cy="101" r="12" /><circle cx="286" cy="101" r="12" /><circle cx="310" cy="101" r="9" />
                  </g>
                  <g fill="#ffd8a1">
                    <circle cx="28" cy="101" r="3.5" /><circle cx="84" cy="101" r="3.5" />
                    <circle cx="146" cy="101" r="3.5" /><circle cx="192" cy="101" r="3.5" />
                    <circle cx="246" cy="101" r="4.5" /><circle cx="286" cy="101" r="4.5" />
                  </g>
                </svg>
              </div>
            </div>

            {journeyStations.map((station, index) => {
              const isActive = activeStation?.id === station.id;
              const isLast = index === journeyStations.length - 1;
              return (
                <button
                  key={station.id}
                  type="button"
                  className={`station-marker ${isLast ? 'station-marker--last' : ''} ${isActive ? 'is-active' : ''}`}
                  style={{ '--station-x': `${station.progress * 100}%` } as CSSProperties}
                  onClick={() => openStation(station)}
                  aria-label={`Station ${station.index}: ${station.title}. Pause the train and read more.`}
                  aria-pressed={isActive}
                >
                  <span className="station-marker__label">
                    <i>{station.index}</i>
                    {station.title}
                  </span>
                  <span className="station-marker__stem" aria-hidden="true" />
                  <span className="station-marker__light" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="journey__particles" aria-hidden="true">
        <ParticleCanvas variant="embers" density={0.4} />
      </div>

      <div className="container journey__content">
        <div className="journey__intro">
          <div data-reveal="left">
            <SceneLabel number="05">Paths of exploration</SceneLabel>
          </div>
          <h2 id="journey-title" className="journey__title" data-reveal="lines">
            The Learning
            <br />
            <em>Journey.</em>
          </h2>
          <p className="journey__lede" data-reveal="fade">
            No job titles here — just stations of curiosity. Every stop marks something I am learning, building or testing.
          </p>
          <p className="journey__instruction" data-reveal="fade">
            <span className="journey__instruction-icon" aria-hidden="true">
              <Pause size={13} />
            </span>
            Select a glowing station to pause the train
          </p>
        </div>
      </div>

      <aside
        className={`journey-panel ${activeStation ? 'is-open' : ''}`}
        aria-label="Station details"
        aria-live="polite"
      >
        {activeStation && (
          <div className="journey-panel__inner" key={activeStation.id}>
            <div className="journey-panel__top">
              <span className="journey-panel__kicker">
                Station {activeStation.index} · {activeStation.kicker}
              </span>
              <button ref={closeRef} type="button" className="icon-button" onClick={closeStation} aria-label="Close station details and continue">
                <X size={18} />
              </button>
            </div>
            <h3 className="journey-panel__title">{activeStation.title}</h3>
            <p className="journey-panel__body">{activeStation.description}</p>
            <div className="journey-panel__tags">
              {activeStation.focus.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="journey-panel__footer">
              <div className="journey-panel__nav">
                <button type="button" className="icon-button icon-button--bordered" onClick={() => stepStation(-1)} aria-label="Previous station">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" className="icon-button icon-button--bordered" onClick={() => stepStation(1)} aria-label="Next station">
                  <ChevronRight size={18} />
                </button>
              </div>
              <button type="button" className="button button--small button--cream" onClick={closeStation}>
                Resume the journey
              </button>
            </div>
          </div>
        )}
      </aside>

      <div className="journey__footer container" aria-hidden="true">
        <span>Six stations · one direction</span>
        <span>Scroll to move · pause to look closer</span>
      </div>
    </section>
  );
}
