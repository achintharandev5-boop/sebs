import type { ReactNode } from 'react';

interface SectionHeadingProps {
  children: ReactNode;
  id?: string;
  level?: 1 | 2 | 3;
  className?: string;
  eyebrow?: string;
}

export function SectionHeading({
  children,
  id,
  level = 2,
  className = '',
  eyebrow,
}: SectionHeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3';

  return (
    <div className={`section-heading ${className}`}>
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <Tag id={id} className="section-heading__title">
        {children}
      </Tag>
    </div>
  );
}
