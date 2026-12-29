import { useEffect, useMemo, useState } from 'react';
import { sceneChapters, type SceneId } from '../data/portfolio';
import { scrollToSelector } from '../lib/scroll';

interface ScrollIndicatorProps {
  activeScene: SceneId;
}

export function ScrollIndicator({ activeScene }: ScrollIndicatorProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const current = useMemo(() => {
    return sceneChapters.find((chapter) => chapter.id === activeScene) ?? sceneChapters[0];
  }, [activeScene]);

  return (
    <>
      <div
        className="progress-bar"
        role="progressbar"
        aria-label="Journey progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <aside className="chapter-rail" aria-label="Journey chapters">
        <div className="chapter-rail__current" aria-live="polite">
          <span className="chapter-rail__number">{current.number}</span>
          <span className="chapter-rail__slash">/</span>
          <span className="chapter-rail__total">{String(sceneChapters.length).padStart(2, '0')}</span>
        </div>
        <div className="chapter-rail__dots">
          {sceneChapters.map((chapter) => {
            const isActive = chapter.id === activeScene;
            return (
              <button
                key={chapter.id}
                type="button"
                className={`chapter-rail__dot ${isActive ? 'is-active' : ''}`}
                onClick={() => scrollToSelector(`#${chapter.id}`)}
                aria-label={`Go to chapter ${chapter.number}: ${chapter.label}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <span className="chapter-rail__tooltip">
                  <i>{chapter.number}</i> {chapter.label}
                </span>
              </button>
            );
          })}
        </div>
        <span className="chapter-rail__label">{current.label}</span>
      </aside>

      <div className="scroll-percent" aria-hidden="true">
        {String(Math.round(progress * 100)).padStart(2, '0')}% traversed
      </div>
    </>
  );
}
