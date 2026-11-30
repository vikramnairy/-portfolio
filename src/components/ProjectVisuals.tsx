import { useEffect, useRef, useState } from 'react';
import { m, useInView, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Download, MessageSquare, Server, Table2 } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { ImageReveal } from './ui/ImageReveal';
import { ResponsiveImage } from './ui/ResponsiveImage';
import './ProjectVisuals.css';

const SIZES = '(min-width: 1024px) 50vw, 92vw';

/** Cycles an index while the element is visible (for small looping illustrations). */
function useCycle(length: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-15% 0px' });
  const reduceMotion = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView || reduceMotion) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion, length, ms]);
  return { ref, i };
}

/** TrackBhojan: four apps sharing one tenant-aware API. */
function TenantsVisual({ project }: { project: Project }) {
  const apps = ['Customer', 'Owner', 'Super Admin', 'Public Menu'];
  const { ref, i } = useCycle(apps.length, 1600);
  return (
    <div className="pv pv--tenants" ref={ref} role="img" aria-label="Illustration: customer, owner, super admin and public menu applications connected to one tenant-aware API">
      {project.image && (
        <ImageReveal className="pv__bg">
          <ResponsiveImage image={project.image} sizes={SIZES} />
        </ImageReveal>
      )}
      <div className="tenants">
        <svg className="tenants__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[
            [22, 22],
            [78, 22],
            [22, 78],
            [78, 78],
          ].map(([x, y], n) => (
            <line key={n} x1="50" y1="50" x2={x} y2={y} className={n === i ? 'is-active' : undefined} />
          ))}
        </svg>
        {apps.map((app, n) => (
          <span key={app} className={`tenants__app tenants__app--${n}${n === i ? ' is-active' : ''}`}>
            <span className="tenants__dot" />
            {app}
          </span>
        ))}
        <span className="tenants__core">
          <Server size={18} aria-hidden="true" />
          <span>
            Express 5 API
            <small className="mono">tenant scope · Prisma</small>
          </span>
        </span>
      </div>
    </div>
  );
}

/** SmartEduConnect: a stylised role-based dashboard. */
function DashboardVisual() {
  const roles = ['Admin', 'Faculty', 'Student', 'Parent'];
  const { ref, i } = useCycle(roles.length, 2200);
  const bars = [62, 80, 54, 90, 72, 66, 84];
  return (
    <div className="pv pv--dashboard" ref={ref} role="img" aria-label="Illustration of the SmartEduConnect dashboard with role tabs, attendance chart, chat and CSV export">
      <div className="dash">
        <aside className="dash__side">
          <span className="dash__brand serif">SmartEdu</span>
          {roles.map((r, n) => (
            <span key={r} className={`dash__role${n === i ? ' is-active' : ''}`}>
              {r}
            </span>
          ))}
        </aside>
        <div className="dash__main">
          <div className="dash__top">
            <span className="mono">Attendance<span className="pv__note-extra"> · this week</span></span>
            <span className="dash__export">
              <Download size={12} aria-hidden="true" /> CSV
            </span>
          </div>
          <div className="dash__chart">
            {bars.map((h, n) => (
              <m.span
                key={n}
                className="dash__bar"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: h / 100 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 + n * 0.06, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </div>
          <div className="dash__chat">
            <span className="dash__chat-head mono">
              <MessageSquare size={12} aria-hidden="true" /> Class chat<span className="dash__chat-tech"> · Socket.IO</span>
            </span>
            <m.span key={`a-${i}`} className="dash__bubble" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
              Assignment 3 is posted
            </m.span>
            <m.span key={`b-${i}`} className="dash__bubble dash__bubble--me" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              Submitted ✓
            </m.span>
          </div>
        </div>
      </div>
      <p className="pv__note mono">Illustration</p>
    </div>
  );
}

/** KCET Prediction Engine: data → model → prediction. No real figures are shown. */
function MLVisual() {
  const { ref, i } = useCycle(3, 1500);
  return (
    <div className="pv pv--ml" ref={ref} role="img" aria-label="Illustration of the machine learning workflow: tabular input data, an XGBoost model and a prediction">
      <div className="mlv">
        <div className={`mlv__card${i === 0 ? ' is-active' : ''}`}>
          <Table2 size={18} aria-hidden="true" />
          <span className="mlv__label mono">Input data</span>
          <span className="mlv__rows">
            {Array.from({ length: 5 }).map((_, n) => (
              <span key={n} style={{ width: `${55 + ((n * 17) % 40)}%` }} />
            ))}
          </span>
        </div>
        <span className="mlv__arrow" aria-hidden="true" />
        <div className={`mlv__card mlv__card--model${i === 1 ? ' is-active' : ''}`}>
          <BrainCircuit size={18} aria-hidden="true" />
          <span className="mlv__label mono">XGBoost</span>
          <svg className="mlv__trees" viewBox="0 0 120 50" aria-hidden="true">
            {[10, 50, 90].map((x) => (
              <g key={x}>
                <line x1={x + 10} y1="8" x2={x + 2} y2="26" />
                <line x1={x + 10} y1="8" x2={x + 18} y2="26" />
                <line x1={x + 2} y1="26" x2={x - 2} y2="42" />
                <line x1={x + 2} y1="26" x2={x + 6} y2="42" />
                <circle cx={x + 10} cy="8" r="3" />
                <circle cx={x + 2} cy="26" r="2.5" />
                <circle cx={x + 18} cy="26" r="2.5" />
                <circle cx={x - 2} cy="42" r="2" />
                <circle cx={x + 6} cy="42" r="2" />
              </g>
            ))}
          </svg>
        </div>
        <span className="mlv__arrow" aria-hidden="true" />
        <div className={`mlv__card mlv__card--out${i === 2 ? ' is-active' : ''}`}>
          <span className="mlv__label mono">Prediction</span>
          <span className="mlv__result serif">Result</span>
        </div>
      </div>
      <p className="pv__note mono">
        Illustration<span className="pv__note-extra"> · Python · Scikit-learn</span>
      </p>
    </div>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'tenants') return <TenantsVisual project={project} />;
  if (project.visual === 'dashboard') return <DashboardVisual />;
  if (project.visual === 'ml') return <MLVisual />;
  if (!project.image) return null;
  return (
    <ImageReveal className="pv pv--photo">
      <ResponsiveImage image={project.image} sizes={SIZES} />
    </ImageReveal>
  );
}
