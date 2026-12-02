import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { MORE_WORK, PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';
import { GithubIcon } from './SocialIcons';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import './Projects.css';

function statusClass(status: string) {
  return /development|ongoing/i.test(status) ? 'status status--progress' : 'status';
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveUrl) {
    return (
      <p className="project__note">
        <Lock size={14} aria-hidden="true" />
        {project.linkNote ?? 'No public links available.'}
      </p>
    );
  }
  return (
    <div className="project__links">
      {project.githubUrl && (
        <a className="text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          <GithubIcon size={15} />
          View source
          <ArrowUpRight size={14} aria-hidden="true" />
          <span className="sr-only">for {project.name} on GitHub (opens in new tab)</span>
        </a>
      )}
      {project.liveUrl && (
        <a className="text-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={14} aria-hidden="true" />
          Live demo
          <span className="sr-only">of {project.name} (opens in new tab)</span>
        </a>
      )}
    </div>
  );
}

function ProjectFeature({ project, index }: { project: Project; index: number }) {
  const headingId = `project-${project.id}`;
  return (
    <article className={`project${index % 2 === 1 ? ' project--flip' : ''}`} aria-labelledby={headingId}>
      <div className="project__visual">
        <ProjectVisual project={project} />
      </div>

      <Reveal className="project__text">
        <div className="project__meta">
          <span className="project__num serif">{String(index + 1).padStart(2, '0')}</span>
          <span className="project__kind mono">{project.kind}</span>
          {project.status && <span className={statusClass(project.status)}>{project.status}</span>}
        </div>

        <h3 className="project__name serif" id={headingId}>
          {project.name}
        </h3>
        <p className="project__subtitle">{project.subtitle}</p>
        <p className="project__overview">{project.overview}</p>

        <dl className="project__facts">
          <div>
            <dt className="mono">Problem solved</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt className="mono">Main functionality</dt>
            <dd>
              <ul className="project__list">
                {project.functionality.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="mono">My contribution</dt>
            <dd>{project.contribution}</dd>
          </div>
        </dl>

        <ul className="tag-list" aria-label="Technologies used">
          {project.technologies.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <ProjectLinks project={project} />
      </Reveal>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section section--beige" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          index="05"
          label="Projects"
          titleId="projects-title"
          title={
            <>
              Selected <em>work.</em>
            </>
          }
          lead="A Python machine learning system, backend-heavy professional products and personal full-stack projects. Links appear only where a public repository or deployment exists."
        />

        <div className="projects">
          {PROJECTS.map((p, i) => (
            <ProjectFeature key={p.id} project={p} index={i} />
          ))}
        </div>

        <Reveal className="more-work">
          <h3 className="more-work__title mono">Also on GitHub</h3>
          <ul>
            {MORE_WORK.map((w) => (
              <li key={w.href}>
                <a href={w.href} target="_blank" rel="noopener noreferrer" className="more-work__link">
                  <span className="serif more-work__name">{w.name}</span>
                  <span className="more-work__detail">{w.detail}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
