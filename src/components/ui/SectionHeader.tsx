import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  titleId: string;
  className?: string;
}

export function SectionHeader({ index, label, title, lead, titleId, className }: SectionHeaderProps) {
  return (
    <Reveal className={`section-header${className ? ` ${className}` : ''}`}>
      <p className="eyebrow">
        <span>
          {index} / {label}
        </span>
      </p>
      <h2 className="section-title" id={titleId}>
        {title}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
    </Reveal>
  );
}
