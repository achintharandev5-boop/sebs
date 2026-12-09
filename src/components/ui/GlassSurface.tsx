import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassSurfaceProps {
  children: ReactNode;
  as?: 'div' | 'nav' | 'section' | 'aside';
  shape?: 'pill' | 'panel' | 'card';
  elevated?: boolean;
  className?: string;
  id?: string;
  'aria-label'?: string;
}

const shapeClass = {
  pill: 'glass-surface--pill',
  panel: 'glass-surface--panel',
  card: 'glass-surface--card',
} as const;

export function GlassSurface({
  children,
  as: Tag = 'div',
  shape = 'panel',
  elevated = false,
  className,
  id,
  'aria-label': ariaLabel,
}: GlassSurfaceProps) {
  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      className={cn(
        'glass-surface',
        shapeClass[shape],
        elevated && 'glass-surface--elevated',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
