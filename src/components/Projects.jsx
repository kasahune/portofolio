import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { projects } from '../content/research.js';
import CascadeFigure from '../figures/CascadeFigure.jsx';
import { Link, Section, Text } from './ui.jsx';

function ProjectFigure({ figure }) {
  if (!figure) return null;
  if (figure === 'cascade') return <CascadeFigure />;
  return (
    <figure className="figure">
      <img src={figure.src} alt={figure.alt} loading="lazy" decoding="async" />
      {figure.caption && <figcaption>{figure.caption}</figcaption>}
    </figure>
  );
}

function Project({ project }) {
  const anchor = `project-${project.id}`;
  const [open, setOpen] = useState(
    () => Boolean(project.open) || window.location.hash === `#${anchor}`,
  );
  const still = useReducedMotion();

  // Following a direct link to the project opens it.
  useEffect(() => {
    const onHash = () => window.location.hash === `#${anchor}` && setOpen(true);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [anchor]);

  return (
    <article className="project" id={anchor}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${anchor}-detail`}
          onClick={() => setOpen(!open)}
        >
          <span><Text>{project.title}</Text></span>
          <svg className="toggle" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 10H17" />
            <path className="toggle-v" d="M10 3V17" />
          </svg>
        </button>
      </h3>
      <p className="project-summary"><Text>{project.summary}</Text></p>
      <div id={`${anchor}-detail`}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className="project-detail"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: still ? 0 : 0.35, ease: 'easeInOut' }}
            >
              <ProjectFigure figure={project.figure} />
              <dl>
                <dt>Motivation</dt>
                <dd><Text>{project.motivation}</Text></dd>
                <dt>Approach</dt>
                <dd><Text>{project.method}</Text></dd>
                <dt>{project.findingsLabel}</dt>
                <dd><Text>{project.findings}</Text></dd>
                {project.publications.length > 0 && (
                  <>
                    <dt>Publications</dt>
                    {project.publications.map((item) => (
                      <dd key={item.url}><Link href={item.url}>{item.label}</Link></dd>
                    ))}
                  </>
                )}
              </dl>
              <p className="project-foot">
                <a href={`#${anchor}`}>Link to this project</a>
                {project.draft && <span className="placeholder">Draft text</span>}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      {projects.map((project) => <Project key={project.id} project={project} />)}
    </Section>
  );
}
