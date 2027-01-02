import { useState, type CSSProperties, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { SceneLabel } from '../components/SceneLabel';
import { Cloud } from '../components/Clouds';
import { ScenePhoto } from '../components/ScenePhoto';
import { skillGroups } from '../data/portfolio';

interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

const PADDING = 62;

const groupBounds: Record<string, Bounds> = Object.fromEntries(
  skillGroups.map((group) => {
    const xs = group.stars.map((star) => star.x);
    const ys = group.stars.map((star) => star.y);
    const minX = Math.max(0, Math.min(...xs) - PADDING);
    const maxX = Math.min(1000, Math.max(...xs) + PADDING);
    const minY = Math.max(0, Math.min(...ys) - PADDING);
    const maxY = Math.min(600, Math.max(...ys) + PADDING);
    return [group.id, { x: minX, y: minY, width: maxX - minX, height: maxY - minY }];
  }),
);

export function SkillsScene() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const focusId = selectedId ?? hoveredId;
  const focusGroup = skillGroups.find((group) => group.id === focusId) ?? null;
  const total = String(skillGroups.length).padStart(2, '0');

  const handleToggle = (id: string) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  const handleKeyDown = (event: KeyboardEvent<SVGGElement>, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle(id);
    } else if (event.key === 'Escape') {
      setSelectedId(null);
    }
  };

  const clearSelection = () => {
    setSelectedId(null);
    setHoveredId(null);
  };

  return (
    <section id="skills" className="scene skills" data-scene="skills" data-nav="skills" aria-labelledby="skills-title">
      <div className="skills__bg" aria-hidden="true">
        <ScenePhoto src="./images/scenes/skills.webp" className="skills__photo" position="50% 34%" />
        <div className="skills__nebula skills__nebula--a" />
        <div className="skills__nebula skills__nebula--b" />
        <div className="skills__nebula skills__nebula--c" />
        <div className="skills__stars">
          <ParticleCanvas variant="stars" density={1.5} />
        </div>
        <div className="skills__meteor" />
        <div className="skills__horizon">
          <Cloud tone="night" className="skills-cloud skills-cloud--a" />
          <Cloud tone="night" className="skills-cloud skills-cloud--b" puff />
          <Cloud tone="dusk" className="skills-cloud skills-cloud--c" />
          <svg className="skills__ridge" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="sk-far" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b3a78" />
                <stop offset="100%" stopColor="#1a1c4a" />
              </linearGradient>
              <linearGradient id="sk-near" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#151a40" />
                <stop offset="100%" stopColor="#080b1d" />
              </linearGradient>
            </defs>
            <path d="M0 190 150 120l120 46 170-104 130 78 120-40 190 100 150-82 140 56 210-114 140 92 140-58 140 70v196H0Z" fill="url(#sk-far)" opacity="0.75" />
            <path d="M0 262c220-42 400-30 620 2 250 36 430-26 680-20 130 3 220 6 300 0v116H0Z" fill="url(#sk-near)" />
          </svg>
        </div>
        <div className="skills__motes">
          <ParticleCanvas variant="embers" density={0.35} />
        </div>
      </div>

      <div className="container skills__content">
        <header className="skills__header">
          <div data-reveal="left">
            <SceneLabel number="06">The constellation universe</SceneLabel>
          </div>
          <h2 id="skills-title" className="skills__title" data-reveal="lines">
            Skills, mapped as <em>constellations.</em>
          </h2>
          <p className="skills__lede" data-reveal="fade">
            Each group of stars is a set of tools I use — or areas I am still exploring. Hover, tap or tab to a group to light it up.
          </p>
        </header>

        <div className="skills__layout">
          <div className="skills__map-wrap" data-reveal="scale">
            <svg
              className={`skills__map ${selectedId ? 'has-selection' : ''}`}
              viewBox="0 0 1000 600"
              role="group"
              aria-label="Map of skill constellations. Five groups of stars: programming, systems and command line, networking and cybersecurity, development tools, and areas of exploration."
            >
              <g className="skills__orbits" aria-hidden="true">
                <ellipse cx="500" cy="310" rx="460" ry="250" />
                <ellipse cx="500" cy="310" rx="350" ry="180" />
                <circle cx="500" cy="300" r="60" />
                <circle cx="500" cy="300" r="240" />
              </g>

              {skillGroups.map((group) => {
                const isFocus = focusId === group.id;
                const isDim = Boolean(focusId) && !isFocus;
                const isSelected = selectedId === group.id;
                const bounds = groupBounds[group.id];
                return (
                  <g
                    key={group.id}
                    className={`constellation ${isFocus ? 'is-focus' : ''} ${isDim ? 'is-dim' : ''} ${isSelected ? 'is-selected' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${group.title}: ${group.skills.join(', ')}. ${isSelected ? 'Selected.' : 'Press Enter to select.'}`}
                    aria-pressed={isSelected}
                    onClick={() => handleToggle(group.id)}
                    onKeyDown={(event) => handleKeyDown(event, group.id)}
                    onMouseEnter={() => setHoveredId(group.id)}
                    onMouseLeave={() => setHoveredId((current) => (current === group.id ? null : current))}
                    onFocus={() => setHoveredId(group.id)}
                    onBlur={() => setHoveredId((current) => (current === group.id ? null : current))}
                  >
                    <rect
                      className="constellation__hit"
                      x={bounds.x}
                      y={bounds.y}
                      width={bounds.width}
                      height={bounds.height}
                    />
                    {group.paths.map((path, pathIndex) => (
                      <polyline
                        key={pathIndex}
                        className="constellation__line"
                        points={path.map((starIndex) => `${group.stars[starIndex].x},${group.stars[starIndex].y}`).join(' ')}
                        style={{ '--path-delay': `${pathIndex * 0.55}s` } as CSSProperties}
                      />
                    ))}
                    {group.stars.map((star, starIndex) => (
                      <g
                        key={`${group.id}-${starIndex}`}
                        className={`star ${star.name ? 'star--named' : 'star--small'}`}
                        transform={`translate(${star.x} ${star.y})`}
                        style={{ '--star-delay': `${starIndex * 0.12}s` } as CSSProperties}
                      >
                        <circle className="star__halo" r={star.size * 3.4} />
                        <circle className="star__core" r={star.size} />
                        {star.name && (
                          <text className="star__name" y={-star.size - 13} textAnchor="middle">
                            {star.name}
                          </text>
                        )}
                      </g>
                    ))}
                  </g>
                );
              })}
            </svg>
            <p className="skills__hint">
              <span aria-hidden="true">✦</span> Five constellations · eleven named stars · no percentage bars
            </p>
          </div>

          <aside className="skills__panel" aria-live="polite" aria-label="Constellation details">
            {focusGroup ? (
              <div className="skills-panel__inner" key={focusGroup.id}>
                <div className="skills-panel__top">
                  <span className="skills-panel__kicker">
                    Constellation {focusGroup.index} / {total}
                    {selectedId === focusGroup.id ? ' · Locked' : ' · Preview'}
                  </span>
                  {selectedId === focusGroup.id && (
                    <button type="button" className="icon-button" onClick={clearSelection} aria-label="Close constellation details">
                      <X size={18} />
                    </button>
                  )}
                </div>
                <h3 className="skills-panel__title">{focusGroup.title}</h3>
                <p className="skills-panel__desc">{focusGroup.description}</p>
                <ul className="skills-panel__list">
                  {focusGroup.skills.map((skill) => (
                    <li key={skill}>
                      <i aria-hidden="true" />
                      {skill}
                    </li>
                  ))}
                </ul>
                <p className="skills-panel__note">
                  {selectedId === focusGroup.id
                    ? 'Locked in. Pick another constellation to compare, or close this note.'
                    : 'Click, tap or press Enter to lock this constellation.'}
                </p>
              </div>
            ) : (
              <div className="skills-panel__empty">
                <span className="skills-panel__mark" aria-hidden="true">
                  ✦
                </span>
                <h3 className="skills-panel__title">Choose a constellation</h3>
                <p className="skills-panel__desc">
                  Skills here are shown by the tools I actually use and the projects behind them. No invented ratings, no filled bars.
                </p>
                <ul className="skills-panel__legend">
                  {skillGroups.map((group) => (
                    <li key={group.id}>
                      <i aria-hidden="true" />
                      <span>{group.index}</span>
                      {group.title}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
