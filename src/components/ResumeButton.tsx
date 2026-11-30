import type { ReactNode } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ResumeButtonProps {
  onOpen: () => void;
  className?: string;
  children: ReactNode;
}

/**
 * Downloads the PDF when PERSONAL_INFO.resumeUrl is set,
 * otherwise opens the built-in resume view (which can be saved as PDF).
 */
export function ResumeButton({ onOpen, className, children }: ResumeButtonProps) {
  if (PERSONAL_INFO.resumeUrl) {
    return (
      <a className={className} href={PERSONAL_INFO.resumeUrl} download>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={onOpen} aria-haspopup="dialog">
      {children}
    </button>
  );
}
