import { useEffect, useRef, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { lockScroll } from '../lib/scroll';
import { ProjectArt } from './ProjectArt';

interface ProjectDetailViewProps {
  project: Project;
  position: number;
  total: number;
  onClose: () => void;
  onStep: (direction: -1 | 1) => void;
  /** Button that opened the dialog; focus always returns to it on close. */
  returnFocusRef?: RefObject<HTMLButtonElement | null>;
}

export function ProjectDetailView({ project, position, total, onClose, onStep, returnFocusRef }: ProjectDetailViewProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockScroll(true);
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowRight') {
        onStep(1);
        return;
      }
      if (event.key === 'ArrowLeft') {
        onStep(-1);
        return;
      }
      if (event.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = Array.from(
          panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
      const opener = returnFocusRef?.current;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
      else previous?.focus({ preventScroll: true });
    };
  }, [onClose, onStep, returnFocusRef]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project.slug]);

  // Rendered at body level so the dialog and its backdrop sit above the fixed site nav.
  return createPortal(
    <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <div className="project-modal__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="project-modal__panel" ref={panelRef} style={{ '--accent': project.accent } as React.CSSProperties}>
        <header className="project-modal__top">
          <span className="project-modal__kicker">
            Memory {project.index} / {String(total).padStart(2, '0')} · {project.category}
          </span>
          <button ref={closeRef} type="button" className="icon-button" onClick={onClose} aria-label="Close project details">
            <X size={19} />
          </button>
        </header>

        <div className="project-modal__scroll" ref={scrollRef}>
          <div className="project-modal__preview">
            {project.image ? (
              <img src={project.image} alt={project.imageAlt ?? `${project.title} preview`} />
            ) : (
              <ProjectArt kind={project.art} />
            )}
            <p className="project-modal__caption">
              {project.imageNote ?? 'Original artwork made for this project entry — not a screenshot.'}
            </p>
          </div>

          <div className="project-modal__info">
            <div className="project-modal__heading">
              <h2 id="project-modal-title" className="project-modal__title">
                {project.title}
              </h2>
              {project.status && <span className="project-modal__status">{project.status}</span>}
            </div>
            <p className="project-modal__desc">{project.description}</p>

            <h3 className="project-modal__label">What it does</h3>
            <ul className="project-modal__features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <h3 className="project-modal__label">Stack</h3>
            <ul className="project-modal__stack">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="project-modal__links">
              <a className="button button--primary button--small" href={project.repo} target="_blank" rel="noreferrer">
                View repository on GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              {project.live && (
                <a className="button button--outline button--small" href={project.live} target="_blank" rel="noreferrer">
                  Open live site <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <footer className="project-modal__foot">
          <button type="button" className="project-modal__step" onClick={() => onStep(-1)} aria-label="Previous project">
            <ArrowLeft size={16} aria-hidden="true" /> Previous
          </button>
          <span className="project-modal__count">
            {String(position).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <button type="button" className="project-modal__step" onClick={() => onStep(1)} aria-label="Next project">
            Next <ArrowRight size={16} aria-hidden="true" />
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
