'use client';

import { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery('(max-width: 1024px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  useEffect(() => {
    if (isMobile || prefersReducedMotion) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x - 14}px, ${y - 14}px, 0)`;
        cursor.style.opacity = '1';
        frame = 0;
      });
    };
    const hover = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      cursor.classList.toggle(
        'custom-cursor--hover',
        Boolean(target.closest('a, button, summary, [role="button"]')),
      );
    };
    const leave = () => {
      cursor.style.opacity = '0';
    };

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', hover, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);

    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', hover);
      document.documentElement.removeEventListener('pointerleave', leave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isMobile, prefersReducedMotion]);

  if (isMobile || prefersReducedMotion) return null;

  return (
    <div className="custom-cursor" ref={cursorRef} aria-hidden="true">
      <i className="custom-cursor__eye" />
      <i className="custom-cursor__eye" />
    </div>
  );
}
