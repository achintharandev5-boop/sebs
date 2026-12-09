import type { ReactNode } from 'react';

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: 'section' | 'div';
  bg?: 'black' | 'surface' | 'blue' | 'transparent';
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
}: SectionContainerProps) {
  return (
    <Tag id={id} className={`${bgMap[bg]} ${className}`}>
      <div className="section-container__inner">
        {children}
      </div>
    </Tag>
  );
}
