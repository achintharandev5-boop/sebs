'use client';

import { useEffect, useState, type RefObject } from 'react';
import { observeViewport } from './observeViewport';

export function useViewportVisibility(ref: RefObject<Element | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    return observeViewport(ref.current, entry => setVisible(entry.isIntersecting));
  }, [ref]);
  return visible;
}
