'use client';

import { type PointerEvent, type ReactNode } from 'react';
import { Button } from './Button';

interface EnterpriseCtaProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
  target?: '_blank';
  rel?: string;
  measure?: 'build_with_us' | 'consultation_request';
}

function moveTowardPointer(event: PointerEvent<HTMLSpanElement>) {
  if (
    event.pointerType !== 'mouse' ||
    !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches
  ) return;

  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  const x = Math.max(-5, Math.min(5, (event.clientX - bounds.left - bounds.width / 2) * 0.12));
  const y = (event.clientY - bounds.top - bounds.height / 2) * 0.16;

  element.style.setProperty('--cta-x', `${x}px`);
  element.style.setProperty('--cta-y', `${y}px`);
}

function resetPointer(event: PointerEvent<HTMLSpanElement>) {
  event.currentTarget.style.removeProperty('--cta-x');
  event.currentTarget.style.removeProperty('--cta-y');
}

export function EnterpriseCta({
  href,
  children,
  variant = 'primary',
  className = '',
  onClick,
  target,
  rel,
  measure,
}: EnterpriseCtaProps) {
  return (
    <span
      className="enterprise-cta"
      onPointerMove={moveTowardPointer}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
    >
      <Button
        href={href}
        variant={variant}
        className={className}
        onClick={onClick}
        target={target}
        rel={rel}
        data-measure={measure}
      >
        {children}
      </Button>
    </span>
  );
}
