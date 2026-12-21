import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { ConsultationSection } from '@/components/sections/ConsultationSection';
import { relatedServices, servicePath, type PublicService } from '@/lib/services/repository';
import { ServiceBreadcrumbs, type ServiceCrumb } from './ServiceBreadcrumbs';
import { insightsRepository } from '@/lib/insights/repository';

function Points({ title, items, ordered = false }: { title: string; items: readonly string[]; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <Card className="service-page__points">
      <h3 className="type-card">{title}</h3>
      <List className="type-description">{items.map(item => <li key={item}>{item}</li>)}</List>
    </Card>
  );
}

export function ServiceDetail({ service, crumbs }: { service: PublicService; crumbs: ServiceCrumb[] }) {
  const reading = insightsRepository.forService(service.slug);
  return (
    <main id="main-content" tabIndex={-1} className="service-page" aria-labelledby="service-title">
      <header className="service-page__hero">
        <div className="enterprise-shell">
          <ServiceBreadcrumbs items={crumbs} />
          <a className="enterprise-eyebrow service-page__category" href={`/services#${service.categoryId}`}>{service.categoryTitle}</a>
          <h1 id="service-title" className="type-hero">{service.name}</h1>
          <p className="type-description">{service.intro}</p>
          <Button href="/contact" aria-label={`Discuss your project with SEBS Labs: ${service.name}`}>
            Discuss your project <ArrowUpRight aria-hidden="true" size={18} />
          </Button>
        </div>
      </header>

      <SectionContainer className="service-page__section" labelledBy="service-scope">
        <SectionHeading id="service-scope">Service scope.</SectionHeading>
        <div className="service-page__grid">
          <Points title="What it includes" items={service.includes} />
          <Points title="Business problems it solves" items={service.problems} />
          <Points title="Key capabilities" items={service.capabilities} />
        </div>
      </SectionContainer>

      <SectionContainer className="service-page__section" labelledBy="service-delivery">
        <SectionHeading id="service-delivery">How it works.</SectionHeading>
        <div className="service-page__grid">
          <Card className="service-page__points">
            <h3 className="type-card">Practical use case</h3>
            <p className="service-page__use-case">{service.useCase.title}</p>
            <p className="type-description">{service.useCase.description}</p>
          </Card>
          <Points title="Relevant technologies" items={service.technologies} />
          <Points title="Implementation process" items={service.process} ordered />
        </div>
        <div className="service-page__benefits">
          <h3 className="type-card">Expected business benefits</h3>
          <ul className="type-description">{service.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul>
        </div>
        {'comparison' in service && (
          <table className="service-page__comparison type-description">
            <caption>{service.comparison.caption}</caption>
            <thead><tr><th scope="col">Approach</th><th scope="col">Best fit</th><th scope="col">Control</th></tr></thead>
            <tbody>{service.comparison.rows.map(row => (
              <tr key={row.approach}><th scope="row">{row.approach}</th><td>{row.fit}</td><td>{row.control}</td></tr>
            ))}</tbody>
          </table>
        )}
      </SectionContainer>

      <SectionContainer className="service-page__section" labelledBy="service-questions">
        <SectionHeading id="service-questions">Frequently asked questions.</SectionHeading>
        <div className="service-page__answers">
          {service.faq.map(({ question, answer }) => (
            <details key={question} open>
              <summary className="type-card">{question}</summary>
              <p className="type-description">{answer}</p>
            </details>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer className="service-page__section" labelledBy="related-services">
        <SectionHeading id="related-services">Related services.</SectionHeading>
        <ul role="list" className="service-page__related">
          {relatedServices(service).map(related => (
            <li key={related.slug}><a className="service-page__item" href={servicePath(related.slug)}>
              {related.name} <ArrowUpRight aria-hidden="true" size={18} />
            </a></li>
          ))}
        </ul>
      </SectionContainer>
      {reading.length > 0 && (
        <SectionContainer className="service-page__section" labelledBy="service-reading">
          <SectionHeading id="service-reading">Related insights.</SectionHeading>
          <ul role="list" className="service-page__related">
            {reading.map(article => (
              <li key={article.slug}><a className="service-page__item" href={`/insights/${article.slug}`}>
                {article.title} <ArrowUpRight aria-hidden="true" size={18} />
              </a></li>
            ))}
          </ul>
        </SectionContainer>
      )}
      <ConsultationSection />
    </main>
  );
}
