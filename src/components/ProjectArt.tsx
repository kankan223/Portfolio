import type { Project } from '../data/portfolio';

/** Original decorative preview artwork used when a project has no repository screenshot. */
export function ProjectArt({ kind }: { kind: Project['art'] }) {
  if (kind !== 'data') {
    return (
      <svg className="project-art" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="pa-orbit" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffcf70" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ffcf70" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="#101829" />
        <circle cx="320" cy="200" r="150" fill="url(#pa-orbit)" />
        <g fill="none" stroke="#ffe2a8" strokeOpacity="0.4" strokeWidth="1.4">
          <ellipse cx="320" cy="200" rx="190" ry="70" />
          <ellipse cx="320" cy="200" rx="120" ry="44" />
          <circle cx="320" cy="200" r="60" />
        </g>
        <circle cx="320" cy="200" r="12" fill="#ffe2a8" />
        <circle cx="510" cy="200" r="6" fill="#ffcf70" />
        <circle cx="230" cy="170" r="4" fill="#ffe2a8" />
      </svg>
    );
  }

  return (
    <svg className="project-art project-art--data" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pa-data-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#141d36" />
          <stop offset="100%" stopColor="#0b1123" />
        </linearGradient>
        <linearGradient id="pa-data-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#243153" />
          <stop offset="100%" stopColor="#16203c" />
        </linearGradient>
        <linearGradient id="pa-data-chip" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffcf70" />
          <stop offset="100%" stopColor="#ff9d7a" />
        </linearGradient>
        <pattern id="pa-data-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0v32" fill="none" stroke="#7fa0d8" strokeOpacity="0.1" />
        </pattern>
      </defs>

      <rect width="640" height="400" fill="url(#pa-data-bg)" />
      <rect width="640" height="400" fill="url(#pa-data-grid)" />

      {/* web pages being read */}
      <g className="pa-data-page pa-data-page--a">
        <rect x="48" y="62" width="150" height="188" rx="12" fill="url(#pa-data-card)" stroke="#4a5f91" strokeOpacity="0.5" />
        <rect x="64" y="80" width="118" height="10" rx="5" fill="#ffcf70" opacity="0.75" />
        <rect x="64" y="102" width="92" height="6" rx="3" fill="#9fb4dd" opacity="0.5" />
        <rect x="64" y="118" width="110" height="6" rx="3" fill="#9fb4dd" opacity="0.35" />
        <rect x="64" y="134" width="76" height="6" rx="3" fill="#9fb4dd" opacity="0.45" />
        <rect x="64" y="160" width="118" height="8" rx="4" fill="#64dfff" opacity="0.55" />
        <rect x="64" y="180" width="98" height="6" rx="3" fill="#9fb4dd" opacity="0.35" />
        <rect x="64" y="196" width="108" height="6" rx="3" fill="#9fb4dd" opacity="0.4" />
        <rect x="64" y="212" width="70" height="6" rx="3" fill="#9fb4dd" opacity="0.3" />
      </g>
      <g className="pa-data-page pa-data-page--b">
        <rect x="70" y="278" width="120" height="70" rx="10" fill="url(#pa-data-card)" stroke="#4a5f91" strokeOpacity="0.45" />
        <rect x="84" y="292" width="64" height="8" rx="4" fill="#ffcf70" opacity="0.7" />
        <rect x="84" y="310" width="92" height="5" rx="2.5" fill="#9fb4dd" opacity="0.4" />
        <rect x="84" y="324" width="74" height="5" rx="2.5" fill="#9fb4dd" opacity="0.3" />
      </g>

      {/* extraction paths */}
      <g fill="none" stroke="#ffcf70" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="7 9" className="pa-data-flow">
        <path d="M206 140C290 140 296 190 372 190" />
        <path d="M198 312C290 312 300 250 372 250" />
      </g>
      <g fill="#ffcf70">
        <circle cx="372" cy="190" r="4" />
        <circle cx="372" cy="250" r="4" />
      </g>

      {/* structured output table */}
      <g className="pa-data-table">
        <rect x="384" y="92" width="214" height="236" rx="14" fill="url(#pa-data-card)" stroke="#4a5f91" strokeOpacity="0.55" />
        <rect x="384" y="92" width="214" height="38" rx="14" fill="#1d2a4a" />
        <text x="402" y="117" fill="#f4f7fc" fontSize="13" fontFamily="JetBrains Mono Variable, monospace">
          quotes.csv
        </text>
        <circle cx="574" cy="111" r="5" fill="#ffcf70" />
        <circle cx="558" cy="111" r="5" fill="#64dfff" opacity="0.7" />
        {Array.from({ length: 8 }, (_, row) => {
          const y = 144 + row * 22;
          const widths = [58, 46, 64, 52, 68, 42, 60, 48];
          return (
            <g key={row}>
              <rect x="402" y={y} width="34" height="8" rx="4" fill="#ffcf70" opacity={0.72 - row * 0.04} />
              <rect x="446" y={y} width={widths[row]} height="8" rx="4" fill="#9fb4dd" opacity="0.42" />
              <rect x="540" y={y} width="40" height="8" rx="4" fill="#64dfff" opacity={0.32} />
              <line x1="402" y1={y + 14} x2="580" y2={y + 14} stroke="#7fa0d8" strokeOpacity="0.12" />
            </g>
          );
        })}
      </g>

      {/* CSV export chip */}
      <g className="pa-data-chip">
        <rect x="474" y="340" width="124" height="34" rx="17" fill="url(#pa-data-chip)" />
        <path d="M496 357l-7 0m0 0 4-4m-4 4 4 4M498 350v14m0 0h5m-5 0h5" fill="none" stroke="#2a1c14" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(4 0)" />
        <text x="514" y="362" fill="#2a1c14" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">
          export CSV
        </text>
      </g>
    </svg>
  );
}
