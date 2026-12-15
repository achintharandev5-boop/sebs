import Image from 'next/image';
import '@/styles/selected-work.css';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { selectedWorkItems } from '@/config/homepage-redesign';
import { ScrollReveal } from './ScrollReveal';
import { ProjectVisual } from './ProjectVisual';

const projects = selectedWorkItems.slice(0, 4);

export function SelectedWorkSection() {
  return (
    <section className="work-v4" id="work" aria-labelledby="work-heading">
      <div className="enterprise-shell">
        <header className="work-v4__header">
          <div className="work-v4__heading">
            <h2 id="work-heading">Selected Work.</h2>
            <span className="work-v4__count" aria-label={`${projects.length} projects`}>
              {String(projects.length).padStart(2, '0')}
            </span>
          </div>
          <p>A selection of our work, built to solve real business challenges.</p>
        </header>

        <div className="work-v4__grid" id="project-concepts">
          {projects.map((item, index) => {
            const titleId = `work-title-${item.id}`;

            return (
              <ScrollReveal key={item.id} className="work-v4__cell" delay={(index % 2) * 0.1}>
                <article className="work-v4__card" aria-labelledby={titleId}>
                  <div className="work-v4__visual">
                    {item.image ? (
                      <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 640px) 94vw, 46vw" />
                    ) : (
                      <ProjectVisual design={item.visual} title={item.name} />
                    )}
                  </div>
                  <div className="work-v4__caption">
                    <span className="work-v4__index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 id={titleId}>{item.name}</h3>
                      {item.classification === 'Concept project' && (
                        <p className="work-v4__classification">{item.classification}</p>
                      )}
                    </div>
                    {item.year && <time dateTime={String(item.year)}>{item.year}</time>}
                    <a className="work-v4__arrow" href={item.actionHref} aria-label={`${item.actionLabel}: ${item.name}`}>
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <a className="work-v4__all" href="#project-concepts">
          View All Work
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
