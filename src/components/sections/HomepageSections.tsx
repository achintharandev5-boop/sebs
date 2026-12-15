import { ArrowUpRight } from 'lucide-react';
import '@/app/homepage.css';
import {
  capabilities,
  homepageServiceRows,
  projects,
  technologies,
} from '@/config/homepage-content.mjs';
import { ProjectVisual } from './ProjectVisual';
import { ScrollReveal } from './ScrollReveal';

function SectionLabel({ children }: { children: string }) {
  return <p className="editorial-label">{children}</p>;
}

export function CompanySection() {
  return (
    <section className="company-section" id="about" aria-labelledby="company-heading">
      <div className="section-shell company-section__inner">
        <ScrollReveal>
          <SectionLabel>The company</SectionLabel>
          <h2 className="editorial-heading company-section__heading" id="company-heading">
            We&apos;re a technology company for businesses ready to build what&apos;s next.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1} className="company-section__aside">
          <p>
            From intelligent software and digital experiences to AI automation and enterprise infrastructure, we turn ambitious ideas into technology that makes a difference.
          </p>
          <a className="editorial-button" href="#footer">
            About SEBS Labs
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section className="work-section" id="work" aria-labelledby="work-heading">
      <div className="section-shell">
        <div className="section-heading-row">
          <ScrollReveal>
            <h2 className="editorial-heading" id="work-heading">Selected work</h2>
          </ScrollReveal>
          <a className="editorial-button" href="#project-concepts">
            All projects
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
          </a>
        </div>
        <div className="project-grid" id="project-concepts">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              delay={(index % 2) * 0.08}
              className={`project project--${project.visual}`}
            >
              <div className="project-visual">
                <ProjectVisual design={project.visual} title={project.name} />
              </div>
              <div className="project__meta">
                <h3>{project.name}</h3>
                <span>{project.category}</span>
              </div>
              <p className="project__description">{project.description}</p>
              <span className="project__concept">{project.label}</span>
            </ScrollReveal>
          ))}
        </div>
        <p className="project-disclaimer">
          Illustrative concept work only. No client names, delivery dates or business results are implied.
        </p>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-heading">
      <div className="section-shell">
        <ScrollReveal>
          <p className="editorial-label services-section__label">What we do</p>
          <h2 className="editorial-heading services-section__heading" id="services-heading">
            What we do best.
          </h2>
        </ScrollReveal>
        <div className="service-list">
          {homepageServiceRows.map((service, index) => (
            <ScrollReveal key={service.number} delay={index * 0.025}>
              <article className="service-row" aria-labelledby={`service-${service.number}-title`}>
                <span className="service-row__number">{service.number}</span>
                <h3 className="service-row__title" id={`service-${service.number}-title`}>
                  {service.title}
                </h3>
                <p className="service-row__description">{service.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee({ items, label, dark = false }: { items: readonly string[]; label: string; dark?: boolean }) {
  const sequence = items.map((item, index) => (
    <span className="marquee__item" key={`${label}-${index}`}>
      {item}<i aria-hidden="true" />
    </span>
  ));
  return (
    <section className={`marquee ${dark ? 'marquee--dark' : ''}`} aria-label={label}>
      <div className="marquee__track">
        <div className="marquee__group">{sequence}</div>
        <div className="marquee__group" aria-hidden="true">{sequence}</div>
      </div>
    </section>
  );
}

export function ServicesMarquee() {
  return (
    <Marquee
      label="SEBS Labs technology capabilities"
      items={['Software', 'Websites', 'Mobile', 'AI', 'Automation', 'Cloud', 'Security', 'Technology']}
    />
  );
}

export function CapabilitiesSection() {
  return (
    <section className="capabilities-section" aria-labelledby="capabilities-heading">
      <div className="section-shell">
        <ScrollReveal>
          <SectionLabel>Built for what&apos;s next</SectionLabel>
          <h2 className="sr-only" id="capabilities-heading">Technology capabilities</h2>
        </ScrollReveal>
        <div className="capability-list">
          {capabilities.map((capability, index) => (
            <ScrollReveal key={capability.title} delay={index * 0.06}>
              <article className="capability-row">
                <h3 className="editorial-heading">{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TechnologySection() {
  return (
    <section className="technology-section" aria-labelledby="technology-heading">
      <div className="section-shell">
        <ScrollReveal>
          <SectionLabel>Our technology</SectionLabel>
          <h2 className="editorial-heading" id="technology-heading">Built with the right tools.</h2>
        </ScrollReveal>
        <Marquee items={technologies} label="Technologies used by SEBS Labs" dark />
        <p className="technology-note">
          Technologies selected to suit the work. Names are used for identification only; no vendor partnerships are implied.
        </p>
      </div>
    </section>
  );
}
