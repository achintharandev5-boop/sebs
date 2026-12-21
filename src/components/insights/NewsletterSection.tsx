import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { newsletterConfig } from '@/lib/insights/newsletter.mjs';
import { NewsletterForm } from './NewsletterForm';

export function NewsletterSection() {
  if (!newsletterConfig().enabled) return null;
  const privacy = process.env.NEXT_PUBLIC_PRIVACY_URL || '/privacy-policy';
  const privacyUrl = privacy && /^(https:\/\/|\/(?!\/))/i.test(privacy) ? privacy : undefined;
  return (
    <SectionContainer className="insights-newsletter" labelledBy="insights-newsletter-title">
      <SectionHeading id="insights-newsletter-title" description="Get the latest insights on technology, AI and digital transformation delivered to your inbox.">Stay ahead.</SectionHeading>
      <NewsletterForm privacyUrl={privacyUrl} />
    </SectionContainer>
  );
}
