'use client';

import type { ReactNode } from 'react';
import { useAutoplayPause } from '@/hooks/useAutoplayPause';

export function EcosystemMarquee({ children }: { children: ReactNode }) {
  const { paused, reducedMotion, controls } = useAutoplayPause();

  return (
    <div
      className="technology-ecosystem__marquee"
      role="region"
      aria-label="Technology ecosystem logos"
      tabIndex={reducedMotion ? undefined : 0}
      data-paused={paused}
      {...controls}
    >
      {children}
    </div>
  );
}
