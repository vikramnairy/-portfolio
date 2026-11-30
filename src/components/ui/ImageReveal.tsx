import { m, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  /** Direction the curtain opens towards. */
  from?: 'bottom' | 'left' | 'right';
  delay?: number;
}

const HIDDEN = {
  bottom: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
};

/**
 * Opens a clip-path curtain over an image the first time it scrolls into view,
 * while the image settles from a slight zoom. Reduced-motion users see it immediately.
 */
export function ImageReveal({ children, className, from = 'bottom', delay = 0 }: ImageRevealProps) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return (
      <div className={`media${className ? ` ${className}` : ''}`}>
        <div className="media__inner">{children}</div>
      </div>
    );
  }
  return (
    <m.div
      className={`media${className ? ` ${className}` : ''}`}
      initial={{ clipPath: HIDDEN[from] }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, delay, ease: [0.76, 0, 0.24, 1] }}
    >
      <m.div
        className="media__inner"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        transition={{ duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </m.div>
    </m.div>
  );
}
