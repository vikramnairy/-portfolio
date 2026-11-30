import { m } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import './Experience.css';

export function Experience() {
  return (
    <section id="experience" className="section section--beige" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader
          index="03"
          label="Experience"
          titleId="experience-title"
          title={
            <>
              Where I've been <em>building.</em>
            </>
          }
        />

        <ol className="timeline">
          {/* Rail that draws itself as the timeline enters the viewport */}
          <m.span
            className="timeline__rail"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
          {EXPERIENCES.map((exp, i) => (
            <Reveal as="li" key={exp.id} className="job" delay={0.05 * i}>
              <span className="job__marker" data-current={exp.current ?? false} aria-hidden="true" />

              <div className="job__aside">
                <p className="job__period mono">{exp.period}</p>
                <p className="job__location">{exp.location}</p>
                {exp.current && <span className="status">Current role</span>}
              </div>

              <article className="job__body">
                <header>
                  <h3 className="job__role serif">{exp.role}</h3>
                  <p className="job__company">{exp.company}</p>
                </header>

                {exp.product && (
                  <p className="job__product">
                    <span className="mono">Main product</span>
                    <strong>{exp.product.name}</strong> — {exp.product.summary}
                  </p>
                )}

                <div className="job__groups">
                  {exp.groups.map((g) => (
                    <div key={g.title} className="job__group">
                      <h4 className="job__group-title mono">{g.title}</h4>
                      <ul>
                        {g.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {exp.alsoBuilding && (
                  <div className="job__also">
                    <div className="job__also-head">
                      <h4 className="serif">{exp.alsoBuilding.name}</h4>
                      <span className="status status--progress">{exp.alsoBuilding.status}</span>
                    </div>
                    <p>{exp.alsoBuilding.summary}</p>
                    <p className="job__also-apps">{exp.alsoBuilding.points.join(' · ')}</p>
                    <ul className="tag-list" aria-label={`${exp.alsoBuilding.name} technologies`}>
                      {exp.alsoBuilding.technologies.map((t) => (
                        <li key={t} className="tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <ul className="tag-list" aria-label="Technologies">
                  {exp.technologies.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
