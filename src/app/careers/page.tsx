import { SiteFooter } from '@/components/sections/SiteFooter';
import { pageMetadata } from '@/lib/seo/metadata';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata = pageMetadata({
  path: '/careers', title: 'Careers | SEBS Labs', eligible: false,
  description: 'Visit SEBS Labs Careers for openings in software engineering and enterprise technology.',
});

export default function CareersPage() {
  return (
    <>
      <SectionContainer as="main" className="enterprise-status" id="main-content" tabIndex={-1}>
        <SectionHeading level={1} description="We haven’t published any open positions.">Careers</SectionHeading>
        <Button variant="secondary" href="/#about">
          Learn about SEBS Labs
          <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
        </Button>
      </SectionContainer>
      <SiteFooter homePath="/" topHref="#main-content" />
    </>
  );
}
