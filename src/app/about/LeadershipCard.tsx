'use client';

import type { PointerEvent, ReactNode } from 'react';
import { Card } from '@/components/ui/Card';

export function LeadershipCard({ id, children }: { id: string; children: ReactNode }) {
  function tilt(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' ||
      !matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--pitch', (0.5 - (event.clientY - box.top) / box.height) * 6 + 'deg');
    card.style.setProperty('--yaw', ((event.clientX - box.left) / box.width - 0.5) * 6 + 'deg');
  }

  return (
    <Card id={id} className="about-page__profile" onPointerMove={tilt}>
      {children}
    </Card>
  );
}
