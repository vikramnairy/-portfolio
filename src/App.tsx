import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { NAV_ITEMS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useSmoothAnchors } from './hooks/useSmoothAnchors';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechMarquee } from './components/TechMarquee';
import { About } from './components/About';
import { HowIBuild } from './components/HowIBuild';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

// Only downloaded when a visitor opens the resume.
const ResumeModal = lazy(() => import('./components/ResumeModal'));

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  useSmoothAnchors();
  // The page becomes inert while the dialog is open, so remember the trigger to restore focus afterwards.
  const resumeTrigger = useRef<HTMLElement | null>(null);
  const openResume = useCallback(() => {
    resumeTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setResumeOpen(true);
  }, []);
  const closeResume = useCallback(() => setResumeOpen(false), []);
  const restoreFocus = useCallback(() => {
    const el = resumeTrigger.current;
    // A trigger inside the (now closed) mobile menu no longer exists; fall back to a nav control.
    (el?.isConnected ? el : document.querySelector<HTMLElement>('.nav__resume, .nav__toggle'))?.focus();
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        {/* Everything behind the resume dialog is made inert while it is open. */}
        <div className="page" inert={resumeOpen}>
          <a className="skip-link" href="#main">
            Skip to content
          </a>

          <Navbar activeSection={activeSection} onOpenResume={openResume} />

          <main id="main">
            <Hero onOpenResume={openResume} />
            <TechMarquee />
            <About />
            <HowIBuild />
            <Experience />
            <Skills />
            <Projects />
            <Education />
            <Contact />
          </main>

          <Footer />
        </div>

        <Suspense fallback={null}>
          <AnimatePresence onExitComplete={restoreFocus}>
            {resumeOpen && <ResumeModal key="resume" onClose={closeResume} />}
          </AnimatePresence>
        </Suspense>
      </MotionConfig>
    </LazyMotion>
  );
}
