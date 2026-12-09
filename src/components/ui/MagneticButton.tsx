'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface MagneticButtonProps {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
  strength?: number;
}

const springConfig = { stiffness: 320, damping: 24, mass: 0.4 };

export function MagneticButton({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  ariaLabel,
  onClick,
  strength = 0.22,
}: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isCoarsePointer = useMediaQuery('(pointer: coarse)');

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const disableMagnet = Boolean(prefersReducedMotion || isCoarsePointer);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (disableMagnet) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const variantClass =
    variant === 'primary' ? 'ds-btn--primary' : 'ds-btn--secondary';
  const sizeClass = `ds-btn--${size}`;

  return (
    <motion.div
      ref={containerRef}
      className="magnetic-btn-wrap"
      style={disableMagnet ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href={href}
        className={cn('ds-btn', 'magnetic-btn', variantClass, sizeClass, className)}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </Link>
    </motion.div>
  );
}
