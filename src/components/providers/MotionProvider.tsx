'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { CustomCursor } from '@/components/ui/CustomCursor';

const animatedBorders = '.services-v4__card, .service-page__points';

function trackPointer(node: HTMLElement) {
  let frame = 0;
  function reset() {
    cancelAnimationFrame(frame);
    node.style.removeProperty('--light-x');
    node.style.removeProperty('--light-y');
  }
  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = node.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      node.style.setProperty('--light-x', x + 'px');
      node.style.setProperty('--light-y', y + 'px');
    });
  }
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerleave', reset);
  return () => {
    reset();
    node.removeEventListener('pointermove', move);
    node.removeEventListener('pointerleave', reset);
  };
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const fine = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const touch = useMediaQuery('(any-pointer: coarse)');
  const desktop = fine && !touch;
  useEffect(() => {
    if (!desktop) return;
    const cleanups = Array.from(document.querySelectorAll<HTMLElement>(animatedBorders), trackPointer);
    return () => cleanups.forEach(stop => stop());
  }, [desktop, path]);

  useEffect(() => {
    const root = document.documentElement;
    function sync() {
      root.toggleAttribute('data-motion-paused', document.hidden);
    }
    function scroll() {
      root.toggleAttribute('data-scrolled', window.scrollY > 12);
    }
    sync();
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.removeEventListener('scroll', scroll);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('motion-enter');
        observer.unobserve(entry.target);
      }
    });
    const textReveals = '.section-heading__title, .testimonials__header h2, .site-footer__wordmark, .about-page__portrait';
    document.querySelectorAll(textReveals).forEach(node => observer.observe(node));
    const staggerContainers = [
      '.service-page__grid',
      '.service-page__points ul',
      '.service-page__points ol',
      '.service-page__benefits ul',
      '.site-footer__nav',
      '.site-footer__socials',
      '.testimonials__track',
    ].join(', ');
    document.querySelectorAll(staggerContainers).forEach(container => {
      Array.from(container.children).forEach((item, index) => {
        if (!(item instanceof HTMLElement)) return;
        item.classList.add('stagger-item');
        item.style.setProperty('--interval', Math.min(index, 5) * 90 + 'ms');
        observer.observe(item);
      });
    });
    return () => observer.disconnect();
  }, [path]);

  return (
    <>
      {children}
      {desktop && <CustomCursor key={path} />}
    </>
  );
}
