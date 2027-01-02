import { useState } from 'react';
import { ArrowDownRight, Plus } from 'lucide-react';
import { Cloud } from '../components/Clouds';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { SceneLabel } from '../components/SceneLabel';
import { ScenePhoto } from '../components/ScenePhoto';
import { profile } from '../data/portfolio';
import { scrollToSelector } from '../lib/scroll';

export function EducationScene() {
  const [noteOpen, setNoteOpen] = useState(false);

  return (
    <section id="education" className="scene education" data-scene="education" data-nav="about" aria-labelledby="education-title">
      <div className="education__sky" aria-hidden="true">
        <ScenePhoto src="./images/scenes/education.webp" className="education__photo" position="50% 52%" />
        <div className="education__sun" />
        <Cloud tone="day" className="education-cloud education-cloud--a" />
        <Cloud tone="warm" className="education-cloud education-cloud--b" puff />
        <Cloud tone="day" className="education-cloud education-cloud--c" />
      </div>

      <div className="education__art" aria-hidden="true">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="edu-ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#668b6f" />
              <stop offset="100%" stopColor="#1d3f45" />
            </linearGradient>
            <linearGradient id="edu-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff0d4" />
              <stop offset="55%" stopColor="#f1c8a6" />
              <stop offset="100%" stopColor="#c58e85" />
            </linearGradient>
            <linearGradient id="edu-wall-side" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8bfa7" />
              <stop offset="100%" stopColor="#a8777c" />
            </linearGradient>
            <linearGradient id="edu-roof" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c97062" />
              <stop offset="100%" stopColor="#8b4e5c" />
            </linearGradient>
            <linearGradient id="edu-path" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe0bd" />
              <stop offset="100%" stopColor="#9e807e" />
            </linearGradient>
            <pattern id="edu-windows" width="64" height="98" patternUnits="userSpaceOnUse">
              <path d="M12 92V38a20 20 0 0 1 40 0v54Z" fill="#ffd78f" opacity="0.86" />
              <path d="M31 18v74M12 58h40" stroke="#85585f" strokeWidth="3" opacity="0.62" />
              <path d="M9 94h46" stroke="#f5d7bc" strokeWidth="5" />
            </pattern>
            <pattern id="edu-windows-cool" width="64" height="98" patternUnits="userSpaceOnUse">
              <path d="M12 92V38a20 20 0 0 1 40 0v54Z" fill="#9bc5e2" opacity="0.58" />
              <path d="M31 18v74M12 58h40" stroke="#85585f" strokeWidth="3" opacity="0.62" />
              <path d="M9 94h46" stroke="#f5d7bc" strokeWidth="5" />
            </pattern>
            <filter id="edu-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="14" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* golden sun and distant campus hills */}
          <circle cx="1230" cy="330" r="180" fill="#fff0c8" opacity="0.26" />
          <circle cx="1230" cy="330" r="66" fill="#fff8e3" opacity="0.9" />
          <path d="M0 690c180-58 330-70 520-30 184 38 364 14 548-16 206-34 356-10 532 40v216H0Z" fill="#6f927c" opacity="0.65" />
          <path d="M0 742c210-40 376-28 560 4 226 38 416-24 650-14 152 6 284 12 390 0v168H0Z" fill="url(#edu-ground)" />

          {/* distant trees */}
          <g fill="#2f655b" opacity="0.84">
            <circle cx="650" cy="668" r="60" /><circle cx="706" cy="686" r="48" /><circle cx="600" cy="700" r="46" />
            <circle cx="1548" cy="650" r="68" /><circle cx="1596" cy="700" r="50" />
          </g>

          {/* main academic building */}
          <g>
            {/* wings */}
            <rect x="760" y="548" width="220" height="194" fill="url(#edu-wall-side)" />
            <rect x="1400" y="548" width="180" height="194" fill="url(#edu-wall-side)" />
            <path d="M744 552 870 486l136 66Z" fill="url(#edu-roof)" />
            <path d="M1392 552 1490 492l102 60Z" fill="url(#edu-roof)" />
            <rect x="782" y="572" width="176" height="154" fill="url(#edu-windows-cool)" />
            <rect x="1418" y="572" width="140" height="154" fill="url(#edu-windows)" />

            {/* central block */}
            <rect x="968" y="470" width="444" height="272" fill="url(#edu-wall)" />
            <path d="M946 476 1188 356l246 120Z" fill="url(#edu-roof)" />
            <path d="M946 476h492" stroke="#f7d7b8" strokeWidth="8" />
            <rect x="1000" y="500" width="380" height="218" fill="url(#edu-windows)" />
            <rect x="986" y="494" width="16" height="242" fill="#f7dcc1" />
            <rect x="1378" y="494" width="16" height="242" fill="#f7dcc1" />
            <rect x="1180" y="494" width="16" height="242" fill="#f7dcc1" />

            {/* clock tower */}
            <rect x="1118" y="248" width="140" height="494" fill="url(#edu-wall)" />
            <path d="M1100 254 1188 160l88 94Z" fill="url(#edu-roof)" />
            <path d="M1188 160v-44" stroke="#744a55" strokeWidth="5" />
            <path d="M1188 118l36 14-36 15Z" fill="#ffcf7c" />
            <rect x="1144" y="288" width="88" height="88" rx="10" fill="#f7dcc1" />
            <circle cx="1188" cy="332" r="32" fill="#fff3da" stroke="#875763" strokeWidth="5" />
            <path d="M1188 332v-19M1188 332l14 9" stroke="#875763" strokeWidth="4" strokeLinecap="round" />
            <rect x="1150" y="398" width="76" height="130" fill="url(#edu-windows)" />
            <rect x="1130" y="604" width="116" height="138" fill="url(#edu-windows-cool)" />
            <circle cx="1188" cy="332" r="72" fill="#ffe3a3" opacity="0.2" filter="url(#edu-glow)" />

            {/* steps */}
            <path d="M1010 742h380l32 28h-444Z" fill="#d6b6ad" />
            <path d="M986 770h436l34 26H952Z" fill="#bfa0a2" />
            <path d="M744 742h240v20H728Z" fill="#a9838a" />
            <path d="M1388 742h218v20h-204Z" fill="#a9838a" />
          </g>

          {/* winding pathway */}
          <path d="M1080 794h240l200 106H760Z" fill="url(#edu-path)" opacity="0.72" />
          <path d="M1198 796h8l2 104h-16Z" fill="#fff2d8" opacity="0.3" />

          {/* foreground blossom trees */}
          <g>
            <path d="M1472 900c-12-112-8-172 16-244M1488 762c36-28 58-58 66-94M1480 712c-42-22-66-50-82-88" fill="none" stroke="#2b2e4e" strokeWidth="18" strokeLinecap="round" />
            <g fill="#31635a">
              <circle cx="1502" cy="602" r="92" /><circle cx="1420" cy="660" r="66" /><circle cx="1578" cy="676" r="70" />
            </g>
            <g fill="#4a8a70" opacity="0.86">
              <circle cx="1472" cy="548" r="54" /><circle cx="1570" cy="608" r="46" /><circle cx="1408" cy="616" r="40" />
            </g>
            <g fill="#ffc0ce" opacity="0.92">
              <circle cx="1438" cy="520" r="10" /><circle cx="1498" cy="542" r="8" /><circle cx="1546" cy="584" r="9" />
              <circle cx="1394" cy="590" r="7" /><circle cx="1588" cy="634" r="7" /><circle cx="1462" cy="640" r="8" />
              <circle cx="1518" cy="672" r="6" /><circle cx="1372" cy="640" r="5" />
            </g>
            <path d="M124 900c8-108 2-190-14-262M112 770c-36-28-52-58-58-92M118 712c44-24 68-54 78-90" fill="none" stroke="#232b4a" strokeWidth="18" strokeLinecap="round" />
            <g fill="#2f5e59">
              <circle cx="64" cy="618" r="88" /><circle cx="156" cy="664" r="66" /><circle cx="-8" cy="690" r="64" />
            </g>
            <g fill="#47866e" opacity="0.88">
              <circle cx="96" cy="562" r="52" /><circle cx="172" cy="620" r="42" />
            </g>
            <g fill="#ffc0ce" opacity="0.92">
              <circle cx="128" cy="534" r="9" /><circle cx="68" cy="566" r="8" /><circle cx="182" cy="594" r="8" />
              <circle cx="32" cy="628" r="7" /><circle cx="146" cy="646" r="7" /><circle cx="208" cy="634" r="6" />
            </g>
          </g>

          <rect x="0" y="800" width="1600" height="100" fill="#122f3e" opacity="0.26" />
        </svg>
      </div>

      <div className="education__veil" aria-hidden="true" />
      <div className="education__particles" aria-hidden="true">
        <ParticleCanvas variant="petals" density={0.45} />
      </div>

      <div className="container education__content">
        <div className="education__copy">
          <div data-reveal="left">
            <SceneLabel number="04">Education · The campus</SceneLabel>
          </div>
          <h2 id="education-title" className="education__title" data-reveal="lines">
            A place to learn,
            <br />
            question &amp; <em>build.</em>
          </h2>
          <p className="education__lede" data-reveal="fade">
            Every concept I meet in class becomes more real when I can turn it into a small working project.
          </p>
        </div>

        <div className="edu-card" data-reveal="right">
          <div className="edu-card__top">
            <span className="edu-card__status">
              <i aria-hidden="true" /> Degree in progress
            </span>
            <span className="edu-card__index">EDU / 01</span>
          </div>
          <h3 className="edu-card__degree">{profile.degree}</h3>
          <p className="edu-card__school">{profile.institution}</p>
          <dl className="edu-card__facts">
            <div>
              <dt>Expected graduation</dt>
              <dd>{profile.graduation}</dd>
            </div>
            <div>
              <dt>Campus</dt>
              <dd>Assam, India</dd>
            </div>
          </dl>

          <button
            type="button"
            className={`edu-card__toggle ${noteOpen ? 'is-open' : ''}`}
            onClick={() => setNoteOpen((open) => !open)}
            aria-expanded={noteOpen}
            aria-controls="campus-note"
          >
            <span>{noteOpen ? 'Close the campus note' : 'Read a campus note'}</span>
            <Plus size={16} aria-hidden="true" />
          </button>
          <div id="campus-note" className={`edu-card__note ${noteOpen ? 'is-open' : ''}`}>
            <p>
              I am at my best when I am building. Coursework gives me the vocabulary; projects like NetSpecter and Quote Scraper give me a reason to use it. I am still early in the degree and I like keeping it that way in my head — there is always more to learn.
            </p>
          </div>

          <button type="button" className="text-link text-link--light" onClick={() => scrollToSelector('#journey')}>
            Continue to the Learning Journey <ArrowDownRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
