'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { HeroStarfield } from '@/components/hero/HeroStarfield';
import { SolarSystem2D } from '@/components/hero/SolarSystem2D';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // GSAP cinematic scroll parallax (disabled when reduced-motion is enabled)
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          yPercent: 18,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -36,
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="hero hero--v4"
      id="home"
      aria-labelledby="hero-title"
    >
      <div ref={glowRef} className="hero__bg-glow" aria-hidden="true" />
      <div className="hero__bg-vignette" aria-hidden="true" />
      <HeroStarfield />

      <div className="hero__solar-wrap" aria-hidden="true">
        <div className="hero__sun" />
        <SolarSystem2D className="hero-solar-system" />
      </div>

      <div ref={contentRef} className="hero__content">
        <div className="hero__primary">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Engineering the future of technology
          </p>

          <motion.h1
            id="hero-title"
            className="hero__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          >
            We build technology{' '}
            <span className="hero__title-accent">beyond imagination.</span>
          </motion.h1>

          <motion.p
            className="hero__description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            Transforming ambitious ideas into intelligent software and extraordinary digital experiences.
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.32 }}
          >
            <MagneticButton href="#consultation" variant="primary" size="lg">
              Build With Us
              <ArrowUpRight aria-hidden="true" size={17} strokeWidth={2} data-icon-direction="diagonal" />
            </MagneticButton>

            <Button href="#services" variant="secondary" size="lg">
              Explore Our Capabilities
              <ArrowDown aria-hidden="true" size={17} strokeWidth={2} data-icon-direction="down" />
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        aria-hidden="true"
      >
        <span className="hero__scroll-line" />
      </motion.div>
    </section>
  );
}
