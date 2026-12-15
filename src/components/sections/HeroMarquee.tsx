'use client';

import type { ReactNode } from 'react';
import { useAutoplayPause } from '@/hooks/useAutoplayPause';

export function HeroMarquee({ children }: { children: ReactNode }) {
  const { paused, controls } = useAutoplayPause();

  return (
    <div
      className="enterprise-hero__marquee enterprise-hero__technologies"
      role="region"
      aria-label="Technologies used by SEBS Labs"
      tabIndex={0}
      data-paused={paused}
      {...controls}
    >
      {children}
    </div>
  );
}
