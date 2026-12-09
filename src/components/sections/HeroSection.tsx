'use client';

import { Component, Suspense, lazy, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const RobotScene = lazy(() =>
  import('@/components/three/RobotScene').then((module) => ({
    default: module.RobotScene,
  })),
);

let cachedWebGLSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement('canvas');
    cachedWebGLSupport = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')),
    );
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

const subscribeNoop = () => () => {};

function useWebGLSupport(): boolean {
  return useSyncExternalStore(subscribeNoop, checkWebGLSupport, () => false);
}

class RobotErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function HeroSection() {
  const [webglFailed, setWebglFailed] = useState(false);
  const webglSupported = useWebGLSupport();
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

      <div className="hero__robot-wrap" aria-hidden="true" data-robot="NEX">
        {!webglFailed && webglSupported ? (
          <RobotErrorBoundary onError={() => setWebglFailed(true)}>
            <Suspense fallback={<StaticNexFallback />}>
              <RobotScene onError={() => setWebglFailed(true)} />
            </Suspense>
          </RobotErrorBoundary>
        ) : (
          <StaticNexFallback />
        )}
      </div>

      <div ref={contentRef} className="hero__content">
        <div className="hero__primary">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Meet NEX — Your AI companion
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

export function StaticNexFallback() {
  return (
    <div className="hero__static-nex" data-testid="static-nex-fallback" aria-hidden="true">
      <div className="hero__static-nex-aura" />
      <svg
        className="hero__static-nex-svg"
        viewBox="0 0 320 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="nexGlass" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#2563FF" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#050B19" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.95" />
          </radialGradient>
          <radialGradient id="nexCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EEF3FF" />
            <stop offset="40%" stopColor="#2563FF" />
            <stop offset="100%" stopColor="#1744C9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Crown sensor */}
        <line x1="160" y1="24" x2="160" y2="42" stroke="#1744C9" strokeWidth="3" />
        <circle cx="160" cy="20" r="6" fill="#2563FF" />

        {/* Side ear rings */}
        <circle cx="62" cy="126" r="14" stroke="#1744C9" strokeWidth="3" fill="#050B19" />
        <circle cx="62" cy="126" r="6" stroke="#2563FF" strokeWidth="2" />
        <circle cx="258" cy="126" r="14" stroke="#1744C9" strokeWidth="3" fill="#050B19" />
        <circle cx="258" cy="126" r="6" stroke="#2563FF" strokeWidth="2" />

        {/* Smoked glass head */}
        <ellipse cx="160" cy="126" rx="92" ry="84" fill="url(#nexGlass)" stroke="#2563FF" strokeOpacity="0.45" strokeWidth="1.5" />
        <ellipse cx="160" cy="126" rx="68" ry="62" fill="#050B19" stroke="#1744C9" strokeOpacity="0.4" strokeWidth="1" />

        {/* Visor & digital eyes */}
        <rect x="104" y="102" width="112" height="44" rx="22" fill="#000000" stroke="#1744C9" strokeOpacity="0.45" />
        <rect x="124" y="113" width="18" height="22" rx="9" fill="#2563FF" />
        <circle cx="136" cy="119" r="3" fill="#EEF3FF" />
        <rect x="178" y="113" width="18" height="22" rx="9" fill="#2563FF" />
        <circle cx="190" cy="119" r="3" fill="#EEF3FF" />

        {/* Neck */}
        <rect x="145" y="206" width="30" height="18" rx="6" fill="#050B19" stroke="#1744C9" strokeOpacity="0.5" />

        {/* Arms */}
        <rect x="76" y="238" width="20" height="64" rx="10" transform="rotate(14 76 238)" fill="#050B19" stroke="#1744C9" strokeOpacity="0.45" />
        <circle cx="72" cy="306" r="8" fill="#2563FF" />
        <rect x="224" y="238" width="20" height="64" rx="10" transform="rotate(-14 224 238)" fill="#050B19" stroke="#1744C9" strokeOpacity="0.45" />
        <circle cx="248" cy="306" r="8" fill="#2563FF" />

        {/* Smoked glass torso & glowing energy core */}
        <rect x="104" y="224" width="112" height="118" rx="56" fill="url(#nexGlass)" stroke="#2563FF" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="160" cy="278" r="24" stroke="#1744C9" strokeOpacity="0.7" strokeWidth="2" />
        <circle cx="160" cy="278" r="18" fill="url(#nexCore)" />

        {/* Hover ring */}
        <ellipse cx="160" cy="356" rx="44" ry="8" fill="#050B19" stroke="#2563FF" strokeOpacity="0.65" strokeWidth="1.5" />
      </svg>
      <p className="hero__static-nex-label">NEX · Interactive 3D Fallback</p>
    </div>
  );
}
