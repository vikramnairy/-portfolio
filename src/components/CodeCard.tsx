import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import './CodeCard.css';

type Token = { t: string; c?: 'kw' | 'var' | 'key' | 'str' | 'punc' };

/** The developer object, tokenised for syntax colouring. */
const LINES: Token[][] = [
  [{ t: 'const ', c: 'kw' }, { t: 'developer', c: 'var' }, { t: ' = {', c: 'punc' }],
  [{ t: '  name', c: 'key' }, { t: ': ', c: 'punc' }, { t: '"Vikram Nairy"', c: 'str' }, { t: ',', c: 'punc' }],
  [{ t: '  role', c: 'key' }, { t: ': ', c: 'punc' }, { t: '"Full Stack Engineer"', c: 'str' }, { t: ',', c: 'punc' }],
  [{ t: '  interests', c: 'key' }, { t: ': [', c: 'punc' }],
  [{ t: '    "Frontend Development"', c: 'str' }, { t: ',', c: 'punc' }],
  [{ t: '    "Backend Development"', c: 'str' }, { t: ',', c: 'punc' }],
  [{ t: '    "AI & Machine Learning"', c: 'str' }],
  [{ t: '  ]', c: 'punc' }],
  [{ t: '};', c: 'punc' }],
];

const SOURCE = LINES.map((l) => l.map((t) => t.t).join('')).join('\n');
const TOTAL = SOURCE.length;

/** Character offset at which each token starts (newlines count as one character). */
const OFFSETS: number[][] = (() => {
  let pos = 0;
  return LINES.map((line) => {
    const starts = line.map((tok) => {
      const start = pos;
      pos += tok.t.length;
      return start;
    });
    pos += 1;
    return starts;
  });
})();

/** Small code card that types itself out once, then rests with a blinking caret. */
export function CodeCard() {
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const done = reduceMotion || typed >= TOTAL;

  useEffect(() => {
    if (done) return;
    // Start after the hero entrance, then type ~3 characters per frame tick.
    const delay = typed === 0 ? 1500 : 22;
    const t = window.setTimeout(() => setTyped((n) => Math.min(TOTAL, n + 3)), delay);
    return () => window.clearTimeout(t);
  }, [typed, done]);

  const shown = done ? TOTAL : typed;
  return (
    <figure className="code-card">
      <div className="code-card__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <p className="mono">developer.ts</p>
      </div>
      <pre className="sr-only">{SOURCE}</pre>
      <pre className="code-card__pre" aria-hidden="true">
        {LINES.map((line, li) => {
          if (li > 0 && OFFSETS[li][0] >= shown) return null;
          const parts = line.map((tok, ti) => {
            const start = OFFSETS[li][ti];
            if (start >= shown) return null;
            return (
              <span key={ti} className={tok.c ? `tok-${tok.c}` : undefined}>
                {tok.t.slice(0, shown - start)}
              </span>
            );
          });
          return (
            <span key={li} className="code-card__line">
              {parts}
              {'\n'}
            </span>
          );
        })}
        <span className="code-card__caret" />
      </pre>
    </figure>
  );
}
