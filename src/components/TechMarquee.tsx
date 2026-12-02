import './TechMarquee.css';

const ITEMS = ['Python', 'SQL', 'PostgreSQL', 'Node.js', 'NestJS', 'TypeScript', 'REST APIs', 'MySQL', 'MongoDB', 'Prisma', 'Firebase', 'XGBoost', 'React.js', 'Flutter'];

/** Slow, continuous band of technologies. Pauses on hover and for reduced-motion users. */
export function TechMarquee() {
  return (
    <div className="marquee on-olive" role="region" aria-label="Technologies I work with">
      <ul className="sr-only">
        {ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="marquee__track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {ITEMS.map((item) => (
              <span className="marquee__item" key={`${copy}-${item}`}>
                {item}
                <span className="marquee__star">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
