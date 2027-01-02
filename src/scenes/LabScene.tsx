import { useState } from 'react';
import { CircuitBoard, Cpu, GitBranch, Rocket, Sparkles } from 'lucide-react';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { SceneLabel } from '../components/SceneLabel';
import { ScenePhoto } from '../components/ScenePhoto';
import { purvoLabs, workshopAreas } from '../data/portfolio';

const areaIcons = {
  cpu: Cpu,
  circuit: CircuitBoard,
  rocket: Rocket,
  sparkles: Sparkles,
  git: GitBranch,
} as const;

type AreaId = (typeof workshopAreas)[number]['id'];

export function LabScene() {
  const [activeId, setActiveId] = useState<AreaId>(workshopAreas[0].id);
  const activeArea = workshopAreas.find((area) => area.id === activeId) ?? workshopAreas[0];

  return (
    <section id="lab" className="scene lab" data-scene="lab" data-nav="research" aria-labelledby="lab-title">
      <div className="lab__bg" aria-hidden="true">
        <ScenePhoto src="./images/scenes/lab.webp" className="lab__photo" position="50% 52%" />
        <div className="lab__grid" />
        <div className="lab__glow lab__glow--a" />
        <div className="lab__glow lab__glow--b" />
        <div className="lab__blueprint">
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="lab-bench" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1c2444" />
                <stop offset="100%" stopColor="#0a0f22" />
              </linearGradient>
              <radialGradient id="lab-lamp" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffcf82" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#ffcf82" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g className="lab__gear lab__gear--a">
              <circle cx="150" cy="668" r="128" />
              <circle cx="150" cy="668" r="88" />
              <circle cx="150" cy="668" r="30" />
              <path d="M150 540v-34M150 796v34M22 668h-34M278 668h34M60 578l-24-24M240 758l24 24M240 578l24-24M60 758l-24 24" />
            </g>
            <g className="lab__gear lab__gear--b">
              <circle cx="1436" cy="560" r="168" />
              <circle cx="1436" cy="560" r="118" />
              <circle cx="1436" cy="560" r="40" />
              <path d="M1436 392v-40M1436 728v40M1268 560h-40M1604 560h40M1318 442l-28-28M1554 678l28 28M1554 442l28-28M1318 678l-28 28" />
            </g>

            {/* workbench silhouette */}
            <path d="M0 800h1600v100H0Z" fill="url(#lab-bench)" />
            <path d="M0 800h1600" stroke="#ffcf82" strokeOpacity="0.22" strokeWidth="2" />
            <g fill="#111a36" stroke="#31436f" strokeOpacity="0.55">
              <rect x="96" y="742" width="190" height="58" rx="6" />
              <rect x="118" y="756" width="70" height="28" rx="4" fill="#18223f" />
              <rect x="202" y="756" width="64" height="10" rx="5" fill="#263454" />
              <rect x="202" y="772" width="44" height="10" rx="5" fill="#263454" />
              <rect x="440" y="700" width="150" height="100" rx="8" />
              <path d="M470 760h90M470 778h58" stroke="#64dfff" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
              <rect x="1180" y="758" width="120" height="42" rx="6" />
              <path d="M1200 758v-26M1280 758v-26" />
              <circle cx="1262" cy="742" r="16" />
            </g>

            {/* desk lamp with warm pool of light */}
            <g>
              <path d="M860 800V640q0-56 56-56" fill="none" stroke="#2c3b63" strokeWidth="8" strokeLinecap="round" />
              <path d="M896 560l68 34-44 32Z" fill="#3a4a78" />
              <ellipse cx="958" cy="712" rx="180" ry="86" fill="url(#lab-lamp)" className="lab__lamp-glow" />
            </g>
          </svg>
        </div>
        <div className="lab__particles">
          <ParticleCanvas variant="workshop" density={0.55} />
        </div>
      </div>

      <div className="container lab__content">
        <header className="lab__header">
          <div data-reveal="left">
            <SceneLabel number="09">The workshop</SceneLabel>
          </div>
          <h2 id="lab-title" className="lab__title" data-reveal="lines">
            Ideas still on the <em>workbench.</em>
          </h2>
          <p className="lab__lede" data-reveal="fade">
            Beyond finished projects, these are the directions I am testing. Some are early ideas, some are small experiments — none are presented as finished products.
          </p>
        </header>

        <div className="lab__layout">
          <article className="lab__purvo" data-reveal="left" aria-labelledby="purvo-title">
            <div className="lab__purvo-copy">
              <span className="lab__badge">
                <i aria-hidden="true" />
                {purvoLabs.status}
              </span>
              <h3 id="purvo-title" className="lab__purvo-title">
                {purvoLabs.name}
              </h3>
              <p className="lab__purvo-desc">{purvoLabs.description}</p>
              <ul className="lab__purvo-areas" aria-label="Areas of exploration">
                {purvoLabs.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
              <p className="lab__disclaimer">
                <span aria-hidden="true">✦</span> {purvoLabs.disclaimer}
              </p>
            </div>
            <div className="lab__purvo-art" aria-hidden="true">
              <svg viewBox="0 0 300 300">
                <defs>
                  <linearGradient id="purvo-sprout" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#9ff0b6" />
                    <stop offset="100%" stopColor="#3fae86" />
                  </linearGradient>
                </defs>
                <circle cx="150" cy="150" r="118" className="lab__purvo-ring" />
                <circle cx="150" cy="150" r="86" className="lab__purvo-ring lab__purvo-ring--dash" />
                <g className="lab__purvo-plant" fill="none" stroke="url(#purvo-sprout)" strokeWidth="5" strokeLinecap="round">
                  <path d="M150 236V112" />
                  <path d="M150 160c-34-6-52-30-54-62 34 6 52 28 54 62Z" fill="#3fae86" fillOpacity="0.28" />
                  <path d="M150 138c34-8 54-34 56-68-36 8-54 32-56 68Z" fill="#9ff0b6" fillOpacity="0.22" />
                  <path d="M150 236c-16 10-38 14-58 12M150 236c16 10 38 14 58 12M150 236v22" strokeWidth="3" />
                </g>
                <g className="lab__purvo-nodes" fill="#ffcf82">
                  <circle cx="92" cy="248" r="5" />
                  <circle cx="208" cy="248" r="5" />
                  <circle cx="150" cy="258" r="4" />
                </g>
                <path d="M84 70l0-16M84 70l16 0M216 70l0-16M216 70l-16 0" stroke="#9ff0b6" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          </article>

          <div className="lab__explore" data-reveal="right">
            <p className="lab__explore-label">Other areas of exploration</p>
            <div className="lab__tabs" role="group" aria-label="Areas of exploration">
              {workshopAreas.map((area) => {
                const Icon = areaIcons[area.icon];
                const isActive = area.id === activeArea.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    className={`lab__tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveId(area.id)}
                    aria-pressed={isActive}
                  >
                    <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                    <span>{area.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="lab__detail" key={activeArea.id} aria-live="polite">
              <h3 className="lab__detail-title">{activeArea.title}</h3>
              <p className="lab__detail-line">{activeArea.line}</p>
              <p className="lab__detail-text">{activeArea.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
