import { Cloud } from '../components/Clouds';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { SceneLabel } from '../components/SceneLabel';
import { Comet } from '../components/SkyEvents';
import { ScenePhoto } from '../components/ScenePhoto';
import { profile } from '../data/portfolio';

const orbitNodes = [
  { label: 'Software', angle: -90, radius: 46 },
  { label: 'Security', angle: -30, radius: 46 },
  { label: 'Networks', angle: 30, radius: 46 },
  { label: 'Linux', angle: 90, radius: 46 },
  { label: 'AI / ML', angle: 150, radius: 46 },
  { label: 'Research', angle: 210, radius: 46 },
];

export function CelestialScene() {
  return (
    <section id="about" className="scene celestial" data-scene="about" data-nav="about" aria-labelledby="celestial-title">
      <div className="celestial__bg" aria-hidden="true">
        <ScenePhoto src="./images/scenes/celestial.webp" className="celestial__photo" position="50% 46%" />
        <div className="celestial__stars">
          <ParticleCanvas variant="stars" density={1.15} />
        </div>
        <div className="celestial__sun" />
        <div className="celestial__glow" />

        <div className="celestial__layer" data-parallax data-speed="0.16">
          <Cloud tone="dusk" className="celestial-cloud celestial-cloud--a" />
          <Cloud tone="dusk" className="celestial-cloud celestial-cloud--b" puff />
          <Cloud tone="warm" className="celestial-cloud celestial-cloud--c" />
          <Cloud tone="dusk" className="celestial-cloud celestial-cloud--d" puff />
        </div>

        <div className="celestial__layer celestial__layer--near" data-parallax data-speed="0.32">
          <Cloud tone="warm" className="celestial-cloud celestial-cloud--e" />
          <Cloud tone="dusk" className="celestial-cloud celestial-cloud--f" puff />
          <Cloud tone="warm" className="celestial-cloud celestial-cloud--g" />
        </div>

        <div className="celestial__comet">
          <Comet top="14%" rise="18vw" duration={16} delay={1.5} />
        </div>
        <ParticleCanvas variant="embers" density={0.55} className="celestial__motes" />

        <div className="celestial__ridge">
          <div className="celestial__horizon-haze" />
          <svg viewBox="0 0 1440 430" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="cel-far" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9b7cac" />
                <stop offset="100%" stopColor="#4c4b86" />
              </linearGradient>
              <linearGradient id="cel-mid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5b528f" />
                <stop offset="100%" stopColor="#272d62" />
              </linearGradient>
              <linearGradient id="cel-near" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#151b46" />
                <stop offset="100%" stopColor="#0b1030" />
              </linearGradient>
              <linearGradient id="cel-rim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffd59b" stopOpacity="0.92" />
                <stop offset="55%" stopColor="#ff9f8c" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ff9f8c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 280 110 226l88 26 110-88 92 54 70-26 124 74 106-62 84 34 132-84 92 52 98-62 116 70 100-24 118 48v168H0Z" fill="url(#cel-far)" opacity="0.84" />
            <path d="M520 280l98-72 68 40 50-18 108 54 60-28 116 64-158-36-76 26-88-42-70 26Z" fill="url(#cel-rim)" />
            <path d="M0 332 90 286l80 30 122-64 84 48 70-14 96 54 108-44 122 48 92-54 116 62 90-36 126 24 100-42 144 58v62H0Z" fill="url(#cel-mid)" />
            <path d="M0 382c142-28 246-18 380 0 130 18 246-12 388-26 140-14 262 20 382 16 110-4 202-16 290-28v86H0Z" fill="url(#cel-near)" />
          </svg>
        </div>
      </div>

      <div className="celestial__panel celestial__panel--intro">
        <div className="container celestial__intro">
          <div data-reveal="left">
            <SceneLabel number="02">The celestial journey</SceneLabel>
          </div>
          <div className="celestial__lines">
            <p className="celestial__kicker" data-reveal="mask">
              SOMEWHERE BETWEEN
              <br />
              CURIOSITY AND CREATION...
            </p>
            <h2 id="celestial-title" className="celestial__title" data-reveal="lines">
              THIS IS WHERE
              <br />
              <em>MY JOURNEY</em> BEGINS.
            </h2>
          </div>
          <div className="celestial__cue" data-reveal="fade">
            <span className="celestial__cue-line" aria-hidden="true" />
            <span>Follow the light into the story</span>
          </div>
        </div>
      </div>

      <div className="celestial__panel celestial__panel--identity">
        <div className="container identity">
          <div className="identity__orbit" data-reveal="scale" aria-hidden="true">
            <div className="orbit orbit--one">
              <span className="orbit__dot" />
            </div>
            <div className="orbit orbit--two">
              <span className="orbit__dot" />
            </div>
            <div className="orbit orbit--three">
              <span className="orbit__dot" />
            </div>
            <div className="orbit__core">
              <span className="orbit__monogram">KK</span>
              <span className="orbit__caption">curiosity in orbit</span>
            </div>
            {orbitNodes.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              return (
                <span
                  key={node.label}
                  className="orbit-node"
                  style={{
                    left: `${50 + Math.cos(rad) * node.radius}%`,
                    top: `${50 + Math.sin(rad) * node.radius}%`,
                    animationDelay: `${(node.angle + 180) * 0.014}s`,
                  }}
                >
                  <i />
                  {node.label}
                </span>
              );
            })}
          </div>

          <div className="identity__copy">
            <div data-reveal="left">
              <SceneLabel number="✦">A brief introduction</SceneLabel>
            </div>
            <h3 className="identity__title" data-reveal="lines">
              Hello, I&apos;m <em>Kankan.</em>
            </h3>
            <p className="identity__body" data-reveal="fade">
              {profile.intro}
            </p>

            <dl className="identity__facts">
              <div className="fact" data-reveal="left">
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div className="fact" data-reveal="left">
                <dt>Studying</dt>
                <dd>{profile.degree}</dd>
              </div>
              <div className="fact" data-reveal="left">
                <dt>Institution</dt>
                <dd>{profile.institution}</dd>
              </div>
              <div className="fact" data-reveal="left">
                <dt>Expected graduation</dt>
                <dd>{profile.graduation}</dd>
              </div>
              <div className="fact fact--wide" data-reveal="left">
                <dt>Exploring</dt>
                <dd>Software · Cybersecurity · Networking · Linux · Research · AI/ML</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
