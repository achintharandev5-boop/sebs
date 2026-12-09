'use client';

import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { WebGLErrorBoundary, useWebGLSupport } from '@/lib/webgl';

gsap.registerPlugin(ScrollTrigger);

const AboutSculpture = lazy(() =>
  import('@/components/three/AboutSculpture').then((m) => ({ default: m.AboutSculpture })),
);

export function AboutSection() {
  const [webglFailed, setWebglFailed] = useState(false);
  const webglSupported = useWebGLSupport();
  const isSmallMobile = useMediaQuery('(max-width: 680px)');
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const sculptureRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (copyRef.current) {
        gsap.from(copyRef.current.children, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }

      if (sculptureRef.current) {
        gsap.from(sculptureRef.current, {
          scale: 0.94,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="about-v4"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="about-v4__ambient" aria-hidden="true" />
      <div className="section-container__inner about-v4__grid">
        <div ref={copyRef} className="about-v4__content">
          <SectionHeading id="about-heading" eyebrow="ABOUT SEBS LABS">
            Engineering a smarter future.
          </SectionHeading>

          <p className="about-v4__lead">
            SEBS Labs builds intelligent software, AI solutions and resilient digital infrastructure for ambitious businesses worldwide.
          </p>

          <p className="about-v4__body">
            Based in Sri Lanka, we transform complex business challenges into scalable, reliable technology solutions.
          </p>

          <div className="about-v4__action">
            <MagneticButton href="#services" variant="secondary" size="md">
              Discover SEBS Labs
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} data-icon-direction="diagonal" />
            </MagneticButton>
          </div>
        </div>

        <div ref={sculptureRef} className="about-v4__visual" aria-hidden="true">
          {!webglFailed && webglSupported && !isSmallMobile ? (
            <WebGLErrorBoundary onError={() => setWebglFailed(true)}>
              <Suspense fallback={<AboutSculptureFallback />}>
                <AboutSculpture onError={() => setWebglFailed(true)} />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <AboutSculptureFallback />
          )}
        </div>
      </div>
    </section>
  );
}

function AboutSculptureFallback() {
  return (
    <div className="about-v4__fallback" data-testid="about-sculpture-fallback" aria-hidden="true">
      <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="aboutGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563FF" stopOpacity="0.3" />
              <stop offset="62%" stopColor="#1744C9" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
            <linearGradient id="aboutGlass" x1="62" y1="68" x2="285" y2="290" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EEF3FF" stopOpacity=".76" />
              <stop offset=".45" stopColor="#2563FF" stopOpacity=".3" />
              <stop offset="1" stopColor="#050B19" stopOpacity=".18" />
            </linearGradient>
        </defs>
          <circle cx="180" cy="180" r="162" fill="url(#aboutGlow)" />
          <ellipse cx="180" cy="180" rx="128" ry="57" transform="rotate(-28 180 180)" stroke="#EEF3FF" strokeOpacity=".7" strokeWidth="12" />
          <ellipse cx="180" cy="180" rx="116" ry="53" transform="rotate(36 180 180)" stroke="url(#aboutGlass)" strokeWidth="19" />
          <ellipse cx="180" cy="180" rx="91" ry="45" transform="rotate(88 180 180)" stroke="#2563FF" strokeOpacity=".85" strokeWidth="5" />
          <path d="M92 138L180 83L268 142L246 229L171 276L99 219L92 138Z" fill="url(#aboutGlass)" fillOpacity=".42" stroke="#EEF3FF" strokeOpacity=".7" strokeWidth="3" />
          <path d="M92 138L171 276M180 83L171 276M268 142L99 219M92 138L246 229" stroke="#2563FF" strokeOpacity=".76" strokeWidth="2" />
          <path d="M113 153L180 114L237 151L225 210L171 245L119 207L113 153Z" stroke="#EEF3FF" strokeOpacity=".55" strokeWidth="2" />
          <circle cx="180" cy="180" r="25" fill="#050B19" stroke="#EEF3FF" strokeWidth="4" />
          <circle cx="180" cy="180" r="13" fill="#2563FF" />
          <circle cx="180" cy="180" r="5" fill="#EEF3FF" />
      </svg>
    </div>
  );
}
