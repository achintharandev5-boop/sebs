import type { Metadata } from 'next';
import Link from 'next/link';
import './typography-lab.css';
import { HeroSection } from '@/components/sections/HeroSection';

export const metadata: Metadata = {
  title: 'Typography Comparison Lab',
  description: 'Local comparison of owner-approved display font candidates.',
  robots: { index: false, follow: false },
};

const candidates = [
  {
    name: 'Anton',
    weight: '400',
    font: 'var(--font-anton), sans-serif',
    className: 'anton',
  },
  {
    name: 'Barlow Condensed',
    weight: '700',
    font: 'var(--font-barlow-condensed), sans-serif',
    className: 'barlow',
  },
  {
    name: 'Oswald',
    weight: '600',
    font: 'var(--font-oswald), sans-serif',
    className: 'oswald',
  },
  {
    name: 'Inter',
    weight: '500',
    font: 'var(--font-inter), Inter, sans-serif',
    className: 'inter-medium',
  },
  {
    name: 'Inter',
    weight: '600',
    font: 'var(--font-inter), Inter, sans-serif',
    className: 'inter-semibold',
  },
] as const;

const headings = [
  "TECHNOLOGY FOR WHAT'S NEXT.",
  'SELECTED WORK',
  'WHAT WE DO BEST.',
  'SOFTWARE.',
  'INTELLIGENCE.',
  'INFRASTRUCTURE.',
  'SEBS LABS',
];

export default function TypographyLabPage() {
  return (
    <main className="typography-lab" id="font-comparison">
      <header className="intro">
        <p className="eyebrow">SEBS LABS — STAGE B</p>
        <h1 className="page-title">Display type studies</h1>
        <p className="description">
          Licensed candidates use the same containers and colors. Mobile hero
          and long-label sizes adapt only as needed to fit; no font stretching
          or compression is used.
        </p>
        <nav className="candidate-nav" aria-label="Font specimens">
          {candidates.map((candidate) => (
            <a key={`${candidate.className}-link`} href={`#${candidate.className}`}>
              {candidate.name} {candidate.weight}
            </a>
          ))}
        </nav>
        <Link className="back-link" href="/">
          Return to homepage
        </Link>
      </header>

      <div className="specimens">
        {candidates.map((candidate) => (
          <section
            className={`specimen specimen--${candidate.className}`}
            id={candidate.className}
            key={candidate.className}
            aria-labelledby={`${candidate.className}-label`}
            data-font-candidate={candidate.name}
            data-font-weight={candidate.weight}
          >
            <div className="specimen-header">
              <h2 id={`${candidate.className}-label`}>
                {candidate.name} <span>{candidate.weight}</span>
              </h2>
              <p>Hero 108 / 74 px · section 88 / 52 px · project 36 / 26 px</p>
            </div>

            <div className="hero-sample">
              <p className="sample-label">Hero · two lines</p>
              <h3
                className="hero-heading"
                style={{ fontFamily: candidate.font, fontWeight: candidate.weight }}
              >
                <span>BUILDING</span>
                <span>WHAT&apos;S NEXT.</span>
              </h3>
            </div>

            <div className="heading-samples">
              {headings.map((heading, index) => (
                <div
                  className={index === headings.length - 1 ? 'wordmark-sample' : 'section-sample'}
                  key={heading}
                >
                  <p className="sample-label">
                    {index === headings.length - 1 ? 'Footer wordmark' : `Section heading ${String(index + 1).padStart(2, '0')}`}
                  </p>
                  <h3
                    className={`sample-heading${heading === 'INFRASTRUCTURE.' ? ' sample-heading--infrastructure' : heading === 'INTELLIGENCE.' ? ' sample-heading--intelligence' : ''}`}
                    style={{ fontFamily: candidate.font, fontWeight: candidate.weight }}
                  >
                    {heading}
                  </h3>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="color-previews" aria-labelledby="color-preview-title">
        <div className="preview-intro">
          <p className="eyebrow">COLOR STUDIES · NOT FINAL</p>
          <h2 id="color-preview-title" className="page-title">
            Two hero directions
          </h2>
          <p className="description">
            The homepage palette is not being applied to other sections pending owner review.
          </p>
        </div>
        <HeroSection id="preview-electric" theme="electric" preview />
        <HeroSection id="preview-night" theme="night" preview />
      </section>
    </main>
  );
}
