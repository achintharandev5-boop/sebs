import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import type { PortfolioProject } from '@/config/portfolio';
import { ProjectDetails } from './ProjectDetails';

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const { id, name, classification, category, description, summary, image, details, highlights } = project;

  return (
    <Card className="portfolio-card" aria-labelledby={`portfolio-project-${id}`}>
      <div className="portfolio-card__image">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 88vw, (max-width: 1199px) 48vw, 460px"
          draggable={false}
        />
      </div>
      <div className="portfolio-card__body">
        <div className="portfolio-card__heading">
          <h3 className="type-card" id={`portfolio-project-${id}`}>{name}</h3>
          <ProjectDetails name={name}>
            <p className="type-small portfolio-dialog__category">{category}{classification && ` · ${classification}`}</p>
            <p className="type-description">{description}</p>
            <ul className="portfolio-dialog__highlights" role="list">
              {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            {details && <p className="type-small portfolio-dialog__category">{details}</p>}
          </ProjectDetails>
        </div>
        <p className="portfolio-card__category type-small">{category}</p>
        <p className="portfolio-card__description type-description">{summary ?? description}</p>
      </div>
    </Card>
  );
}
