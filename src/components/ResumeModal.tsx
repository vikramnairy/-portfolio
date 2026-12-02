import { useEffect, useRef } from 'react';
import { m } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, PERSONAL_INFO, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';
import './ResumeModal.css';

interface ResumeModalProps {
  onClose: () => void;
}

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '');

/** Professional products already described under the Shramic Networks role, so not repeated as projects. */
const COVERED_IN_EXPERIENCE = new Set(['shramic-krushi', 'trackbhojan']);

/**
 * Resume generated from portfolio data. Rendered as a modal on screen and
 * as a clean black-on-white document when printed / saved as PDF.
 * The rest of the page is made `inert` by App while this is open; App also restores focus on close.
 */
export default function ResumeModal({ onClose }: ResumeModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.add('scroll-locked');
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onAfterPrint = () => document.documentElement.classList.remove('print-resume');
    window.addEventListener('keydown', onKey);
    window.addEventListener('afterprint', onAfterPrint);
    return () => {
      document.body.classList.remove('scroll-locked');
      document.documentElement.classList.remove('print-resume');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('afterprint', onAfterPrint);
    };
  }, [onClose]);

  const print = () => {
    document.documentElement.classList.add('print-resume');
    const previousTitle = document.title;
    document.title = 'Vikram_Nairy_Resume';
    window.print();
    document.title = previousTitle;
  };

  const { contact } = PERSONAL_INFO;

  return (
    <m.div
      className="resume-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <m.div
        className="resume-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="resume-toolbar">
          <p className="resume-toolbar__title mono">
            <span className="resume-toolbar__dot" aria-hidden="true">
              ●
            </span>{' '}
            Vikram_Nairy_Resume
          </p>
          <div className="resume-toolbar__actions">
            <button type="button" className="btn btn--primary btn--sm" onClick={print}>
              <Printer size={15} aria-hidden="true" />
              Save as PDF
            </button>
            <button ref={closeRef} type="button" className="icon-link" onClick={onClose} aria-label="Close resume">
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="resume-hint">In the print dialog, choose “Save as PDF” as the destination.</p>

        <div className="resume-scroll">
          <article className="resume-paper">
            <header className="rp-header">
              <h1 id="resume-title">{PERSONAL_INFO.name}</h1>
              <p className="rp-title">{PERSONAL_INFO.title}</p>
              <p className="rp-contact">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <span aria-hidden="true">·</span>
                <a href={contact.github}>{stripProtocol(contact.github)}</a>
                <span aria-hidden="true">·</span>
                <a href={contact.linkedin}>{stripProtocol(contact.linkedin)}</a>
                <span aria-hidden="true">·</span>
                <a href={contact.portfolio}>{stripProtocol(contact.portfolio)}</a>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.location}</span>
              </p>
            </header>

            <section className="rp-section">
              <h2>Summary</h2>
              <p>{PERSONAL_INFO.summary}</p>
            </section>

            <section className="rp-section">
              <h2>Technical Skills</h2>
              <dl className="rp-skills">
                {SKILL_GROUPS.map((g) => (
                  <div key={g.id}>
                    <dt>{g.title}</dt>
                    <dd>
                      {g.items.join(', ')}
                      {g.note && <span className="rp-note"> ({g.note.replace(/\.$/, '')})</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="rp-section">
              <h2>Experience</h2>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="rp-entry">
                  <div className="rp-entry__head">
                    <h3>
                      {exp.role}, {exp.company}
                    </h3>
                    <span>
                      {exp.period} · {exp.location}
                    </span>
                  </div>
                  {exp.product && (
                    <p className="rp-entry__sub">
                      {exp.product.name}: {exp.product.summary}
                    </p>
                  )}
                  <ul>
                    {exp.groups.flatMap((g) => g.items).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                    {exp.alsoBuilding && (
                      <li>
                        {exp.alsoBuilding.name} ({exp.alsoBuilding.status}): {exp.alsoBuilding.summary}{' '}
                        {exp.alsoBuilding.points.join(', ')}. Built with {exp.alsoBuilding.technologies.join(', ')}.
                      </li>
                    )}
                  </ul>
                  <p className="rp-tech">Technologies: {exp.technologies.join(', ')}</p>
                </div>
              ))}
            </section>

            <section className="rp-section">
              <h2>Projects</h2>
              {PROJECTS.filter((p) => !COVERED_IN_EXPERIENCE.has(p.id)).map((p) => (
                <div key={p.id} className="rp-entry">
                  <div className="rp-entry__head">
                    <h3>
                      {p.name} — {p.subtitle}
                      {p.status ? ` (${p.status})` : ''}
                    </h3>
                    {p.githubUrl && <a href={p.githubUrl}>{stripProtocol(p.githubUrl)}</a>}
                  </div>
                  <ul>
                    {p.functionality.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <p className="rp-tech">Technologies: {p.technologies.join(', ')}</p>
                </div>
              ))}
            </section>

            <section className="rp-section">
              <h2>Education</h2>
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="rp-entry rp-entry--compact">
                  <div className="rp-entry__head">
                    <h3>
                      {edu.degree}, {edu.institution}, {edu.location}
                    </h3>
                    <span>{edu.period}</span>
                  </div>
                  <p className="rp-entry__sub">CGPA {edu.cgpa}</p>
                </div>
              ))}
            </section>

            <section className="rp-section">
              <h2>Certifications</h2>
              <ul>
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    {c.title}, {c.issuer} ({c.date})
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </m.div>
    </m.div>
  );
}
