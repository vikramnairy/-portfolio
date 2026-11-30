import { m } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import './Skills.css';

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          index="04"
          label="Skills"
          titleId="skills-title"
          title={
            <>
              The tools of <em>the trade.</em>
            </>
          }
          lead="Grouped by where they sit in the stack. No ratings or percentages, just what I work with."
        />

        <div className="skills">
          {SKILL_GROUPS.map((group, gi) => (
            <Reveal key={group.id} className="skill-row" delay={0.03 * gi}>
              <div className="skill-row__head">
                <span className="skill-row__index mono">{String(gi + 1).padStart(2, '0')}</span>
                <h3 className="skill-row__title serif">{group.title}</h3>
              </div>
              <div className="skill-row__body">
                <ul className="skill-row__items">
                  {group.items.map((item, i) => (
                    <m.li
                      key={item}
                      className="skill-item"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {item}
                    </m.li>
                  ))}
                </ul>
                {group.note && <p className="skill-row__note">{group.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
