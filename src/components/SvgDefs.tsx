/** Shared SVG defs: gradients, filters and the painted cloud symbol used across scenes. */
export function SvgDefs() {
  return (
    <svg className="svg-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cloud-day" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="48%" stopColor="#f4f9ff" />
          <stop offset="100%" stopColor="#bfdcf7" />
        </linearGradient>
        <linearGradient id="cloud-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff8ea" />
          <stop offset="44%" stopColor="#ffd9c4" />
          <stop offset="100%" stopColor="#e996a9" />
        </linearGradient>
        <linearGradient id="cloud-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7d9f1" />
          <stop offset="42%" stopColor="#b58bc9" />
          <stop offset="100%" stopColor="#514b8f" />
        </linearGradient>
        <linearGradient id="cloud-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b8fd0" />
          <stop offset="100%" stopColor="#242957" />
        </linearGradient>
        <linearGradient id="comet-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#64dfff" stopOpacity="0" />
          <stop offset="35%" stopColor="#f49bc0" stopOpacity="0.55" />
          <stop offset="72%" stopColor="#ffe6c7" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id="ribbon-red" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8f1838" />
          <stop offset="35%" stopColor="#ef476f" />
          <stop offset="55%" stopColor="#ff9aae" />
          <stop offset="75%" stopColor="#d52b55" />
          <stop offset="100%" stopColor="#8f1838" />
        </linearGradient>
        <linearGradient id="mountain-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <filter id="cloud-soft" x="-10%" y="-20%" width="120%" height="140%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
        <filter id="soft-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <symbol id="cloud-art" viewBox="0 0 640 280">
          <g filter="url(#cloud-soft)">
            <ellipse cx="318" cy="223" rx="284" ry="38" fill="url(#cloud-day)" opacity="0.55" />
            <circle cx="172" cy="188" r="66" fill="url(#cloud-day)" />
            <circle cx="248" cy="144" r="84" fill="url(#cloud-day)" />
            <circle cx="338" cy="122" r="100" fill="url(#cloud-day)" />
            <circle cx="428" cy="158" r="78" fill="url(#cloud-day)" />
            <circle cx="492" cy="193" r="54" fill="url(#cloud-day)" />
            <ellipse cx="322" cy="200" rx="244" ry="52" fill="url(#cloud-day)" />
            <ellipse cx="318" cy="218" rx="256" ry="28" fill="url(#cloud-day)" opacity="0.8" />
            <path
              d="M186 145c26-28 63-37 94-21 13-30 56-45 88-24 26-22 68-17 85 11 24-2 48 10 58 30-36-12-72-5-100 5-44-18-92-12-128 7-38-20-70-13-97-8Z"
              fill="#ffffff"
              opacity="0.46"
            />
            <path
              d="M120 202c46-13 104-15 160-8 62-10 138-8 214 2 22 3 36 6 48 10-72 14-158 17-246 12-72 5-131-3-176-16Z"
              fill="#9fc5e8"
              opacity="0.34"
            />
          </g>
        </symbol>

        <symbol id="cloud-puff" viewBox="0 0 360 180">
          <g filter="url(#cloud-soft)">
            <circle cx="100" cy="118" r="42" fill="url(#cloud-day)" />
            <circle cx="158" cy="86" r="58" fill="url(#cloud-day)" />
            <circle cx="226" cy="104" r="48" fill="url(#cloud-day)" />
            <ellipse cx="170" cy="128" rx="134" ry="32" fill="url(#cloud-day)" />
            <path
              d="M112 92c18-17 43-23 62-11 12-22 44-28 62-10 20-9 42 0 50 18-28-8-53-2-76 5-33-12-67-10-98-2Z"
              fill="#ffffff"
              opacity="0.5"
            />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
