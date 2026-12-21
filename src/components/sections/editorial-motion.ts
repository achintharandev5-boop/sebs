import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function revealEditorialText(paragraph: HTMLElement, link: HTMLElement | null) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const palette = getComputedStyle(paragraph);
    const words = paragraph.querySelectorAll('.enterprise-about__word');
    // Group words by their actual wrapped line, at the current viewport width.
    const lineStarts = new Map<number, number>();
    const lineDelay = (_: number, word: HTMLElement) => {
      if (!lineStarts.has(word.offsetTop)) lineStarts.set(word.offsetTop, lineStarts.size);
      return (lineStarts.get(word.offsetTop) ?? 0) * 0.19;
    };
    const stagger = 0.07;
    const duration = 0.24;
    const reveal = gsap.timeline({
      scrollTrigger: { trigger: paragraph, start: 'clamp(top 88%)', end: 'bottom 44%', scrub: true },
    });
    if (matchMedia('(min-width: 768px)').matches) {
      reveal.from(words, {
        transformPerspective: 1400, rotationX: -13, z: -48, y: 12, transformOrigin: '50% 100%',
        stagger: lineDelay, duration: 0.55, ease: 'power3.out',
      }, 0);
    }
    reveal.fromTo(words, { color: palette.getPropertyValue('--enterprise-subtle').trim() }, {
      color: (_: number, word: HTMLElement) => word.querySelector('.enterprise-about__icon') ? '#c4a5ff' : palette.getPropertyValue('--enterprise-white').trim(), duration, stagger, ease: 'none',
    }, 0);
    words.forEach((word, index) => {
      const icon = word.querySelector('.enterprise-about__icon');
      if (!icon) return;
      const muted = link ? { filter: 'grayscale(0.85) brightness(0.65)' } : { opacity: 0.5 };
      const full = link ? { filter: 'grayscale(0) brightness(1)' } : { opacity: 1 };
      reveal.fromTo(icon, { ...muted, rotation: -8, scale: 0.88 }, { ...full, rotation: 0, scale: 1, duration, ease: 'none' }, stagger * index);
    });
    if (link) reveal.fromTo(link, { opacity: 0.35 }, { opacity: 1, duration: 0.22, ease: 'none' });
  });
  // Measure wrapped lines after the destination's fonts and layout settle.
  let disposed = false;
  void document.fonts.ready.then(() => {
    if (!disposed) ScrollTrigger.refresh(true);
  });
  return () => {
    disposed = true;
    media.revert();
  };
}
