import localFont from 'next/font/local';
import { canonicalUrl } from '@/config/seo-origin.mjs';
import { JsonLd, organizationId } from '@/lib/seo/structured-data';
import { LeadershipCard } from './LeadershipCard';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight, BrainCircuit, Cloud, CodeXml, Compass, Handshake, Lightbulb,
  MonitorSmartphone, ShieldCheck, Target, Workflow,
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

const poppins = localFont({
  src: [
    { path: '../fonts/poppins/Poppins-400.woff2', weight: '400' },
    { path: '../fonts/poppins/Poppins-500.woff2', weight: '500' },
  ],
  preload: false,
});

const leaders = [
  { slug: 'achintha-randev', portrait: 'achintha-randev-ceo.webp', name: 'Achintha Randev', role: 'Founder & Chief Executive Officer (CEO)', founder: true },
  { slug: 'kevin-rushdi', portrait: 'kevin-rushdi.webp', name: 'Kevin Rushdi', role: 'Co-founder & Chief Operating Officer (COO)', founder: true },
  { slug: 'udith-sandaruwan', portrait: 'udith-sandaruwan-cto.webp', name: 'Udith Sandaruwan', role: 'Chief Technology Officer (CTO)', founder: false },
].map(person => ({
  ...person,
  image: '/images/leadership/' + person.portrait,
  id: canonicalUrl('/about') + '#' + person.slug,
}));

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
  const graph = [
    {
      '@type': 'Organization',
      '@id': organizationId,
      legalName: 'SEBS (Private) Limited',
      founder: leaders.filter(person => person.founder).map(({ id }) => ({ '@id': id })),
      employee: leaders.map(({ id }) => ({ '@id': id })),
    },
    ...leaders.map(({ id, name, role, image }) => ({
      '@type': 'Person',
      '@id': id,
      name,
      jobTitle: role,
      image: canonicalUrl(image),
      worksFor: { '@id': organizationId },
    })),
  ];

  return (
    <SectionContainer className={poppins.className} labelledBy="about-leadership-heading">
      <JsonLd graph={graph} />
      <ScrollReveal className="about-page__heading about-page__leadership-heading">
        <SectionHeading
          id="about-leadership-heading"
          eyebrow="OUR LEADERSHIP"
          description="The people behind our vision, innovation and technology."
        >
          Meet our leadership.
        </SectionHeading>
      </ScrollReveal>
      <div className="about-page__profiles">
        {leaders.map(({ slug, name, role, image }, index) => (
          <ScrollReveal className="about-page__cell" delay={index * entrance.stagger} key={slug}>
            <LeadershipCard id={slug}>
              <div className="about-page__portrait">
                <Image
                  src={image}
                  alt={`Portrait of ${name}, ${role}`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1280px) 33vw, 384px"
                />
              </div>
              <div className="about-page__profile-caption">
                <h3 className="type-card">{name}</h3>
                <p className="type-description">{role}</p>
              </div>
            </LeadershipCard>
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
