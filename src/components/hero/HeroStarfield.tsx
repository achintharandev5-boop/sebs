'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { useReducedMotion } from 'motion/react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  delay: number;
}

type StarStyle = CSSProperties & {
  [key: `--${string}`]: string | number;
};

const MOBILE_STAR_COUNT = 52;
const DESKTOP_EXTRA_STAR_COUNT = 84;

function createStars(count: number): Star[] {
  let seed = 0x5eed1234;
  const next = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  };

  return Array.from({ length: count }, (_, id) => {
    const x = 2 + next() * 96;
    const y = 3 + next() * 94;
    const size = 0.8 + next() * 1.3;
    const minOpacity = 0.16 + next() * 0.2;
    const maxOpacity = Math.min(0.72, minOpacity + 0.25 + next() * 0.18);
    const duration = 4 + next() * 5;
    const delay = next() * -duration;

    return { id, x, y, size, minOpacity, maxOpacity, duration, delay };
  });
}

const STARS = createStars(MOBILE_STAR_COUNT + DESKTOP_EXTRA_STAR_COUNT);
const SHOOTING_STARS = [
  { id: 1, x: 16, y: 22, duration: 17, delay: 4 },
  { id: 2, x: 62, y: 38, duration: 21, delay: 12 },
  { id: 3, x: 84, y: 16, duration: 19, delay: 8 },
];

export function HeroStarfield() {
  const starfieldRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const starfield = starfieldRef.current;
    const hero = starfield?.closest<HTMLElement>('.hero');
    if (!starfield || !hero || prefersReducedMotion) return;

    const solarSystem = hero.querySelector<SVGGElement>('.solar-system-parallax');
    let frameId: number | null = null;
    let isIntersecting = true;

    const updatePausedState = () => {
      starfield.classList.toggle('is-paused', !isIntersecting || document.hidden);
    };

    const updateParallax = (clientX: number, clientY: number) => {
      if (frameId !== null) return;
      frameId = requestAnimationFrame(() => {
        const bounds = hero.getBoundingClientRect();
        if (bounds.width > 0 && bounds.height > 0) {
          const x = (clientX - bounds.left) / bounds.width - 0.5;
          const y = (clientY - bounds.top) / bounds.height - 0.5;
          starfield.style.setProperty('--star-parallax-x', `${(x * 7).toFixed(2)}px`);
          starfield.style.setProperty('--star-parallax-y', `${(y * 7).toFixed(2)}px`);
          solarSystem?.style.setProperty('--solar-parallax-x', `${(x * 4).toFixed(2)}px`);
          solarSystem?.style.setProperty('--solar-parallax-y', `${(y * 4).toFixed(2)}px`);
        }
        frameId = null;
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      updateParallax(event.clientX, event.clientY);
    };
    const handlePointerLeave = () => updateParallax(
      hero.getBoundingClientRect().left + hero.getBoundingClientRect().width / 2,
      hero.getBoundingClientRect().top + hero.getBoundingClientRect().height / 2,
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        isIntersecting = entry.isIntersecting;
        updatePausedState();
      },
      { threshold: 0.05 },
    );

    observer.observe(hero);
    hero.addEventListener('pointermove', handlePointerMove, { passive: true });
    hero.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', updatePausedState);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      observer.disconnect();
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', updatePausedState);
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={starfieldRef} className="hero__starfield" aria-hidden="true">
      <div className="hero__starfield-stars">
        {STARS.map((star) => {
          const style: StarStyle = {
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            '--star-min-opacity': star.minOpacity,
            '--star-max-opacity': star.maxOpacity,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          };

          return (
            <span
              key={star.id}
              className={`hero__star${star.id >= MOBILE_STAR_COUNT ? ' hero__star--desktop' : ''}`}
              style={style}
            />
          );
        })}
      </div>
      <div className="hero__shooting-stars">
        {SHOOTING_STARS.map((star) => (
          <span
            key={star.id}
            className="hero__shooting-star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
