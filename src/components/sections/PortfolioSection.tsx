import '@/styles/portfolio.css';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { portfolioProjects } from '@/config/portfolio';
import { entrance } from '@/config/motion';
import { PortfolioCarousel } from './PortfolioCarousel';
import { ProjectCard } from './ProjectCard';
import { ScrollReveal } from './ScrollReveal';

export function PortfolioSection() {
  return (
    <section className="portfolio section-container" id="work" aria-labelledby="portfolio-heading">
      <ScrollReveal className="enterprise-shell portfolio__header">
        <SectionHeading id="portfolio-heading" description="A selection of digital solutions designed to solve real business challenges.">
          Selected Work.
        </SectionHeading>
      </ScrollReveal>
      <PortfolioCarousel count={portfolioProjects.length}>
        {portfolioProjects.map((project, index) => (
          <li className="portfolio__slide" key={project.id}>
            <ScrollReveal className="portfolio__reveal" delay={index * entrance.stagger}>
              <ProjectCard project={project} />
            </ScrollReveal>
          </li>
        ))}
      </PortfolioCarousel>
    </section>
  );
}
