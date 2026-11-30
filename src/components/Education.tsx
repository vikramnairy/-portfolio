import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';
import './Education.css';

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHeader
          index="06"
          label="Education"
          titleId="education-title"
          title={
            <>
              Education & <em>certifications.</em>
            </>
          }
        />

        <div className="edu-layout">
          <ol className="edu-list">
            {EDUCATION.map((edu, i) => (
              <Reveal as="li" key={edu.id} className="edu" delay={0.06 * i}>
                <p className="edu__period mono">{edu.period}</p>
                <div className="edu__body">
                  <h3 className="edu__degree serif">
                    {edu.degree} <span>({edu.shortDegree})</span>
                  </h3>
                  <p className="edu__school">
                    {edu.institution}, {edu.location}
                  </p>
                  <p className="edu__cgpa">
                    <span className="mono">CGPA</span> {edu.cgpa}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="certs">
            <h3 className="certs__title mono" id="certifications">
              Certifications
            </h3>
            <ul>
              {CERTIFICATIONS.map((c, i) => (
                <Reveal as="li" key={c.id} className="cert" delay={0.06 * i}>
                  <p className="cert__meta mono">
                    {c.issuer} · {c.date}
                  </p>
                  <h4 className="cert__name serif">{c.title}</h4>
                  <p className="cert__desc">{c.description}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
