import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Menu, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import { navItems, sceneChapters, type NavId, type SceneId } from '../data/portfolio';
import { lockScroll, scrollToSelector, scrollToTop } from '../lib/scroll';
import { useAmbientAudio } from '../hooks/useAmbientAudio';

interface NavigationProps {
  visible: boolean;
  activeScene: SceneId;
}

export function Navigation({ visible, activeScene }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [audioOpen, setAudioOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const audio = useAmbientAudio(activeScene);
  const volumeId = useId();

  const activeNav = useMemo<NavId>(() => {
    return sceneChapters.find((scene) => scene.id === activeScene)?.nav ?? 'home';
  }, [activeScene]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener('resize', closeOnDesktop);
    return () => window.removeEventListener('resize', closeOnDesktop);
  }, []);

  // Release the menu's scroll lock before moving: Lenis ignores scrollTo() while stopped.
  const go = (id: NavId) => {
    if (menuOpen) lockScroll(false);
    setMenuOpen(false);
    scrollToSelector(`#${id}`);
  };

  const home = () => {
    if (menuOpen) lockScroll(false);
    setMenuOpen(false);
    scrollToTop();
  };

  return (
    <>
      <header
        className={`site-nav ${visible ? 'is-visible' : ''} ${scrolled || menuOpen ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}
      >
        <button type="button" className="site-nav__brand" onClick={home} aria-label="Kankan Kalita — back to the opening scene">
          <span className="site-nav__mark" aria-hidden="true">
            <i />
            KK
          </span>
          <span className="site-nav__brand-text">
            <strong>Kankan Kalita</strong>
            <small>Portfolio · 2026</small>
          </span>
        </button>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`site-nav__link ${activeNav === item.id ? 'is-active' : ''}`}
              onClick={() => go(item.id)}
              aria-current={activeNav === item.id ? 'location' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="site-nav__actions">
          <div className={`audio-control ${audio.enabled ? 'is-on' : ''} ${audioOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="audio-control__toggle"
              onClick={audio.toggle}
              aria-pressed={audio.enabled}
              aria-label={audio.enabled ? 'Turn ambient sound off' : 'Turn ambient sound on'}
              title={audio.enabled ? 'Sound on — click to mute' : 'Play original ambient soundscape'}
            >
              {audio.enabled ? <Volume2 size={17} strokeWidth={1.8} /> : <VolumeX size={17} strokeWidth={1.8} />}
              <span className="audio-control__label">{audio.enabled ? 'Sound on' : 'Sound off'}</span>
            </button>
            <button
              type="button"
              className="audio-control__more"
              onClick={() => setAudioOpen((open) => !open)}
              aria-expanded={audioOpen}
              aria-controls={volumeId}
              aria-label="Ambient sound volume"
            >
              <SlidersHorizontal size={15} strokeWidth={1.8} />
            </button>
            <div className="audio-control__panel" id={volumeId} hidden={!audioOpen}>
              <div className="audio-control__row">
                <span>Volume</span>
                <span>{Math.round(audio.volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="1"
                value={Math.round(audio.volume * 100)}
                onChange={(event) => audio.setVolume(Number(event.target.value) / 100)}
                aria-label="Ambient sound volume"
              />
              <p>
                {audio.enabled
                  ? 'An original, generated soundscape that shifts with each scene.'
                  : 'Sound is off. Press the speaker to begin.'}
              </p>
            </div>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            className="site-nav__menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
        {...(!menuOpen ? { inert: true } : {})}
      >
        <div className="mobile-menu__inner">
          <p className="mobile-menu__eyebrow">Navigate the journey</p>
          <nav className="mobile-menu__links" aria-label="Mobile navigation">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`mobile-menu__link ${activeNav === item.id ? 'is-active' : ''}`}
                onClick={() => go(item.id)}
                style={{ transitionDelay: menuOpen ? `${90 + index * 45}ms` : '0ms' }}
              >
                <span className="mobile-menu__index">0{index + 1}</span>
                <span className="mobile-menu__label">{item.label}</span>
                <ArrowUpRight size={19} strokeWidth={1.5} aria-hidden="true" />
              </button>
            ))}
          </nav>
          <div className="mobile-menu__footer">
            <p>Assam, India · NIT Silchar · Class of 2029</p>
            <button type="button" className="mobile-menu__home" onClick={home}>
              Return to the opening sky
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
