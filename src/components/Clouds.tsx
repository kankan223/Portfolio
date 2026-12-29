import type { CSSProperties } from 'react';

export type CloudTone = 'day' | 'warm' | 'dusk' | 'night';

interface CloudProps {
  tone?: CloudTone;
  className?: string;
  style?: CSSProperties;
  puff?: boolean;
}

/** Painted cloud built from the shared SVG symbol; colour comes from a CSS filter/tone class. */
export function Cloud({ tone = 'day', className = '', style, puff = false }: CloudProps) {
  return (
    <svg
      className={`cloud-art cloud-art--${tone} ${className}`}
      style={style}
      viewBox={puff ? '0 0 360 180' : '0 0 640 280'}
      aria-hidden="true"
      focusable="false"
    >
      <use href={puff ? '#cloud-puff' : '#cloud-art'} />
    </svg>
  );
}
