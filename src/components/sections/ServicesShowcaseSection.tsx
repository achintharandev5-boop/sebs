import { ArrowUpRight } from 'lucide-react';
import { serviceCategories } from '@/config/homepage-redesign';
import { serviceForCapability, servicePath } from '@/lib/services/repository';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { entrance } from '@/config/motion';
import { ScrollReveal } from './ScrollReveal';
import '@/styles/homepage-redesign.css';

const serviceIcons = {
  'software-engineering': (
    <>
      <path className="services-v4__bracket-start" d="m8 6-6 6 6 6" />
      <path d="m14 5-4 14" />
      <path className="services-v4__bracket-end" d="m16 6 6 6-6 6" />
    </>
  ),
  'digital-experiences': (
    <>
      <rect x="2.5" y="4" width="19" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4" />
      <path className="services-v4__screen" d="M6 9h12m-12 4h8" />
    </>
  ),
  'artificial-intelligence': (
    <>
      <path className="services-v4__connections" d="m10.5 10.5-5-5m8 5 5-5m-8 8-5 5m8-5 5 5" />
      <circle cx="12" cy="12" r="2.15" />
      <circle className="services-v4__node" cx="4" cy="4" r="2" />
      <circle className="services-v4__node" cx="20" cy="4" r="2" />
      <circle className="services-v4__node" cx="4" cy="20" r="2" />
      <circle className="services-v4__node" cx="20" cy="20" r="2" />
    </>
  ),
  'infrastructure-security-consulting': (
    <>
      <rect x="3" y="3" width="18" height="7" rx="2" />
      <rect x="3" y="14" width="18" height="7" rx="2" />
      <path d="M11 6.5h5m-5 11h5" />
      <circle className="services-v4__status" cx="7" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      <circle className="services-v4__status" cx="7" cy="17.5" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
};

export function ServicesShowcaseSection() {
  return (
    <SectionContainer className="services-v4" id="services" labelledBy="services-heading" bg="black">
      <header className="services-v4__header">
        <SectionHeading
          id="services-heading"
          eyebrow="OUR SERVICES"
          description="A complete suite of technology services to build, secure and scale your business."
        >
          Technology without limits.
        </SectionHeading>
      </header>

      <div className="services-v4__grid">
        {serviceCategories.map((service, index) => {
          const titleId = `service-${service.id}`;

          return (
            <ScrollReveal
              key={service.id}
              className="services-v4__cell"
              delay={index * entrance.stagger}
              distance={20}
              duration={0.5}
            >
              <Card className="services-v4__card" aria-labelledby={titleId}>
                <svg
                  className="services-v4__icon"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {serviceIcons[service.id]}
                </svg>
                <h3 className="type-card" id={titleId}>{service.title}</h3>
                <ul className="services-v4__capabilities" role="list" aria-labelledby={titleId}>
                  {service.capabilities.map((capability) => {
                    const detail = serviceForCapability(capability);
                    return (
                      <li key={capability}>
                        {detail ? (
                          <a href={servicePath(detail.slug)} aria-describedby={titleId}>{capability}</a>
                        ) : capability}
                      </li>
                    );
                  })}
                </ul>
                <Button
                  variant="icon"
                  className="services-v4__link"
                  href={`/services#${service.id}`}
                >
                  <span className="sr-only">Explore {service.title} services</span>
                  <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.7} />
                </Button>
              </Card>
            </ScrollReveal>
          );
        })}
      </div>
    </SectionContainer>
  );
}
