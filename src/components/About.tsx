import { IMAGES, PERSONAL_INFO } from '../data/portfolioData';
import { ImageReveal } from './ui/ImageReveal';
import { Reveal } from './ui/Reveal';
import { ResponsiveImage } from './ui/ResponsiveImage';
import { SectionHeader } from './ui/SectionHeader';
import './About.css';

export function About() {
  const [lead, ...rest] = PERSONAL_INFO.about;
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          index="01"
          label="About"
          titleId="about-title"
          title={
            <>
              More Than <em>Just Code.</em>
            </>
          }
        />

        <div className="about">
          <div className="about__visual">
            <ImageReveal className="about__image" from="left">
              <ResponsiveImage image={IMAGES.code} sizes="(min-width: 960px) 40vw, 92vw" />
            </ImageReveal>
            <Reveal className="about__quote" delay={0.2}>
              <p className="serif">“{PERSONAL_INFO.summary}”</p>
            </Reveal>
          </div>

          <div className="about__text">
            <Reveal>
              <p className="about__lead">{lead}</p>
            </Reveal>
            {rest.map((p, i) => (
              <Reveal key={p} delay={0.05 * (i + 1)}>
                <p>{p}</p>
              </Reveal>
            ))}

            <Reveal className="interests" delay={0.15}>
              <h3 className="interests__title mono">Technical interests</h3>
              <ol className="interests__list">
                {PERSONAL_INFO.interests.map((item, i) => (
                  <li key={item} className="interests__item">
                    <span className="interests__num mono">{String(i + 1).padStart(2, '0')}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
