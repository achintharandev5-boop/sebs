import type { Metadata } from 'next';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { GlassNav } from '@/components/layout/GlassNav';
import {
  CapabilitiesSection,
  CompanySection,
  ConsultationSection,
  FAQSection,
  ProcessSection,
  ServicesMarquee,
  ServicesSection,
  SiteFooter,
  TechnologySection,
  WorkSection,
} from '@/components/sections/HomepageSections';
import { HeroSection } from '@/components/sections/HeroSection';

export const metadata: Metadata = {
  title: "Building What's Next",
  description:
    'We build intelligent software, digital experiences and technology solutions for ambitious businesses.',
};

export default function HomePage() {
  return (
    <>
      <a className="skip-to-content" href="#main-content">Skip to content</a>
      <GlassNav />
      <main id="main-content">
        <HeroSection />
        <CompanySection />
        <WorkSection />
        <ServicesSection />
        <ServicesMarquee />
        <CapabilitiesSection />
        <ProcessSection />
        <TechnologySection />
        <FAQSection />
        <ConsultationSection />
      </main>
      <SiteFooter />
      <CustomCursor />
    </>
  );
}
