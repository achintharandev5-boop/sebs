import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight, BrainCircuit, Cloud, CodeXml, Compass, Handshake, Lightbulb,
  MonitorSmartphone, ShieldCheck, Target, UserRound, Workflow,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { MotionSection } from '@/components/sections/MotionSection';
import { ScrollReveal } from '@/components/sections/ScrollReveal';
import { entrance } from '@/config/motion';
import { AboutMap } from './AboutMap';

const direction = [
  { title: 'Our Vision', copy: 'To shape a smarter, more connected future through meaningful technology and continuous innovation.', Icon: Compass },
  { title: 'Our Mission', copy: 'To empower businesses with intelligent, reliable and scalable technology that solves real-world challenges.', Icon: Target },
];

const values = [
  { title: 'Innovation', copy: 'Continuously exploring better ways to solve challenges.', Icon: Lightbulb },
  { title: 'Excellence', copy: 'Delivering thoughtful, reliable and high-quality technology.', Icon: Target },
  { title: 'Integrity', copy: 'Building relationships through transparency and accountability.', Icon: ShieldCheck },
  { title: 'Collaboration', copy: 'Working together to achieve meaningful outcomes.', Icon: Handshake },
];

const capabilities = [
  { title: 'Software Engineering', href: '/services#software-engineering', Icon: CodeXml },
  { title: 'Digital Experiences', href: '/services#digital-experiences', Icon: MonitorSmartphone },
  { title: 'Artificial Intelligence', href: '/services#artificial-intelligence', Icon: BrainCircuit },
  { title: 'Cloud & Infrastructure', href: '/services#infrastructure-security-consulting', Icon: Cloud },
  { title: 'Cybersecurity', href: '/services/cybersecurity', Icon: ShieldCheck },
  { title: 'Technology Consulting', href: '/services/technology-consulting', Icon: Workflow },
];

const leaders: readonly { name: string; role: string; image?: string; linkedin?: string }[] = [
  { name: 'Achintha Randev', role: 'Founder & CEO' },
  { name: 'Kevin Rushdi', role: 'Co-founder & COO' },
];

export function VisionAndMission() {
  return (
    <SectionContainer id="vision-and-mission" label="Vision and mission">
      <div className="about-page__pair">
        {direction.map(({ title, copy, Icon }, index) => (
          <ScrollReveal className="about-page__cell" delay={index * entrance.stagger} key={title}>
            <Card className="about-page__value about-page__direction">
              <Icon className="about-page__feature-icon" aria-hidden="true" strokeWidth={1.75} />
              <h2 className="type-card">{title}</h2>
              <p className="type-description">{copy}</p>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionContainer>
  );
}

export function CoreValues() {
  return (
    <SectionContainer labelledBy="about-values-heading">
      <ScrollReveal className="about-page__heading">
        <SectionHeading id="about-values-heading">What drives us.</SectionHeading>
      </ScrollReveal>
      <div className="about-page__values">
        {values.map(({ title, copy, Icon }, index) => (
          <ScrollReveal className="about-page__cell" delay={index * entrance.stagger} key={title}>
            <Card className="about-page__value">
              <Icon className="about-page__icon" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="type-card">{title}</h3>
              <p className="type-description">{copy}</p>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionContainer>
  );
}

export function Capabilities() {
  return (
    <SectionContainer labelledBy="about-capabilities-heading">
      <ScrollReveal className="about-page__heading">
        <SectionHeading id="about-capabilities-heading">Technology. Without limits.</SectionHeading>
      </ScrollReveal>
      <ul className="about-page__capabilities" role="list">
        {capabilities.map(({ title, href, Icon }, index) => (
          <li key={title}>
            <ScrollReveal delay={(index % 3) * entrance.stagger}>
              <Link className="about-page__capability" href={href}>
                <Icon className="about-page__icon" aria-hidden="true" strokeWidth={1.75} />
                <span>{title}</span>
                <ArrowUpRight className="about-page__arrow" aria-hidden="true" strokeWidth={1.75} />
              </Link>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}

export function Leadership() {
  return (
    <SectionContainer labelledBy="about-leadership-heading">
      <ScrollReveal className="about-page__heading">
        <SectionHeading id="about-leadership-heading" description="The people behind our vision.">
          Meet our leadership.
        </SectionHeading>
      </ScrollReveal>
      <div className="about-page__pair about-page__profiles">
        {leaders.map(({ name, role, image, linkedin }, index) => (
          <ScrollReveal className="about-page__cell" delay={index * entrance.stagger} key={name}>
            <Card className="about-page__profile">
              <div className="about-page__portrait">
                {image ? (
                  <Image src={image} alt="" fill sizes="(max-width: 640px) 90vw, 448px" />
                ) : (
                  <UserRound className="about-page__placeholder" aria-hidden="true" strokeWidth={1} />
                )}
              </div>
              <div className="about-page__profile-caption">
                <div>
                  <h3 className="type-card">{name}</h3>
                  <p className="type-description">{role}</p>
                </div>
                {linkedin && (
                  <Button href={linkedin} variant="icon" aria-label={`${name} on LinkedIn`}>
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6.5 9H3.1v12h3.4V9ZM4.8 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm7.6 6H9.1v12h3.4v-6.5c0-1.7.4-2.8 2-2.8 1.5 0 1.8 1.1 1.8 2.8V21h3.5v-7.4c0-3-1.4-4.8-4.2-4.8-1.3 0-2.5.6-3.2 1.6V9Z" />
                    </svg>
                  </Button>
                )}
              </div>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </SectionContainer>
  );
}

export function GlobalPresence() {
  return (
    <MotionSection className="section-container about-page__global" aria-labelledby="about-global-heading">
      <div className="enterprise-shell">
        <ScrollReveal className="about-page__heading">
          <SectionHeading
            id="about-global-heading"
            description="From Sri Lanka to the world, we aim to help businesses embrace technology and unlock new opportunities."
          >
            Built locally. Thinking globally.
          </SectionHeading>
        </ScrollReveal>
        <ScrollReveal delay={entrance.stagger}>
          <AboutMap />
        </ScrollReveal>
      </div>
    </MotionSection>
  );
}

export function CareersCallout() {
  return (
    <SectionContainer className="about-page__careers" labelledBy="about-careers-heading">
      <ScrollReveal>
        <Card className="about-page__careers-card">
          <SectionHeading
            id="about-careers-heading"
            description="Explore opportunities to create meaningful technology alongside an ambitious team."
          >
            Build the future with us.
          </SectionHeading>
          <Button href="/careers" variant="secondary">
            Explore Careers
            <ArrowUpRight aria-hidden="true" strokeWidth={1.75} />
          </Button>
        </Card>
      </ScrollReveal>
    </SectionContainer>
  );
}
