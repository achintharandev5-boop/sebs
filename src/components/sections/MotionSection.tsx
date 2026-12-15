'use client';

import { useRef, type ComponentPropsWithoutRef } from 'react';
import { useViewportVisibility } from '@/hooks/useViewportVisibility';

export function MotionSection(props: ComponentPropsWithoutRef<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const visible = useViewportVisibility(ref);

  return <section {...props} ref={ref} data-motion-visible={visible} />;
}
