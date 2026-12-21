import { pageMetadata } from '@/lib/seo/metadata';
import { JsonLd, pageGraph } from '@/lib/seo/structured-data';
import { MotionSection } from '@/components/sections/MotionSection';
import { ConsultationSection } from '@/components/sections/ConsultationSection';
import { SiteFooter } from '@/components/sections/SiteFooter';
import { AboutIntro } from './AboutIntro';
import { VisionAndMission, CoreValues, Capabilities, Leadership, GlobalPresence, CareersCallout } from './AboutContent';
import './about.css';

const description = 'We bring technology, innovation and human ambition together to create meaningful digital solutions.';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About SEBS Labs | Software & IT Team in Sri Lanka',
  description: 'Meet the leadership behind SEBS Labs in Colombo, Sri Lanka. Explore our approach to software engineering, artificial intelligence and IT infrastructure.',
});

export default function AboutPage() {
  return (
    <>
      <main className="about-page" id="main-content" tabIndex={-1}>
        <JsonLd graph={pageGraph('/about', 'About SEBS Labs', 'AboutPage')} />
        <MotionSection className="enterprise-hero about-page__hero" id="about-top" aria-labelledby="about-hero-heading">
          <div className="enterprise-shell enterprise-hero__content">
            <p id="about-label" className="enterprise-eyebrow enterprise-hero__eyebrow">ABOUT SEBS LABS</p>
            <h1 className="type-hero enterprise-hero__title" id="about-hero-heading" aria-labelledby="about-label about-hero-heading">
              Building a smarter future<span>.</span>
            </h1>
            <p className="type-description enterprise-hero__description">{description}</p>
          </div>
        </MotionSection>

        <AboutIntro />
        <VisionAndMission />
        <CoreValues />
        <Capabilities />
        <Leadership />
        <GlobalPresence />
        <CareersCallout />
        <ConsultationSection />
      </main>
      <SiteFooter homePath="/" />
    </>
  );
}
