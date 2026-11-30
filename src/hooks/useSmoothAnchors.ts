import { useEffect } from 'react';

/**
 * Smooth in-page navigation that still lands on target when the layout shifts mid-scroll
 * (web fonts swapping in, lazy images decoding). After the scroll ends, the target is
 * re-checked and nudged into place if it moved. Falls back to plain anchors without JS.
 */
export function useSmoothAnchors() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const offsetOf = (el: HTMLElement) => parseFloat(getComputedStyle(el).scrollMarginTop) || 0;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = decodeURIComponent(link.getAttribute('href')!.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      const behavior: ScrollBehavior = reduceMotion.matches ? 'auto' : 'smooth';
      const scrollToTarget = (b: ScrollBehavior) => {
        const top = target.getBoundingClientRect().top + window.scrollY - offsetOf(target);
        window.scrollTo({ top: Math.max(0, top), behavior: b });
      };

      scrollToTarget(behavior);
      history.pushState(null, '', `#${id}`);

      // Correct for layout shifts once the scroll settles (up to two passes).
      let passes = 0;
      let timer = 0;
      const settle = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          const drift = target.getBoundingClientRect().top - offsetOf(target);
          const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1;
          if (Math.abs(drift) > 2 && !atBottom && passes < 2) {
            passes++;
            scrollToTarget(behavior);
          } else {
            window.removeEventListener('scroll', settle);
            // Move keyboard focus to the section for screen-reader and keyboard users.
            if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
          }
        }, 160);
      };
      window.addEventListener('scroll', settle, { passive: true });
      settle();
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
