import { useMemo, type CSSProperties } from 'react';

interface CometProps {
  className?: string;
  onCatch?: () => void;
  delay?: number;
  duration?: number;
  top?: string;
  rise?: string;
  label?: string;
}

/** A CSS-animated comet with a luminous tail. Clicking it is an optional easter egg. */
export function Comet({
  className = '',
  onCatch,
  delay = 0,
  duration = 13,
  top = '12%',
  rise = '23vw',
  label = 'Catch the comet for a meteor shower',
}: CometProps) {
  const style = {
    '--comet-delay': `${delay}s`,
    '--comet-duration': `${duration}s`,
    '--comet-top': top,
    '--comet-rise': rise,
  } as CSSProperties;

  if (!onCatch) {
    return (
      <div className={`comet-wrap ${className}`} style={style} aria-hidden="true">
        <div className="comet-visual">
          <span className="comet__tail" />
          <span className="comet__trail comet__trail--one" />
          <span className="comet__trail comet__trail--two" />
          <span className="comet__head" />
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      className={`comet-wrap comet-wrap--button ${className}`}
      style={style}
      onClick={onCatch}
      aria-label={label}
      title={label}
    >
      <span className="comet-visual">
        <span className="comet__tail" />
        <span className="comet__trail comet__trail--one" />
        <span className="comet__trail comet__trail--two" />
        <span className="comet__head" />
      </span>
    </button>
  );
}

interface MeteorShowerProps {
  burst: number;
}

/** Renders a short burst of meteors whenever `burst` increments. */
export function MeteorShower({ burst }: MeteorShowerProps) {
  const meteors = useMemo(() => {
    if (burst <= 0) return [];
    const seed = burst * 7919;
    const rand = (offset: number) => {
      const value = Math.sin(seed + offset * 97.13) * 43758.5453;
      return value - Math.floor(value);
    };
    return Array.from({ length: 22 }, (_, index) => ({
      id: `${burst}-${index}`,
      left: `${30 + rand(index + 1) * 74}%`,
      top: `${2 + rand(index + 21) * 50}%`,
      dx: `${-(38 + rand(index + 41) * 46)}vw`,
      dy: `${20 + rand(index + 61) * 40}vh`,
      length: `${70 + rand(index + 81) * 150}px`,
      delay: `${rand(index + 101) * 0.9}s`,
      duration: `${0.9 + rand(index + 121) * 0.9}s`,
      angle: `${18 + rand(index + 141) * 24}deg`,
    }));
  }, [burst]);

  if (!meteors.length) return null;

  return (
    <div className="meteor-shower" key={burst} aria-hidden="true">
      {meteors.map((meteor) => (
        <span
          key={meteor.id}
          className="meteor"
          style={
            {
              left: meteor.left,
              top: meteor.top,
              width: meteor.length,
              '--meteor-dx': meteor.dx,
              '--meteor-dy': meteor.dy,
              '--meteor-angle': meteor.angle,
              '--meteor-delay': meteor.delay,
              '--meteor-duration': meteor.duration,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
