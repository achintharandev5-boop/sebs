'use client';

import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WebGLErrorBoundary, useWebGLSupport } from '@/lib/webgl';

gsap.registerPlugin(ScrollTrigger);

const AboutSculpture = lazy(() =>
  import('@/components/three/AboutSculpture').then((m) => ({ default: m.AboutSculpture })),
);

export function AboutSection() {
  const [webglFailed, setWebglFailed] = useState(false);
  const webglSupported = useWebGLSupport();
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
            SEBS Labs is a full-service technology and digital transformation company building intelligent software, AI systems, and resilient infrastructure for ambitious organizations.
          </p>

          <p className="about-v4__body">
            From our engineering base in Sri Lanka, we partner with startups, growing businesses, enterprises, and international agencies to turn complex operational problems into reliable digital products.
          </p>

          <div className="about-v4__pillars" aria-label="Core engineering disciplines">
            <span>Software Engineering</span>
            <span>Applied AI</span>
            <span>Cloud &amp; Security</span>
          </div>

          <div className="about-v4__action">
            <MagneticButton href="#services" variant="secondary" size="md">
              Discover SEBS Labs
              <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} data-icon-direction="diagonal" />
            </MagneticButton>
          </div>
        </div>

        <div ref={sculptureRef} className="about-v4__visual" aria-hidden="true">
          {!webglFailed && webglSupported ? (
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
            <stop offset="0%" stopColor="#2563FF" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#1744C9" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="180" r="150" fill="url(#aboutGlow)" />
        <ellipse cx="180" cy="180" rx="122" ry="54" transform="rotate(-24 180 180)" stroke="#1744C9" strokeWidth="1.5" />
        <ellipse cx="180" cy="180" rx="108" ry="44" transform="rotate(32 180 180)" stroke="#2563FF" strokeOpacity="0.7" strokeWidth="1.5" />
        <polygon points="180,92 252,180 180,268 108,180" fill="#050B19" fillOpacity="0.72" stroke="#2563FF" strokeOpacity="0.65" strokeWidth="1.5" />
        <polygon points="180,136 218,180 180,224 142,180" fill="#2563FF" fillOpacity="0.85" />
        <circle cx="180" cy="180" r="12" fill="#EEF3FF" />
      </svg>
    </div>
  );
}
