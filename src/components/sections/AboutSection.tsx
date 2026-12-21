import { EditorialReveal } from '@/components/sections/EditorialReveal';
import { Fragment } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BrainCircuit, CodeXml, Server } from 'lucide-react';
import { SectionContainer } from '@/components/ui/SectionContainer';

const statement =
  'SEBS Labs brings together software engineering, artificial intelligence and technology infrastructure to help enterprises solve complex challenges, unlock new opportunities and build a smarter future.';

const words = statement.split(' ');
const icons = new Map([
  ['software', CodeXml],
  ['artificial', BrainCircuit],
  ['technology', Server],
]);

export function AboutSection() {
  return (
    <SectionContainer className="enterprise-about" id="about" label="About SEBS Labs" bg="black">
      <EditorialReveal sectionId="about" />
      <p className="enterprise-about__statement">
        {words.map((word, index) => {
          const Icon = icons.get(word);

          return (
            <Fragment key={index}>
              {index > 0 ? ' ' : null}
              <span className="enterprise-about__word">
                {Icon && (
                  <span className="enterprise-about__icon" data-technology={word} aria-hidden="true">
                    <Icon size="0.55em" strokeWidth={1.7} />
                  </span>
                )}
                {word}
              </span>
            </Fragment>
          );
        })}
      </p>
      <Link className="ds-btn ds-btn--ghost enterprise-about__link" href="/about">
        <span>LEARN MORE ABOUT SEBS LABS</span>
        <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
      </Link>
    </SectionContainer>
  );
}
