import { useCallback, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { ParticleCanvas } from '../components/ParticleCanvas';
import { ProjectArt } from '../components/ProjectArt';
import { ProjectDetailView } from '../components/ProjectDetailView';
import { SceneLabel } from '../components/SceneLabel';
import { ScenePhoto } from '../components/ScenePhoto';
import { projects } from '../data/portfolio';

export function ProjectsScene() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback((direction: -1 | 1) => {
    setActiveIndex((current) => (current === null ? current : (current + direction + projects.length) % projects.length));
  }, []);

  const activeProject = activeIndex === null ? null : projects[activeIndex];

  return (
    <section id="projects" className="scene projects" data-scene="projects" data-nav="projects" aria-labelledby="projects-title">
      <div className="projects__bg" aria-hidden="true">
        <ScenePhoto src="./images/scenes/projects.webp" className="projects__photo" position="50% 42%" />
        <div className="projects__glow projects__glow--a" />
        <div className="projects__glow projects__glow--b" />
        <div className="projects__grid" />
        <div className="projects__trail projects__trail--a" />
        <div className="projects__trail projects__trail--b" />
        <div className="projects__particles">
          <ParticleCanvas variant="data" density={0.55} />
        </div>
      </div>

      <div className="container projects__content">
        <header className="projects__header">
          <div className="projects__intro">
            <div data-reveal="left">
              <SceneLabel number="07">The memory gallery</SceneLabel>
            </div>
            <h2 id="projects-title" className="projects__title" data-reveal="lines">
              Things I have built, <em>kept in the light.</em>
            </h2>
          </div>
          <div className="projects__intro-side">
            <p className="projects__lede" data-reveal="fade">
              Five real repositories — from a cybersecurity command-line toolkit to a first desktop app. Open any memory to read the full record, stack and links.
            </p>
            <p className="projects__hint" data-reveal="fade">
              <span aria-hidden="true">✦</span> 05 memories · select one to open it
            </p>
          </div>
        </header>

        <div className="projects__gallery">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className={`project-card project-card--${project.size} project-card--${project.slug}`}
              style={{ '--accent': project.accent, '--accent-soft': project.accentSoft } as CSSProperties}
              data-reveal="fade"
            >
              <div className="project-card__frame">
                <div className="project-card__visual">
                  {project.image ? (
                    <img src={project.image} alt={project.imageAlt ?? `${project.title} preview`} loading="lazy" decoding="async" />
                  ) : (
                    <ProjectArt kind={project.art} />
                  )}
                  <span className="project-card__sheen" aria-hidden="true" />
                  <span className="project-card__index" aria-hidden="true">
                    {project.index}
                  </span>
                  {project.status && <span className="project-card__status">{project.status}</span>}
                </div>

                <div className="project-card__body">
                  <p className="project-card__category">{project.category}</p>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.shortDescription}</p>
                  <ul className="project-card__stack" aria-label={`${project.title} stack`}>
                    {project.stack.slice(0, 4).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="project-card__foot">
                    <button
                      type="button"
                      className="project-card__open"
                      onClick={(event) => {
                        openerRef.current = event.currentTarget;
                        setActiveIndex(index);
                      }}
                      aria-haspopup="dialog"
                      aria-label={`Open ${project.title} project details`}
                    >
                      <span>Open memory</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                    {project.live && (
                      <a className="project-card__live" href={project.live} target="_blank" rel="noreferrer">
                        Live site <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}

          <aside className="project-card project-card--note gallery-note" data-reveal="fade" aria-label="About this gallery">
            <div className="gallery-note__inner">
              <span className="gallery-note__mark" aria-hidden="true">
                ✦
              </span>
              <p className="gallery-note__title">The work is the evidence.</p>
              <p className="gallery-note__text">
                Every card links to its public repository. Screenshots come from the repositories; the one artwork preview belongs to a project with no image.
              </p>
              <span className="gallery-note__count" aria-hidden="true">
                05 / MMXXVI
              </span>
            </div>
          </aside>
        </div>
      </div>

      {activeProject && activeIndex !== null && (
        <ProjectDetailView
          project={activeProject}
          position={activeIndex + 1}
          total={projects.length}
          onClose={close}
          onStep={step}
          returnFocusRef={openerRef}
        />
      )}
    </section>
  );
}
