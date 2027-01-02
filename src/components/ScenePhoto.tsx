interface ScenePhotoProps {
  /** Image file under `public/images/scenes/`. */
  src: string;
  className?: string;
  /** CSS object-position, used to pick the focal point of the crop. */
  position?: string;
  parallax?: boolean;
}

/** A full-bleed photograph used as a scene backdrop. Decorative, so alt is empty. */
export function ScenePhoto({ src, className = '', position, parallax = true }: ScenePhotoProps) {
  return (
    <img
      className={`scene-photo ${className}`.trim()}
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
      data-parallax={parallax ? '' : undefined}
      data-speed={parallax ? '0.05' : undefined}
    />
  );
}
