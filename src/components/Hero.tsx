import { Fragment, useEffect, useRef, useState } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Download } from 'lucide-react';
import { EXPERIENCES, PERSONAL_INFO, PORTRAIT } from '../data/portfolioData';
import { CodeCard } from './CodeCard';
import { ResumeButton } from './ResumeButton';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Hero.css';

interface HeroProps {
  onOpenResume: () => void;
}

const ease = [0.16, 1, 0.3, 1] as const;
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

/**
 * Splits text into words that slide up from behind a mask.
 * Emphasised words are kept together on their own line so a name never breaks mid-way.
 */
function MaskedWords({ text, delay = 0, emphasise = [] }: { text: string; delay?: number; emphasise?: string[] }) {
  const words = text.split(' ');
  const split = words.findIndex((w) => emphasise.includes(w));
  const lines = split > 0 ? [words.slice(0, split), words.slice(split)] : [words];
  let index = 0;
  return (
    <>
      {lines.map((line, li) => (
        <span key={li} className={li === lines.length - 1 && split > 0 ? 'hero__title-line hero__title-line--name' : 'hero__title-line'}>
          {line.map((word, wi) => {
            const i = index++;
            return (
              <Fragment key={`${word}-${i}`}>
                <span className="mask-word">
                  <m.span
                    className={emphasise.includes(word) ? 'mask-word__inner is-em' : 'mask-word__inner'}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1, delay: delay + i * 0.07, ease }}
                  >
                    {word}
                  </m.span>
                </span>
                {wi < line.length - 1 && ' '}
              </Fragment>
            );
          })}
          {li < lines.length - 1 && ' '}
        </span>
      ))}
    </>
  );
}

/** True while the two-column desktop hero layout is active. */
function useIsDesktopHero() {
  const query = '(min-width: 1080px)';
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return matches;
}

export function Hero({ onOpenResume }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktopHero();
  const current = EXPERIENCES.find((e) => e.current);

  // Gentle parallax on the desktop layout only: in the stacked mobile layout a drifting
  // portrait would slide into the code card below it.
  const parallax = isDesktop && !reduceMotion;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, parallax ? 70 : 0]);
  const shapeY = useTransform(scrollYProgress, [0, 1], [0, parallax ? -50 : 0]);

  const srcSet = PORTRAIT.sources.map((s) => `${s.src} ${s.width}w`).join(', ');

  return (
    <section id="home" className="hero" ref={sectionRef} aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <m.p className="hero__label mono" {...fadeUp(0.05)}>
            {PERSONAL_INFO.heroLabel}
          </m.p>

          <h1 id="hero-title" className="hero__title">
            <MaskedWords text={PERSONAL_INFO.heroHeading} delay={0.15} emphasise={['Vikram', 'Nairy.']} />
          </h1>

          <m.p className="hero__headline" aria-label={PERSONAL_INFO.title} {...fadeUp(0.55)}>
            {PERSONAL_INFO.headlineParts.map((part, i) => (
              <Fragment key={part}>
                {i > 0 && (
                  <span className="hero__headline-sep" aria-hidden="true">
                    |
                  </span>
                )}
                <span className={`hero__headline-part${i === 1 ? ' is-area' : i > 1 ? ' is-skill' : ''}`}>{part}</span>
              </Fragment>
            ))}
          </m.p>

          <m.p className="hero__intro" {...fadeUp(0.65)}>
            {PERSONAL_INFO.heroIntro}
          </m.p>

          <m.div className="hero__actions" {...fadeUp(0.75)}>
            <a href="#projects" className="btn btn--primary">
              <span>Explore My Work</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <ResumeButton onOpen={onOpenResume} className="btn btn--outline">
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </ResumeButton>
            <a href="#contact" className="text-link hero__contact">
              Contact Me <ArrowDownRight size={15} aria-hidden="true" />
            </a>
          </m.div>

          <m.div className="hero__footer" {...fadeUp(0.85)}>
            <div className="hero__socials">
              <a className="icon-link" href={PERSONAL_INFO.contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in new tab)">
                <GithubIcon />
              </a>
              <a className="icon-link" href={PERSONAL_INFO.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in new tab)">
                <LinkedinIcon />
              </a>
            </div>
            <dl className="hero__meta">
              {current && (
                <div>
                  <dt className="mono">Currently</dt>
                  <dd>
                    {current.role}, Shramic Networks
                  </dd>
                </div>
              )}
              <div>
                <dt className="mono">Based in</dt>
                <dd>Koppal, Karnataka, India</dd>
              </div>
            </dl>
          </m.div>
        </div>

        <div className="hero__visual">
          <m.div className="portrait__shape" style={{ y: shapeY }} aria-hidden="true" />
          <span className="portrait__dot" aria-hidden="true" />

          <m.div className="portrait" style={{ y: portraitY }}>
            <span className="portrait__outline" aria-hidden="true" />
            <m.div
              className="portrait__frame"
              initial={reduceMotion ? false : { clipPath: 'inset(100% 0% 0% 0% round 240px 240px 20px 20px)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 240px 240px 20px 20px)' }}
              transition={{ duration: 1.4, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            >
              <m.picture
                className="portrait__picture"
                initial={reduceMotion ? false : { scale: 1.14 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, delay: 0.2, ease }}
              >
                <source type="image/webp" srcSet={srcSet} sizes="(min-width: 1080px) 440px, (min-width: 640px) 380px, min(74vw, 320px)" />
                <img
                  src={PORTRAIT.fallback}
                  width={PORTRAIT.width}
                  height={PORTRAIT.height}
                  alt={PORTRAIT.alt}
                  fetchPriority="high"
                  decoding="async"
                />
              </m.picture>
            </m.div>

            <svg className="portrait__badge" viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#badge-circle">FULL STACK ENGINEER · SOFTWARE ENGINEER · </textPath>
              </text>
            </svg>
          </m.div>

          <m.div
            className="hero__code"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease }}
          >
            <CodeCard />
          </m.div>
        </div>
      </div>

    </section>
  );
}
