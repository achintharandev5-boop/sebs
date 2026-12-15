import type { ReactNode } from 'react';

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: 'section' | 'div' | 'main';
  bg?: 'black' | 'surface' | 'blue' | 'transparent';
  labelledBy?: string;
  label?: string;
  tabIndex?: number;
}

const bgMap = {
  black: 'section-container section-container--black',
  surface: 'section-container section-container--surface',
  blue: 'section-container section-container--blue',
  transparent: 'section-container',
};

export function SectionContainer({
  children,
  className = '',
  id,
  as: Tag = 'section',
  bg = 'transparent',
  labelledBy,
  label,
  tabIndex,
}: SectionContainerProps) {
  return (
    <Tag id={id} aria-labelledby={labelledBy} aria-label={label} tabIndex={tabIndex} className={`${bgMap[bg]} ${className}`}>
      <div className="section-container__inner">
        {children}
      </div>
    </Tag>
  );
}
