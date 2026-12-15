import { EditorialReveal } from '@/components/sections/EditorialReveal';
import { Fragment } from 'react';
import { BrainCircuit, CodeXml, Server } from 'lucide-react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { ScrollReveal } from '@/components/sections/ScrollReveal';

const words = 'SEBS Labs brings together software engineering, artificial intelligence and technology infrastructure to help businesses transform, innovate and grow.'.split(' ');
const icons = new Map([
  ['software', CodeXml],
  ['artificial', BrainCircuit],
  ['technology', Server],
]);

export function AboutIntro() {
  return (
    <SectionContainer className="about-page__intro" id="who-we-are" label="Who we are" bg="black">
      <EditorialReveal sectionId="who-we-are" />
      <p className="enterprise-about__statement">
        {words.map((word, index) => {
          const Icon = icons.get(word);
          return (
            <Fragment key={index}>
              {index > 0 ? ' ' : null}
              <span className="enterprise-about__word">
                {Icon && (
                  <span className="enterprise-about__icon" data-technology={word} aria-hidden="true">
                    <Icon size="0.55em" strokeWidth={1.75} />
                  </span>
                )}
                {word}
              </span>
            </Fragment>
          );
        })}
      </p>
      <ScrollReveal delay={0.1}>
        <p className="type-description about-page__intro-description">
          Based in Sri Lanka, SEBS Labs is a technology company focused on building intelligent software, digital experiences and dependable technology solutions for businesses locally and internationally.
        </p>
      </ScrollReveal>
    </SectionContainer>
  );
}
