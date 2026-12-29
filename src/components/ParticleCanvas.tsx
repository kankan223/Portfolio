import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/useEnvironment';

export type ParticleVariant = 'motes' | 'stars' | 'embers' | 'petals' | 'data' | 'workshop';

interface ParticleCanvasProps {
  variant?: ParticleVariant;
  density?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  vx: number;
  vy: number;
  phase: number;
  spin: number;
  hue: number;
}

const PALETTES: Record<ParticleVariant, string[]> = {
  motes: ['255,255,255', '197,232,255', '255,236,204'],
  stars: ['255,255,255', '197,232,255', '255,224,190', '211,196,255'],
  embers: ['255,200,140', '255,160,120', '255,225,180'],
  petals: ['255,190,208', '255,154,174', '255,222,228'],
  data: ['100,223,255', '255,207,112', '244,247,252'],
  workshop: ['255,197,130', '123,224,207', '255,238,210'],
};

export function ParticleCanvas({
  variant = 'motes',
  density = 1,
  className = '',
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    let visible = true;
    let lastTime = performance.now();
    let elapsed = 0;

    const palette = PALETTES[variant];

    const makeParticle = (): Particle => {
      const z = 0.35 + Math.random() * 0.65;
      const speed = variant === 'stars' ? 0.006 : 0.018;
      let vx = 0;
      let vy = 0;
      if (variant === 'motes') {
        vx = (Math.random() * 0.24 + 0.05) * z;
        vy = -(Math.random() * 0.1 + 0.02) * z;
      } else if (variant === 'stars') {
        vx = (Math.random() - 0.5) * speed;
        vy = (Math.random() - 0.5) * speed;
      } else if (variant === 'embers') {
        vx = (Math.random() - 0.5) * 0.16;
        vy = -(Math.random() * 0.26 + 0.08) * z;
      } else if (variant === 'petals') {
        vx = (Math.random() * 0.4 + 0.18) * z;
        vy = (Math.random() * 0.32 + 0.14) * z;
      } else if (variant === 'data') {
        vx = (Math.random() * 0.34 + 0.12) * z;
        vy = (Math.random() - 0.5) * 0.05;
      } else {
        vx = (Math.random() - 0.5) * 0.14;
        vy = -(Math.random() * 0.14 + 0.03) * z;
      }
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: variant === 'stars' ? (Math.random() < 0.08 ? 2.2 : 0.45 + Math.random() * 0.95) * z : 0.7 + Math.random() * 2.2 * z,
        vx,
        vy,
        phase: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.9,
        hue: Math.floor(Math.random() * palette.length),
      };
    };

    const build = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const base = variant === 'stars' ? 1500 : variant === 'data' ? 1200 : 1500;
      const count = Math.round(
        Math.min(variant === 'stars' ? 260 : 110, Math.max(18, (width * height * density) / base)),
      );
      particles = Array.from({ length: count }, makeParticle);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      elapsed += dt;
      const motion = reduced ? 0 : 1;

      for (const p of particles) {
        if (motion) {
          p.x += p.vx * dt * 60;
          p.y += p.vy * dt * 60;
          p.phase += dt * (variant === 'stars' ? 1.1 : 1.7);
        }

        const pad = 24;
        if (p.x > width + pad) p.x = -pad;
        if (p.x < -pad) p.x = width + pad;
        if (p.y > height + pad) p.y = -pad;
        if (p.y < -pad) p.y = height + pad;

        const rgb = palette[p.hue];
        const twinkle = variant === 'stars' ? 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(p.phase)) : 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(p.phase));

        if (variant === 'petals') {
          ctx.save();
          ctx.translate(p.x, p.y);
          if (motion) ctx.rotate(p.phase * p.spin + p.x * 0.02);
          ctx.fillStyle = `rgba(${rgb}, ${0.55 + p.z * 0.3})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 2.4, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        if (variant === 'data') {
          ctx.save();
          ctx.fillStyle = `rgba(${rgb}, ${twinkle})`;
          ctx.globalAlpha = 0.25 + p.z * 0.55;
          if (p.z > 0.6) {
            ctx.fillRect(p.x, p.y, p.size * 6, 1);
            ctx.fillRect(p.x, p.y, 2.2, 2.2);
          } else {
            ctx.fillRect(p.x, p.y, p.size * 1.7, p.size * 1.7);
          }
          ctx.restore();
          continue;
        }

        const glow = p.size > 1.7 || variant === 'stars';
        if (glow) {
          ctx.beginPath();
          ctx.fillStyle = `rgba(${rgb}, ${twinkle * 0.16})`;
          ctx.arc(p.x, p.y, p.size * 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, twinkle + (variant === 'motes' ? 0.22 : 0.08))})`;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    build();

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        lastTime = performance.now();
      },
      { rootMargin: '120px 0px' },
    );
    observer.observe(parent);

    const resizeObserver = new ResizeObserver(() => {
      build();
      if (reduced) draw(0);
    });
    resizeObserver.observe(parent);

    const onVisibility = () => {
      lastTime = performance.now();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      draw(dt);
    };

    if (reduced) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [density, reduced, variant]);

  return <canvas ref={canvasRef} className={`particle-canvas ${className}`} aria-hidden="true" />;
}
