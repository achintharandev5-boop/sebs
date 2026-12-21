'use client';

import { useEffect } from 'react';

export function EditorialReveal({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    const paragraph = section?.querySelector<HTMLElement>('.enterprise-about__statement');
    if (!paragraph || !('IntersectionObserver' in window) || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    // Native scroll timelines avoid loading GSAP on supporting mobile browsers.
    const native = matchMedia('(max-width: 767px)');
    let disposed = false;
    let revert: (() => void) | undefined;

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if ((native.matches || navigator.hardwareConcurrency <= 4 || document.documentElement.hasAttribute('data-motion-lite')) && CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: cover 20%')) {
        const words = paragraph.querySelectorAll<HTMLElement>('.enterprise-about__word');
        words.forEach((word, index) => word.style.setProperty('--progress', (index * 48 / words.length) + '%'));
        section?.classList.add('native-editorial');
        revert = () => {
          section?.classList.remove('native-editorial');
          words.forEach(word => word.style.removeProperty('--progress'));
        };
        return;
      }
      void import('./editorial-motion').then(({ revealEditorialText }) => {
        if (!disposed) revert = revealEditorialText(paragraph, section?.querySelector('.enterprise-about__link') ?? null);
      }).catch(() => {
        // The server-rendered statement remains readable if animation code fails to load.
      });
    }, { rootMargin: '0px' });
    observer.observe(paragraph);
    return () => {
      disposed = true;
      observer.disconnect();
      revert?.();
    };
  }, [sectionId]);

  return null;
}
