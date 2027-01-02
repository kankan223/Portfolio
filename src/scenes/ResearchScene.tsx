import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { SceneLabel } from '../components/SceneLabel';
import { ScenePhoto } from '../components/ScenePhoto';
import { researchRecords } from '../data/portfolio';

const SENSOR_COUNT = 8;
const SENTINEL_INDEX = 0;

const sensors = Array.from({ length: SENSOR_COUNT }, (_, index) => {
  const angle = (-90 + (index * 360) / SENSOR_COUNT) * (Math.PI / 180);
  const isSentinel = index === SENTINEL_INDEX;
  return {
    index,
    isSentinel,
    x: 280 + Math.cos(angle) * 138,
    y: 214 + Math.sin(angle) * 138,
  };
});

export function ResearchScene() {
  const [openId, setOpenId] = useState<string | null>(researchRecords[0]?.id ?? null);

  return (
    <section id="research" className="scene research" data-scene="research" data-nav="research" aria-labelledby="research-title">
      <div className="research__bg" aria-hidden="true">
        <ScenePhoto src="./images/scenes/research.webp" className="research__photo" position="50% 34%" />
        <div className="research__glow research__glow--a" />
        <div className="research__glow research__glow--b" />
        <div className="research__grid" />
        <div className="research__scan" />
        <div className="research__particles">
          <ParticleCanvas variant="data" density={0.7} />
        </div>
      </div>

      <div className="container research__content">
        <header className="research__header">
          <div data-reveal="left">
            <SceneLabel number="08">The research observatory</SceneLabel>
          </div>
          <h2 id="research-title" className="research__title" data-reveal="lines">
            Where curiosity meets <em>evidence.</em>
          </h2>
          <p className="research__lede" data-reveal="fade">
            I support MOX gas-sensor research through hardware-related checks and reproducibility work. Two public Zenodo records document the work — every claim on this page comes from those records.
          </p>
        </header>

        <div className="research__layout">
          <figure className="research__figure" data-reveal="left">
            <div className="research__diagram-wrap">
              <svg
                className="research__diagram"
                viewBox="0 0 560 440"
                role="img"
                aria-label="Conceptual diagram: one continuously heated sentinel sensor beside seven gated sensors in an eight-sensor array, all connected to a microcontroller."
              >
                <defs>
                  <radialGradient id="res-chip" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#64dfff" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#64dfff" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="res-pad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1c335c" />
                    <stop offset="100%" stopColor="#0e1c3a" />
                  </linearGradient>
                </defs>

                <g className="research__rings">
                  <circle cx="280" cy="214" r="192" />
                  <circle cx="280" cy="214" r="112" />
                  <circle cx="280" cy="214" r="58" />
                </g>

                <circle cx="280" cy="214" r="150" fill="url(#res-chip)" opacity="0.5" />

                {sensors.map((sensor) => (
                  <line
                    key={`link-${sensor.index}`}
                    className={`research__link ${sensor.isSentinel ? 'is-sentinel' : 'is-gated'}`}
                    x1="280"
                    y1="214"
                    x2={sensor.x}
                    y2={sensor.y}
                  />
                ))}

                {sensors.map((sensor) => (
                  <g key={sensor.index} className={`research__pad ${sensor.isSentinel ? 'is-sentinel' : 'is-gated'}`}>
                    {sensor.isSentinel && <circle className="research__pad-pulse" cx={sensor.x} cy={sensor.y} r="30" />}
                    <circle className="research__pad-body" cx={sensor.x} cy={sensor.y} r={sensor.isSentinel ? 25 : 17} />
                    <circle className="research__pad-core" cx={sensor.x} cy={sensor.y} r={sensor.isSentinel ? 8 : 5} />
                  </g>
                ))}

                <g className="research__chip">
                  <rect x="222" y="176" width="116" height="76" rx="14" fill="url(#res-pad)" stroke="#64dfff" strokeOpacity="0.55" />
                  <text x="280" y="207" textAnchor="middle" className="research__chip-title">
                    MCU
                  </text>
                  <text x="280" y="226" textAnchor="middle" className="research__chip-sub">
                    8-sensor array
                  </text>
                  <circle cx="280" cy="242" r="3" className="research__chip-led" />
                </g>

                <g className="research__labels">
                  <text x="280" y="38" textAnchor="middle" className="research__label research__label--sentinel">
                    sentinel · always heated
                  </text>
                  <text x="280" y="426" textAnchor="middle" className="research__label">
                    seven sensors · gated behind the sentinel
                  </text>
                </g>
              </svg>
            </div>
            <figcaption className="research__caption">
              <span aria-hidden="true">◇</span> Conceptual diagram of the gating idea in the preprint. It shows no measured data.
            </figcaption>
          </figure>

          <div className="research__records" data-reveal="right">
            {researchRecords.map((record) => {
              const isOpen = openId === record.id;
              const bodyId = `record-body-${record.id}`;
              return (
                <article key={record.id} className={`research-card ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="research-card__head"
                    onClick={() => setOpenId((current) => (current === record.id ? null : record.id))}
                    aria-expanded={isOpen}
                    aria-controls={bodyId}
                  >
                    <span className="research-card__index" aria-hidden="true">
                      {record.index}
                    </span>
                    <span className="research-card__headtext">
                      <span className="research-card__type">
                        {record.type} · {record.dateLabel}
                      </span>
                      <span className="research-card__name">{record.title}</span>
                      <span className="research-card__authors">
                        {record.authors.map((author) => (
                          <span key={author.name}>
                            {author.name}
                            {author.affiliation ? ` (${author.affiliation})` : ''}
                          </span>
                        ))}
                      </span>
                    </span>
                    <span className="research-card__toggle" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>

                  <div id={bodyId} className="research-card__body">
                    <div className="research-card__body-inner">
                      <p className="research-card__summary">{record.summary}</p>
                      <p className="research-card__context">{record.context}</p>
                      <ul className="research-card__tags" aria-label="Focus">
                        {record.focus.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <dl className="research-card__meta">
                        <div>
                          <dt>DOI</dt>
                          <dd>{record.doi}</dd>
                        </div>
                        <div>
                          <dt>Version</dt>
                          <dd>{record.version}</dd>
                        </div>
                        <div>
                          <dt>License</dt>
                          <dd>{record.license}</dd>
                        </div>
                      </dl>
                      <a className="text-link text-link--light research-card__link" href={record.url} target="_blank" rel="noreferrer">
                        Open the Zenodo record <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
            <p className="research__disclaimer">
              <span aria-hidden="true">✦</span> No physical gas sensor was available for every contemplated verification step. Results above are quoted from the records — none are new measurements.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
