import Image from 'next/image';
import '@/styles/homepage-checkpoint-b.css';
import { TechnologyNetwork } from './TechnologyNetwork';
import { ScrollReveal } from './ScrollReveal';
import { technologyGroups } from '@/config/homepage-checkpoint-b';

function TechnologyTrack({
  group,
  direction,
}: {
  group: (typeof technologyGroups)[number];
  direction: 'forward' | 'reverse';
}) {
  return (
    <div
      className={`technology-b__track technology-b__track--${direction}`}
      role="group"
      aria-label={`${group.title} technologies`}
    >
      {[0, 1].map((copy) => (
        <ul
          className="technology-b__logos"
          key={`${group.id}-${copy}`}
          aria-hidden={copy === 1}
        >
          {group.technologies.map((technology) => (
            <li
              className="technology-b__logo"
              key={`${group.id}-${copy}-${technology.name}`}
            >
              <Image
                className="technology-b__logo-image"
                src={`/images/technology/${technology.logo}`}
                width={30}
                height={30}
                alt=""
                aria-hidden="true"
                unoptimized
                loading="lazy"
              />
              <span>{technology.name}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function TechnologyEcosystemSection() {
  return (
    <section
      className="technology-b"
      id="technology"
      aria-labelledby="technology-b-heading"
    >
      <div className="section-shell">
        <header className="technology-b__header">
          <div>
            <p className="editorial-label">Our technology ecosystem</p>
            <h2 className="editorial-heading" id="technology-b-heading">
              Built with the right technology.
            </h2>
          </div>
          <p>
            Modern tools, proven engineering practices and scalable
            architectures power everything we build.
          </p>
        </header>

        <ScrollReveal className="technology-b__network-reveal">
          <TechnologyNetwork />
          <p className="technology-b__network-note">
            Connected capabilities. Thoughtful choices. Technology selected
            around the work.
          </p>
        </ScrollReveal>

        <div className="technology-b__groups">
          {technologyGroups.map((group, index) => (
            <section
              className="technology-b__group"
              key={group.id}
              aria-labelledby={`technology-group-${group.id}`}
            >
              <h3 id={`technology-group-${group.id}`}>{group.title}</h3>
              <TechnologyTrack
                group={group}
                direction={index % 2 === 0 ? 'forward' : 'reverse'}
              />
            </section>
          ))}
        </div>
        <p className="technology-b__note">
          Technology names and marks are shown for identification. Their
          inclusion does not imply official partnerships or certifications.
          Tools are selected to suit each project.
        </p>
      </div>
    </section>
  );
}
