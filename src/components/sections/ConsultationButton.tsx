import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ConsultationButton({
  className,
}: {
  className: string;
}) {
  if (!siteConfig.calendly.url) {
    return (
      <Link
        className={`${className} consultation-button--unconfigured`}
        href="#consultation-status"
        aria-describedby="consultation-status"
      >
        Book a Free Consultation
        <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
      </Link>
    );
  }

  return (
    <a
      className={className}
      href={siteConfig.calendly.url}
      target="_blank"
      rel="noreferrer"
    >
      Book a Free Consultation
      <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
    </a>
  );
}
