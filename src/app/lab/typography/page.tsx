import { SiteFooter } from '@/components/sections/SiteFooter';
import { pageMetadata } from '@/lib/seo/metadata';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import './typography-lab.css';

export const metadata = {
  ...pageMetadata({ path: '/lab/typography', title: 'Typography Lab | SEBS Labs', description: 'Local Geist typography reference.', eligible: false }),
  robots: { index: false, follow: false },
};

const weights = [
  { weight: 400, label: 'Regular', id: 'poppins-regular' },
  { weight: 500, label: 'Medium', id: 'poppins-medium' },
  { weight: 600, label: 'Semibold', id: 'poppins-semibold' },
  { weight: 700, label: 'Bold', id: 'poppins-bold' },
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
    <>
      <main className="typography-lab" id="main-content" tabIndex={-1}>
        <div className="enterprise-shell">
          <header className="intro" id="font-comparison">
            <SectionHeading
              level={1}
              eyebrow="SEBS LABS"
              description="Compare the locally hosted Geist font in weights 400, 500, 600 and 700."
            >
              Geist type study
            </SectionHeading>
            <Button variant="ghost" className="back-link" href="/">
              Return to homepage
              <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
            </Button>
          </header>

          <div className="specimens">
            {weights.map(({ weight, label, id }) => (
              <Card as="section" className="specimen" id={id} key={id} aria-labelledby={`${id}-label`}>
                <div className="specimen-header">
                  <h2 className="type-card" id={`${id}-label`}>Geist <span>{label}</span></h2>
                  <p className="type-small">Weight {weight}</p>
                </div>

                <div className="hero-sample">
                  <p className="enterprise-eyebrow">Hero heading</p>
                  <h3 className="type-section hero-heading" style={{ fontWeight: weight }}>
                    We build technology beyond imagination.
                  </h3>
                </div>

                <div className="heading-samples">
                  {headings.map((heading, index) => (
                    <div className={index === headings.length - 1 ? 'wordmark-sample' : 'section-sample'} key={heading}>
                      <p className="enterprise-eyebrow">
                        {index === headings.length - 1 ? 'Footer wordmark' : `Sample ${String(index + 1).padStart(2, '0')}`}
                      </p>
                      <h3 className="type-card sample-heading" style={{ fontWeight: weight }}>{heading}</h3>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter homePath="/" topHref="#main-content" />
    </>
  );
}
