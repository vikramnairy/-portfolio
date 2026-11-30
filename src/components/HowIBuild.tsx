import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  Database,
  FileSpreadsheet,
  Filter,
  LayoutTemplate,
  MonitorSmartphone,
  RefreshCw,
  Reply,
  Send,
  Server,
  Target,
  Trophy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { IMAGES } from '../data/portfolioData';
import { ImageReveal } from './ui/ImageReveal';
import { Reveal } from './ui/Reveal';
import { ResponsiveImage } from './ui/ResponsiveImage';
import { SectionHeader } from './ui/SectionHeader';
import './HowIBuild.css';

interface Step {
  title: string;
  tech: string;
  icon: LucideIcon;
  detail: string;
  phase: 'request' | 'response';
}

const LIFECYCLE: Step[] = [
  { title: 'User Interface', tech: 'Click · form · gesture', icon: MonitorSmartphone, phase: 'request', detail: 'A user submits a form or taps a button in the web or mobile app.' },
  { title: 'Frontend App', tech: 'React · Flutter', icon: LayoutTemplate, phase: 'request', detail: 'The client validates input and builds the request with the user’s token.' },
  { title: 'API Request', tech: 'REST · JSON · JWT', icon: Send, phase: 'request', detail: 'An authenticated HTTP request travels to a REST endpoint.' },
  { title: 'Backend Server', tech: 'Node.js · NestJS · Express', icon: Server, phase: 'request', detail: 'Middleware verifies the JWT, checks the role, then runs the business logic.' },
  { title: 'Database', tech: 'PostgreSQL · MongoDB · Firestore', icon: Database, phase: 'response', detail: 'The service reads or writes data through Prisma, Mongoose or the Firebase SDK.' },
  { title: 'API Response', tech: 'Status code · JSON body', icon: Reply, phase: 'response', detail: 'A JSON response, or a clear error with the right status code, returns to the client.' },
  { title: 'UI Update', tech: 'State · re-render', icon: RefreshCw, phase: 'response', detail: 'The app updates its state and the interface reflects the new data.' },
];

const STACK = [
  { layer: 'Client', items: 'React · Flutter · TypeScript' },
  { layer: 'API', items: 'REST · JWT · RBAC' },
  { layer: 'Services', items: 'Node.js · NestJS · Express' },
  { layer: 'Data', items: 'PostgreSQL · Prisma · MongoDB · Firebase' },
];

const ML_STEPS: { title: string; icon: LucideIcon }[] = [
  { title: 'Input Data', icon: FileSpreadsheet },
  { title: 'Data Processing', icon: Filter },
  { title: 'Machine Learning Model', icon: BrainCircuit },
  { title: 'Prediction', icon: Target },
  { title: 'Result', icon: Trophy },
];

const STEP_MS = 1400;

/** Request lifecycle with a highlighted step that advances while the diagram is on screen. */
function Lifecycle() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-20% 0px -20% 0px' });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused || reduceMotion) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % LIFECYCLE.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [inView, paused, reduceMotion]);

  const step = LIFECYCLE[active];

  return (
    <div className="lifecycle" ref={ref} onMouseLeave={() => setPaused(false)}>
      <ol className="lifecycle__track">
        {LIFECYCLE.map((s, i) => {
          const Icon = s.icon;
          const state = i === active ? 'active' : i < active ? 'done' : 'idle';
          return (
            <li key={s.title} className="lifecycle__step" data-state={state} data-phase={s.phase}>
              <button
                type="button"
                className="lifecycle__node"
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onMouseEnter={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onFocus={() => {
                  setActive(i);
                  setPaused(true);
                }}
              >
                <span className="lifecycle__icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="lifecycle__index mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="lifecycle__title">{s.title}</span>
                <span className="lifecycle__tech mono">{s.tech}</span>
              </button>
              {i < LIFECYCLE.length - 1 && (
                <span className="lifecycle__edge" aria-hidden="true">
                  <span className="lifecycle__packet" />
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {/* All captions share one grid cell, so the box is always as tall as the longest one
          and switching steps never shifts the layout below. */}
      <div className="lifecycle__caption">
        <span className={`lifecycle__phase mono is-${step.phase}`}>{step.phase === 'request' ? '→ request' : '← response'}</span>
        <div className="lifecycle__texts" aria-live="polite">
          {LIFECYCLE.map((s, i) => (
            <p key={s.title} className="lifecycle__text" data-visible={i === active} aria-hidden={i !== active}>
              <strong>{s.title}.</strong> {s.detail}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function MLPipeline() {
  return (
    <ol className="ml-flow">
      {ML_STEPS.map((s, i) => {
        const Icon = s.icon;
        return (
          <Reveal as="li" key={s.title} className="ml-flow__step" delay={0.08 * i}>
            <span className="ml-flow__icon">
              <Icon size={19} aria-hidden="true" />
            </span>
            <span className="ml-flow__title">{s.title}</span>
            {i < ML_STEPS.length - 1 && (
              <span className="ml-flow__edge" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            )}
          </Reveal>
        );
      })}
    </ol>
  );
}

export function HowIBuild() {
  return (
    <section id="how-i-build" className="section on-olive how" aria-labelledby="how-title">
      <div className="container">
        <div className="how__intro">
          <SectionHeader
            index="02"
            label="How I build"
            titleId="how-title"
            title={
              <>
                From a click to the database, <em>and back.</em>
              </>
            }
            lead="Every feature I ship crosses the full stack. Hover or tap a step to follow a request through the system."
          />
          <div className="how__stack">
            <ImageReveal className="how__image" from="right">
              <ResponsiveImage image={IMAGES.server} sizes="(min-width: 960px) 34vw, 92vw" />
            </ImageReveal>
            <Reveal className="stack-card" delay={0.25}>
              <p className="stack-card__title mono">The stack, layer by layer</p>
              <ul>
                {STACK.map((s, i) => (
                  <li key={s.layer} style={{ '--i': i } as React.CSSProperties}>
                    <span className="mono">{s.layer}</span>
                    {s.items}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <Lifecycle />
        </Reveal>

        <div className="how__ml">
          <Reveal className="how__ml-head">
            <h3 className="serif">
              And when the answer is a <em>prediction</em>
            </h3>
            <p>The workflow behind my KCET Prediction Engine, built with Python, XGBoost and Scikit-learn.</p>
          </Reveal>
          <MLPipeline />
        </div>
      </div>
    </section>
  );
}
