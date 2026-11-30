import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { ResumeButton } from './ResumeButton';
import './Navbar.css';

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add('scroll-locked');
    const toggle = toggleRef.current;
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.classList.remove('scroll-locked');
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      toggle?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav" data-scrolled={scrolled || menuOpen}>
      <div className="container nav__inner">
        <a href="#home" className="nav__brand" onClick={closeMenu}>
          <span className="nav__logo" aria-hidden="true">
            VN
          </span>
          <span className="nav__brand-text">
            Vikram Nairy<span className="nav__brand-dot">.</span>
          </span>
        </a>

        <nav aria-label="Primary" className="nav__primary">
          <ul className="nav__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav__link"
                  aria-current={activeSection === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <ResumeButton onOpen={onOpenResume} className="btn btn--primary btn--sm nav__resume">
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </ResumeButton>
          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <m.div className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />

      <AnimatePresence>
        {menuOpen && (
          <m.div
            ref={panelRef}
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav aria-label="Mobile" className="container">
              <ul className="mobile-menu__links">
                {NAV_ITEMS.map((item, i) => (
                  <m.li
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={`#${item.id}`}
                      className="mobile-menu__link"
                      aria-current={activeSection === item.id ? 'location' : undefined}
                      onClick={closeMenu}
                    >
                      <span className="mono mobile-menu__index">{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                    </a>
                  </m.li>
                ))}
              </ul>
              <div className="mobile-menu__footer">
                <ResumeButton
                  onOpen={() => {
                    closeMenu();
                    onOpenResume();
                  }}
                  className="btn btn--primary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </ResumeButton>
                <a className="icon-link" href={PERSONAL_INFO.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in new tab)">
                  <GithubIcon />
                </a>
                <a className="icon-link" href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in new tab)">
                  <LinkedinIcon />
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
