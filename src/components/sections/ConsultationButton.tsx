import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { EnterpriseCta as MagneticButton } from '@/components/ui/EnterpriseCta';

export function ConsultationButton({ fallbackHref = '/contact#enquiry' }: { fallbackHref?: string } = {}) {
  const bookingUrl = siteConfig.calendly.url.trim();

  return (
    <MagneticButton
      href={bookingUrl || fallbackHref}
      measure="consultation_request"
      target={bookingUrl ? '_blank' : undefined}
      rel={bookingUrl ? 'noopener noreferrer' : undefined}
    >
      Book a Free Consultation
      <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
    </MagneticButton>
  );
}
