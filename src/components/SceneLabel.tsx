interface SceneLabelProps {
  number: string;
  children: React.ReactNode;
  tone?: 'light' | 'dark';
}

export function SceneLabel({ number, children, tone = 'light' }: SceneLabelProps) {
  return (
    <p className={`scene-label scene-label--${tone}`}>
      <span className="scene-label__line" aria-hidden="true" />
      <span className="scene-label__number">{number}</span>
      <span>{children}</span>
    </p>
  );
}

interface SceneHeadingProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h2' | 'h3';
}

/** A heading whose lines rise through a mask when scrolled into view. */
export function SceneHeading({ children, className = '', as: Tag = 'h2' }: SceneHeadingProps) {
  return (
    <Tag className={`scene-heading ${className}`} data-reveal="lines">
      {children}
    </Tag>
  );
}
