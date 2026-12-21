import { ArrowUpRight } from 'lucide-react';
import { ServiceBreadcrumbs } from '@/components/services/ServiceBreadcrumbs';
import { ConsultationSection } from '@/components/sections/ConsultationSection';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { canonicalUrl } from '@/config/seo-origin.mjs';
import { pageMetadata } from '@/lib/seo/metadata';
import { JsonLd, organizationId, pageGraph } from '@/lib/seo/structured-data';
import { publicServices, serviceDirectory, servicePath } from '@/lib/services/repository';

const path = '/services';
const summary = 'SEBS Labs provides software engineering, digital experiences, artificial intelligence and enterprise IT infrastructure services for businesses in Sri Lanka and international markets.';
const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path }];

export const metadata = pageMetadata({
  path, title: 'Software, AI & IT Services in Sri Lanka | SEBS Labs',
  description: 'Explore 15 services for businesses in Sri Lanka and worldwide, from mobile apps and SaaS development to AI automation, cloud, cybersecurity and IT support.',
});

export default function ServicesPage() {
  const graph = [
    ...pageGraph(path, 'Services', 'CollectionPage', crumbs),
    {
      '@type': 'OfferCatalog', name: 'Enterprise technology services',
      itemListElement: publicServices.map(({ slug, name }, index) => ({
        '@type': 'ListItem', position: index + 1, name, url: canonicalUrl(servicePath(slug)),
        item: {
          '@type': 'Offer', url: canonicalUrl(servicePath(slug)),
          itemOffered: {
            '@type': 'Service', '@id': `${canonicalUrl(servicePath(slug))}#service`, name,
            provider: { '@id': organizationId }, url: canonicalUrl(servicePath(slug)),
          },
        },
      })),
    },
  ];
  return (
    <main id="main-content" tabIndex={-1} className="service-page">
      <JsonLd graph={graph} />
      <header className="service-page__hero">
        <div className="enterprise-shell">
          <ServiceBreadcrumbs items={crumbs} />
          <p className="enterprise-eyebrow">SEBS Labs</p>
          <h1 className="type-hero">Enterprise technology services<span>.</span></h1>
          <p className="type-description">{summary}</p>
          <nav aria-label="Service categories" className="service-page__jump">
            {serviceDirectory.map(category => <a key={category.id} href={`#${category.id}`}>{category.title}</a>)}
          </nav>
        </div>
      </header>
      {serviceDirectory.map(category => (
        <SectionContainer key={category.id} id={category.id} className="service-page__section" labelledBy={`${category.id}-heading`}>
          <SectionHeading id={`${category.id}-heading`} description={category.description}>{category.title}</SectionHeading>
          <div className="service-page__grid">
            {category.services.map(service => (
              <article key={service.slug} className="service-page__points ds-card">
                <h3 className="type-card"><a href={servicePath(service.slug)}>{service.name} <ArrowUpRight aria-hidden="true" size={17} /></a></h3>
                <p className="type-description">{service.intro}</p>
              </article>
            ))}
          </div>
        </SectionContainer>
      ))}
      <ConsultationSection />
    </main>
  );
}
