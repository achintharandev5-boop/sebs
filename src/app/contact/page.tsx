import { pageMetadata } from '@/lib/seo/metadata';
import { JsonLd, pageGraph } from '@/lib/seo/structured-data';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { MotionSection } from '@/components/sections/MotionSection';
import { ScrollReveal } from '@/components/sections/ScrollReveal';
import { SiteFooter } from '@/components/sections/SiteFooter';
import { CalBookingEmbed } from '@/components/contact/CalBookingEmbed';
import './contact.css';

const title = 'Contact SEBS Labs | Discuss Your Software or IT Project';
const description = 'Book a consultation with SEBS Labs in Colombo, Sri Lanka. Discuss your software, AI or IT infrastructure project and the next steps for your business.';

export const metadata = pageMetadata({ path: '/contact', title, description });

export default function ContactPage() {
  return (
    <>
      <main className="contact-page" id="main-content" tabIndex={-1}>
        <JsonLd graph={pageGraph('/contact', 'Contact SEBS Labs', 'ContactPage')} />
        <MotionSection className="enterprise-hero contact-page__hero" id="contact-top" aria-labelledby="contact-heading">
          <div className="enterprise-shell enterprise-hero__content">
            <p className="enterprise-eyebrow enterprise-hero__eyebrow">GET IN TOUCH</p>
            <h1 className="type-hero enterprise-hero__title" id="contact-heading">
              Let&apos;s talk technology<span>.</span>
            </h1>
            <p className="type-description enterprise-hero__description">Your next big idea starts with a conversation.</p>
          </div>
        </MotionSection>

        <SectionContainer className="contact-page__booking" labelledBy="contact-booking-heading">
          <h2 className="sr-only" id="contact-booking-heading">Book a consultation</h2>
          <ScrollReveal>
            <CalBookingEmbed />
          </ScrollReveal>
        </SectionContainer>
      </main>
      <SiteFooter homePath="/" topHref="#contact-top" />
    </>
  );
}
