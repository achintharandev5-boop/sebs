import { homeDescription, homeTitle, pageMetadata } from '@/lib/seo/metadata';
import { JsonLd, pageGraph } from '@/lib/seo/structured-data';
import { canonicalUrl } from '@/config/seo-origin.mjs';
import { ConsultationSection } from '@/components/sections/ConsultationSection';
import { SiteFooter } from '@/components/sections/SiteFooter';
import { heroHeadline, HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesShowcaseSection } from '@/components/sections/ServicesShowcaseSection';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { TechnologyEcosystem } from '@/components/sections/TechnologyEcosystem';

export const metadata = pageMetadata({ path: '/', title: homeTitle, description: homeDescription, omitCanonical: true });

export default function HomePage() {
  return (
    <>
      {/* Next metadata normalizes bare origins without a slash. React hoists this exact canonical into the head. */}
      <link rel="canonical" href={canonicalUrl('/')} />
      <main id="main-content" tabIndex={-1}>
        <JsonLd graph={pageGraph('/', `${heroHeadline}.`)} />
        <HeroSection />
        <AboutSection />
        <ServicesShowcaseSection />
        <TechnologyEcosystem />
        <PortfolioSection />
        <TestimonialsSection />
        <ConsultationSection />
      </main>
      <SiteFooter />
    </>
  );
}
