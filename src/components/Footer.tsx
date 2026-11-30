import { ArrowUp, Mail } from 'lucide-react';
import { IMAGES, PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer on-olive">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__name serif">
              Vikram <em>Nairy.</em>
            </p>
            <p className="footer__title mono">{PERSONAL_INFO.title}</p>
          </div>
          <ul className="footer__social" aria-label="Social links">
            <li>
              <a className="icon-link" href={PERSONAL_INFO.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in new tab)">
                <GithubIcon />
              </a>
            </li>
            <li>
              <a className="icon-link" href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in new tab)">
                <LinkedinIcon />
              </a>
            </li>
            <li>
              <a className="icon-link" href={`mailto:${PERSONAL_INFO.contact.email}`} aria-label={`Email ${PERSONAL_INFO.contact.email}`}>
                <Mail size={18} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <details className="footer__credits">
          <summary className="mono">Image credits</summary>
          <ul>
            {Object.values(IMAGES).map((img) => (
              <li key={img.base}>
                <a href={img.credit.source} target="_blank" rel="noopener noreferrer">
                  {img.alt}
                </a>{' '}
                — {img.credit.author}, {img.credit.license}, via Wikimedia Commons
              </li>
            ))}
          </ul>
        </details>

        <div className="footer__bottom">
          <p>
            © {year} {PERSONAL_INFO.name}. Designed and built with React, TypeScript and Vite.
          </p>
          <a href="#home" className="footer__back">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
