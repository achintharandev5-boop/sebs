'use client';

import { useEffect, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function MotionProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      anchors: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
