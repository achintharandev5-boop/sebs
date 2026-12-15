import { WordReveal } from './WordReveal';
import '@/styles/consultation.css';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { entrance } from '@/config/motion';
import { ConsultationButton } from './ConsultationButton';
import { MotionSection } from './MotionSection';
import { ScrollReveal } from './ScrollReveal';

export function ConsultationSection() {
  return (
    <MotionSection className="consultation-section" id="consultation" aria-labelledby="consultation-heading">
      <div className="enterprise-shell consultation-section__panel">
        <ScrollReveal>
          <SectionHeading id="consultation-heading"><WordReveal text="Let's build what's next." /></SectionHeading>
        </ScrollReveal>
        <ScrollReveal delay={entrance.stagger}>
          <p className="type-description consultation-section__description">
            Turn your business challenges into powerful technology solutions.
          </p>
        </ScrollReveal>
        <ScrollReveal className="consultation-section__action" delay={4 * entrance.stagger}>
          <ConsultationButton />
          <p className="type-small consultation-section__support">Let&apos;s talk about your next project.</p>
        </ScrollReveal>
      </div>
    </MotionSection>
  );
}
