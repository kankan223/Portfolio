import { useEffect, useRef, useState } from 'react';

interface LoadingExperienceProps {
  onDone: () => void;
  reducedMotion: boolean;
}

/** Brief opening curtain shown only while fonts and the first scene settle. */
export function LoadingExperience({ onDone, reducedMotion }: LoadingExperienceProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    let raf = 0;
    let fontsReady = false;
    const start = performance.now();
    const minimumDuration = reducedMotion ? 450 : 1500;

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setProgress(100);
      setLeaving(true);
      const timer = window.setTimeout(() => onDone(), reducedMotion ? 100 : 760);
      timers.push(timer);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / minimumDuration);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const ceiling = fontsReady ? 100 : 86;
      setProgress(Math.round(eased * ceiling));
      if (ratio >= 1 && fontsReady) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    const safety = window.setTimeout(finish, 5200);
    timers.push(safety);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [onDone, reducedMotion]);

  return (
    <div
      className={`loader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Preparing the portfolio"
    >
      <div className="loader__stars" aria-hidden="true" />
      <div className="loader__orbit" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <button type="button" className="loader__skip" onClick={() => onDone()}>
        Skip intro <span aria-hidden="true">→</span>
      </button>

      <div className="loader__content">
        <div className="loader__monogram" aria-hidden="true">
          <span>K</span>
          <i />
          <span>K</span>
        </div>
        <p className="loader__eyebrow">A PORTFOLIO IN MOTION</p>
        <h1 className="loader__name">Kankan Kalita</h1>
        <p className="loader__line">Preparing the sky, the city and the stars…</p>

        <div className="loader__meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <div className="loader__meta">
          <span>LOADING THE JOURNEY</span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  );
}
