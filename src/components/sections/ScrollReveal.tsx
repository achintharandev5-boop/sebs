'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { entrance } from '@/config/motion';
import { observeViewport } from '@/hooks/observeViewport';

export function ScrollReveal({
  children,
  className,
  delay = 0,
  distance = entrance.hidden.y,
  duration = entrance.duration,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const stop = observeViewport(node, entry => {
      if (entry.isIntersecting) {
        if (node.dataset.reveal === 'pending') node.dataset.reveal = 'active';
        stop();
      } else if (entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? innerHeight)) {
        node.dataset.reveal = 'pending';
      }
    });
    return stop;
  }, []);

  return (
    <div ref={ref} className={className ? `scroll-reveal ${className}` : 'scroll-reveal'}
      style={{
        '--reveal-distance': `${Math.min(distance, 24)}px`,
        '--reveal-duration': `${duration}s`,
        '--reveal-delay': `${delay}s`,
      } as CSSProperties}>
      {children}
    </div>
  );
}
