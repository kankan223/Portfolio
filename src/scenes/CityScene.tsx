import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Cloud } from '../components/Clouds';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { SceneLabel } from '../components/SceneLabel';
import { ScenePhoto } from '../components/ScenePhoto';
import { cityHotspots } from '../data/portfolio';
import { scrollToSelector } from '../lib/scroll';

type HotspotId = (typeof cityHotspots)[number]['id'];

export function CityScene() {
  const [active, setActive] = useState<HotspotId>('window');
  const hotspot = cityHotspots.find((item) => item.id === active) ?? cityHotspots[0];

  return (
    <section id="city" className="scene city" data-scene="city" data-nav="about" aria-labelledby="city-title">
      <div className="city__sky" aria-hidden="true">
        <ScenePhoto src="./images/scenes/city.webp" className="city__photo" position="50% 48%" />
        <div className="city__sun" />
        <Cloud tone="warm" className="city-cloud city-cloud--a" />
        <Cloud tone="dusk" className="city-cloud city-cloud--b" puff />
        <Cloud tone="warm" className="city-cloud city-cloud--c" />
        <div className="city__birds">
          <svg viewBox="0 0 140 50" width="140" height="50">
            <path d="M5 28c9-11 18-11 26-2 8-10 16-9 24 4M74 18c7-9 14-9 20-2 7-8 14-7 21 4M104 34c6-7 12-7 17-1 5-6 10-6 15 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="city__art" aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="city-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd6a2" stopOpacity="0" />
              <stop offset="45%" stopColor="#ffc18e" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ff9f7e" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="city-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9b6c8c" />
              <stop offset="100%" stopColor="#6c4d7f" />
            </linearGradient>
            <linearGradient id="city-bldg-a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#56436d" />
              <stop offset="100%" stopColor="#2f3156" />
            </linearGradient>
            <linearGradient id="city-bldg-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3c3b63" />
              <stop offset="100%" stopColor="#222746" />
            </linearGradient>
            <linearGradient id="city-bldg-c" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#705071" />
              <stop offset="100%" stopColor="#3d345d" />
            </linearGradient>
            <linearGradient id="city-road" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b6f83" />
              <stop offset="45%" stopColor="#4c4264" />
              <stop offset="100%" stopColor="#232946" />
            </linearGradient>
            <linearGradient id="city-ballast" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7b667c" />
              <stop offset="100%" stopColor="#34314e" />
            </linearGradient>
            <radialGradient id="city-sun-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff8df" />
              <stop offset="38%" stopColor="#ffe0a3" />
              <stop offset="100%" stopColor="#ffad78" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="city-window-glow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff6d8" />
              <stop offset="100%" stopColor="#ffb85e" />
            </linearGradient>
            <pattern id="city-windows" width="34" height="38" patternUnits="userSpaceOnUse">
              <rect x="7" y="8" width="14" height="17" rx="1" fill="#ffd38c" opacity="0.72" />
              <rect x="23" y="8" width="3" height="17" fill="#1f2342" opacity="0.34" />
            </pattern>
            <pattern id="city-windows-dim" width="38" height="42" patternUnits="userSpaceOnUse">
              <rect x="8" y="9" width="15" height="18" rx="1" fill="#f3c17f" opacity="0.28" />
              <rect x="27" y="9" width="4" height="18" fill="#1a1f3c" opacity="0.35" />
            </pattern>
            <filter id="city-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="10" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* golden sun and haze */}
          <circle cx="1030" cy="435" r="155" fill="url(#city-sun-core)" opacity="0.9" />
          <circle cx="1030" cy="435" r="47" fill="#fff4d5" opacity="0.92" />
          <ellipse cx="900" cy="585" rx="900" ry="150" fill="url(#city-haze)" />

          {/* far skyline */}
          <g fill="url(#city-far)" opacity="0.86">
            <path d="M0 600V486h38v-46h30v46h22v52h36v-72h42v-40h12v40h28v62h32V450h34v-32h10v32h26v72h44v-92h36v-32h9v32h25v88h38v-54h42v-44h11v44h30v96h40v-70h36v-30h12v30h24v54h44v-88h34v-28h10v28h28v74h40v-58h38v-44h11v44h30v66h38V468h36v-36h10v36h28v82h42v-66h34v-26h12v26h24v60h36v-88h38v-40h10v40h30v96h44v-62h38v-32h10v32h28v74h38v-50h34v-24h12v24h24v56h34v-78h32v-34h11v34h26v84h36v-56h28v-42h11v42h30v66h34v-74h28v-30h10v30h24v70h38v-52h26v-34h11v34h24v62h40v-72h28v-38h10v38h22v86h40v-58h22v-30h10v30h20v70h45v-32H0Z" />
          </g>

          {/* viaduct and passing train */}
          <rect x="-20" y="606" width="1640" height="14" fill="#4b426d" />
          <g fill="#2d3155" opacity="0.9">
            {Array.from({ length: 14 }, (_, i) => (
              <rect key={i} x={20 + i * 122} y="620" width="18" height="66" />
            ))}
          </g>
          <g className="city-train">
            <rect x="0" y="565" width="154" height="39" rx="9" fill="#efe3dc" />
            <rect x="0" y="565" width="154" height="10" rx="5" fill="#cf6e67" opacity="0.8" />
            <rect x="14" y="578" width="22" height="13" rx="2" fill="#ffe3a3" />
            <rect x="44" y="578" width="22" height="13" rx="2" fill="#ffe3a3" />
            <rect x="74" y="578" width="22" height="13" rx="2" fill="#ffe3a3" />
            <rect x="104" y="578" width="22" height="13" rx="2" fill="#ffe3a3" />
            <circle cx="24" cy="605" r="5" fill="#272a46" />
            <circle cx="128" cy="605" r="5" fill="#272a46" />
          </g>

          {/* left buildings */}
          <g>
            <rect x="18" y="382" width="252" height="264" fill="url(#city-bldg-a)" />
            <path d="M8 384 44 350h200l36 34Z" fill="#6a4e77" />
            <rect x="42" y="394" width="204" height="240" fill="url(#city-windows)" />
            <rect x="346" y="479" width="74" height="86" rx="2" fill="url(#city-window-glow)" className="city__lit-window" />
            <rect x="376" y="479" width="4" height="86" fill="#3e355f" opacity="0.6" />
            <rect x="346" y="520" width="74" height="4" fill="#3e355f" opacity="0.5" />
            <circle cx="384" cy="522" r="90" fill="#ffc46f" opacity="0.16" className="city__window-aura" />
            <rect x="286" y="454" width="76" height="190" fill="url(#city-bldg-c)" />
            <path d="M274 456 330 418l70 38Z" fill="#805773" />
            <rect x="302" y="472" width="44" height="156" fill="url(#city-windows-dim)" />
            <rect x="268" y="426" width="12" height="46" fill="#3f3760" />
            <rect x="438" y="500" width="110" height="140" fill="url(#city-bldg-b)" />
            <path d="M430 502 494 470l62 32Z" fill="#4a416c" />
            <rect x="452" y="516" width="82" height="110" fill="url(#city-windows-dim)" />
            <rect x="560" y="548" width="92" height="88" fill="url(#city-bldg-c)" />
            <path d="M554 550 608 524l52 26Z" fill="#694b70" />
            <rect x="572" y="560" width="64" height="64" fill="url(#city-windows-dim)" />
            <path d="M54 380V330M88 380V352M190 380V340" stroke="#3a345a" strokeWidth="3" />
            <circle cx="88" cy="349" r="3" fill="#ffb86b" />
          </g>

          {/* right buildings */}
          <g>
            <rect x="1138" y="494" width="130" height="152" fill="url(#city-bldg-c)" />
            <path d="M1128 496 1200 462l70 34Z" fill="#785472" />
            <rect x="1152" y="508" width="104" height="124" fill="url(#city-windows-dim)" />
            <rect x="1272" y="428" width="184" height="224" fill="url(#city-bldg-a)" />
            <path d="M1262 430 1312 392h108l38 38Z" fill="#7a5679" />
            <rect x="1292" y="444" width="146" height="196" fill="url(#city-windows)" />
            <rect x="1308" y="378" width="5" height="56" fill="#453c65" />
            <rect x="1468" y="506" width="132" height="140" fill="url(#city-bldg-b)" />
            <path d="M1460 508 1532 476l68 32Z" fill="#4b4069" />
            <rect x="1484" y="520" width="100" height="108" fill="url(#city-windows-dim)" />
          </g>

          {/* foreground street and road */}
          <path d="M742 592h86l520 308H236Z" fill="url(#city-road)" />
          <path d="M785 610h5l34 290h-42Z" fill="#ffdca8" opacity="0.22" />
          <path d="M760 612h10l-46 288h-16Z" fill="#ffdca8" opacity="0.13" />
          <path d="M822 612h10l54 288h-18Z" fill="#ffdca8" opacity="0.13" />

          {/* railway crossing: ballast, sleepers, rails */}
          <path d="M676 598h58l856 302H286Z" fill="url(#city-ballast)" opacity="0.96" />
          <g stroke="#2a2a45" strokeWidth="7" opacity="0.62" strokeLinecap="round">
            {Array.from({ length: 15 }, (_, i) => {
              const t = i / 14;
              const y = 618 + t * 268;
              const leftX = 740 - t * 330;
              const rightX = 764 + t * 600;
              return <line key={i} x1={leftX} y1={y} x2={rightX} y2={y + 26} />;
            })}
          </g>
          <path d="M682 600 1478 900" stroke="#f0ddcf" strokeWidth="5" opacity="0.82" fill="none" />
          <path d="M702 600 1578 900" stroke="#f0ddcf" strokeWidth="6" opacity="0.9" fill="none" />
          <path d="M692 600 1528 900" stroke="#2b2c48" strokeWidth="2" opacity="0.6" fill="none" />

          {/* pedestrian crossing stripes */}
          <g fill="#ffe8d5" opacity="0.58">
            <path d="M670 812h44l18 13h-52Z" />
            <path d="M720 812h44l20 13h-54Z" />
            <path d="M772 812h44l22 13h-56Z" />
            <path d="M642 844h50l21 15h-58Z" />
            <path d="M702 844h50l23 15h-60Z" />
            <path d="M764 844h50l25 15h-62Z" />
          </g>

          {/* catenary poles and wires */}
          <g stroke="#1b203b" fill="#1b203b" opacity="0.84">
            <rect x="108" y="320" width="17" height="580" stroke="none" />
            <rect x="36" y="350" width="208" height="8" rx="3" stroke="none" />
            <rect x="64" y="356" width="7" height="84" transform="rotate(-28 64 356)" stroke="none" />
            <rect x="194" y="356" width="7" height="84" transform="rotate(28 194 356)" stroke="none" />
            <rect x="1452" y="300" width="17" height="600" stroke="none" />
            <rect x="1340" y="332" width="190" height="8" rx="3" stroke="none" />
            <rect x="1374" y="338" width="7" height="88" transform="rotate(-28 1374 338)" stroke="none" />
            <rect x="1480" y="338" width="7" height="88" transform="rotate(28 1480 338)" stroke="none" />
            <rect x="1004" y="610" width="13" height="290" stroke="none" />
            <rect x="958" y="640" width="108" height="9" rx="2" stroke="none" transform="rotate(34 1010 644)" />
            <rect x="958" y="640" width="108" height="9" rx="2" stroke="none" transform="rotate(-34 1010 644)" />
          </g>
          <g fill="none" stroke="#1b203b" strokeWidth="2.4" opacity="0.6">
            <path d="M116 350Q520 296 686 386" />
            <path d="M702 386Q980 304 1452 332" />
            <path d="M0 378Q310 334 610 390" />
            <path d="M790 386Q1120 332 1600 364" />
            <path d="M122 420Q560 360 700 402" />
            <path d="M700 402Q1040 350 1450 390" />
          </g>
          <g filter="url(#city-glow)">
            <circle cx="1011" cy="704" r="11" fill="#ff5a64" className="city__signal" />
            <circle cx="1011" cy="748" r="8" fill="#ffbd68" opacity="0.45" />
          </g>
          <circle cx="1011" cy="704" r="34" fill="#ff5a64" opacity="0.14" className="city__signal-aura" />

          {/* street lamps */}
          <g>
            <rect x="512" y="642" width="7" height="258" fill="#242845" />
            <path d="M515 646h44" stroke="#242845" strokeWidth="7" strokeLinecap="round" />
            <circle cx="560" cy="650" r="9" fill="#ffe1a5" filter="url(#city-glow)" />
            <circle cx="560" cy="650" r="52" fill="#ffc46f" opacity="0.15" />
          </g>

          {/* foreground trees and blossoms */}
          <g>
            <path d="M38 900c8-108 2-172-12-234M20 780c-22-28-26-52-28-80M30 720c34-22 48-48 54-78" fill="none" stroke="#1c2740" strokeWidth="15" strokeLinecap="round" />
            <g fill="#2c5a58">
              <circle cx="16" cy="636" r="72" /><circle cx="96" cy="660" r="62" /><circle cx="-20" cy="710" r="58" />
            </g>
            <g fill="#3d7a68" opacity="0.82">
              <circle cx="48" cy="588" r="48" /><circle cx="128" cy="632" r="38" /><circle cx="4" cy="664" r="36" />
            </g>
            <g fill="#ffb4c4" opacity="0.88">
              <circle cx="74" cy="562" r="9" /><circle cx="110" cy="586" r="7" /><circle cx="30" cy="606" r="6" />
              <circle cx="140" cy="614" r="5" /><circle cx="58" cy="668" r="6" /><circle cx="100" cy="702" r="5" />
            </g>
            <path d="M1574 900c-8-104-4-176 10-252M1588 760c24-24 34-50 36-78M1582 704c-34-20-50-46-58-78" fill="none" stroke="#1c2740" strokeWidth="14" strokeLinecap="round" />
            <g fill="#285450">
              <circle cx="1568" cy="642" r="78" /><circle cx="1494" cy="672" r="56" /><circle cx="1610" cy="716" r="60" />
            </g>
            <g fill="#3a7563" opacity="0.82">
              <circle cx="1548" cy="592" r="46" /><circle cx="1472" cy="644" r="34" />
            </g>
            <g fill="#ffb4c4" opacity="0.9">
              <circle cx="1518" cy="566" r="8" /><circle cx="1470" cy="600" r="6" /><circle cx="1552" cy="634" r="7" />
              <circle cx="1600" cy="664" r="6" /><circle cx="1446" cy="656" r="5" />
            </g>
          </g>

          <rect x="0" y="840" width="1600" height="60" fill="url(#city-haze)" opacity="0.22" />
        </svg>
      </div>

      <div className="city__vignette" aria-hidden="true" />
      <div className="city__particles" aria-hidden="true">
        <ParticleCanvas variant="petals" density={0.5} />
      </div>

      <div className="container city__content">
        <div className="city__intro">
          <div data-reveal="left">
            <SceneLabel number="03">About me · Golden hour</SceneLabel>
          </div>
          <h2 id="city-title" className="city__title" data-reveal="lines">
            Beneath the surface
            <br />
            of <em>things.</em>
          </h2>
          <p className="city__lede" data-reveal="fade">
            I like understanding how technology works beneath the surface — then turning what I learn into something practical.
          </p>
        </div>

        <div className="city__hotspots" role="group" aria-label="Explore the city scene">
          {cityHotspots.map((item) => {
            const isActive = item.id === active;
            return (
              <button
                key={item.id}
                type="button"
                className={`hotspot ${isActive ? 'is-active' : ''}`}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                onClick={() => setActive(item.id)}
                aria-pressed={isActive}
                aria-label={`${item.label}: ${item.title}`}
              >
                <span className="hotspot__pulse" aria-hidden="true" />
                <span className="hotspot__dot" aria-hidden="true" />
                <span className="hotspot__label">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="city__bottom">
          <div className="city-note" key={hotspot.id} aria-live="polite">
            <div className="city-note__top">
              <span className="city-note__index">Field note {hotspot.index} / 04</span>
              <button type="button" className="city-note__next" onClick={() => scrollToSelector('#education')}>
                The campus <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
            <h3 className="city-note__title">{hotspot.title}</h3>
            <p className="city-note__body">{hotspot.body}</p>
            <div className="city-note__tags">
              {hotspot.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <button
              type="button"
              className="city-note__dismiss"
              onClick={() => setActive('window')}
              aria-label="Reset field note"
              hidden={active === 'window'}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
          <p className="city__hint" data-reveal="fade">
            <span aria-hidden="true">✦</span> Choose a glowing marker to explore a field note
          </p>
        </div>
      </div>
    </section>
  );
}
