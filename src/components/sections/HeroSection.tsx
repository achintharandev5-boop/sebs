'use client';

import { Suspense, lazy } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const RobotScene = lazy(() =>
  import('@/components/three/RobotScene').then((module) => ({
    default: module.RobotScene,
  }))
);

type HeroTheme = 'electric' | 'night';

interface HeroSectionProps {
  id?: string;
  theme?: HeroTheme;
  preview?: boolean;
}

export function HeroSection({
  id = 'home',
  theme = 'night',
  preview = false,
}: HeroSectionProps) {
  const Heading = preview ? motion.h2 : motion.h1;
  const titleId = `${id}-title`;

  return (
    <section
      className="hero"
      id={id}
      data-theme={theme}
      data-preview={preview || undefined}
      aria-labelledby={titleId}
    >
      <div className="hero__robot" aria-hidden="true" data-robot="NEX">
        <Suspense fallback={null}>
          <RobotScene />
        </Suspense>
      </div>

      {preview && (
        <p className="hero__preview-label">
          {theme === 'electric' ? 'A · Electric blue' : 'B · Near-black'}
        </p>
      )}

      <div className="hero__content">
        <div className="hero__primary">
          <p className="hero__eyebrow"><span aria-hidden="true" /> Meet NEX</p>
          <div className="hero__heading-mask">
            <Heading
              id={titleId}
              className="hero__title"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
            >
              <span>BUILDING</span>
              <span>WHAT&apos;S NEXT.</span>
            </Heading>
          </div>
        </div>

        <div className="hero__aside">
          <p className="hero__description">
            We build intelligent software, digital experiences and technology solutions for ambitious businesses.
          </p>
          <Link className="hero__cta" href={preview ? '/#consultation' : '#consultation'}>
            Book a Free Consultation
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
