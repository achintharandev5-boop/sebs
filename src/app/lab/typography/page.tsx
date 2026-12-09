import type { Metadata } from 'next';
import Link from 'next/link';
import './typography-lab.css';

export const metadata: Metadata = {
  title: 'Typography Lab',
  description: 'Local Poppins typography reference.',
  robots: { index: false, follow: false },
};

const weights = [
  { name: 'Poppins', weight: '400', label: 'Regular', className: 'poppins-regular' },
  { name: 'Poppins', weight: '500', label: 'Medium', className: 'poppins-medium' },
  { name: 'Poppins', weight: '600', label: 'Semibold', className: 'poppins-semibold' },
  { name: 'Poppins', weight: '700', label: 'Bold', className: 'poppins-bold' },
] as const;

const headings = [
  'We build technology beyond imagination.',
  'Engineering a smarter future.',
  'Technology without limits.',
  'Built for your industry.',
  'Powered by possibilities.',
  'Ideas turned into products.',
  "Let's build what's next.",
  'SEBS LABS',
];

export default function TypographyLabPage() {
  return (
    <main className="typography-lab" id="font-comparison">
      <header className="intro">
        <p className="eyebrow">SEBS LABS — PHASE 01</p>
        <h1 className="page-title">Poppins type study</h1>
        <p className="description">
          The redesigned UI uses Poppins exclusively. Locally hosted WOFF2 files
          in weights 400, 500, 600 and 700.
        </p>
        <Link className="back-link" href="/">
          Return to homepage
        </Link>
      </header>

      <div className="specimens">
        {weights.map((w) => (
          <section
            className={`specimen specimen--${w.className}`}
            id={w.className}
            key={w.className}
            aria-labelledby={`${w.className}-label`}
          >
            <div className="specimen-header">
              <h2 id={`${w.className}-label`}>
                {w.name} <span>{w.label}</span>
              </h2>
              <p>Weight {w.weight}</p>
            </div>

            <div className="hero-sample">
              <p className="sample-label">Hero heading</p>
              <h3
                className="hero-heading"
                style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontWeight: w.weight }}
              >
                We build technology beyond imagination.
              </h3>
            </div>

            <div className="heading-samples">
              {headings.map((heading, index) => (
                <div
                  className={index === headings.length - 1 ? 'wordmark-sample' : 'section-sample'}
                  key={heading}
                >
                  <p className="sample-label">
                    {index === headings.length - 1 ? 'Footer wordmark' : `Sample ${String(index + 1).padStart(2, '0')}`}
                  </p>
                  <h3
                    className="sample-heading"
                    style={{ fontFamily: 'var(--font-poppins), Poppins, sans-serif', fontWeight: w.weight }}
                  >
                    {heading}
                  </h3>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
