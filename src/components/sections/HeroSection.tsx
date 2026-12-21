import { WordReveal } from './WordReveal';
import Image from 'next/image';
import localFont from 'next/font/local';
import { ArrowUpRight } from 'lucide-react';
import { EnterpriseCta } from '@/components/ui/EnterpriseCta';
import { MotionSection } from './MotionSection';
import { HeroMarquee } from './HeroMarquee';

const poppins = localFont({
  src: [
    { path: '../../app/fonts/poppins/Poppins-400.woff2', weight: '400' },
    { path: '../../app/fonts/poppins/Poppins-500.woff2', weight: '500' },
  ],
});

export const heroHeadline = 'Technology drives growth';

const technologies = [
  ['Next.js', 'technology/nextjs.svg', true],
  ['React', 'technology/react.svg', true],
  ['TypeScript', 'technology/typescript.svg', true],
  ['Node.js', 'technology/nodejs.svg', true],
  ['Tailwind CSS', 'technology/tailwindcss.svg', true],
  ['Odoo', 'ecosystem/odoo-color.webp', false, 82],
  ['n8n', 'technology/n8n.svg', true],
  ['Google Cloud', 'ecosystem/google-cloud.webp', true],
  ['Microsoft', 'ecosystem/microsoft.webp'],
  ['Microsoft Azure', 'technology/microsoft-azure.svg', true],
  ['Amazon Web Services (AWS)', 'ecosystem/aws.svg', false, 46],
  ['OpenAI', 'ecosystem/openai.svg', false, 63],
  ['LangChain', 'ecosystem/langchain.svg'],
  ['Snowflake', 'ecosystem/snowflake.webp', false, 110],
  ['HPE', 'ecosystem/hpe.svg'],
  ['HPE Aruba Networking', 'ecosystem/aruba.webp'],
  ['Dell Technologies', 'ecosystem/dell.webp'],
  ['Cisco', 'ecosystem/cisco.webp', false, 53],
  ['Grandstream', 'ecosystem/grandstream.webp'],
  ['Huawei', 'ecosystem/huawei.webp'],
  ['Red Hat', 'ecosystem/red-hat.webp'],
  ['HP', 'ecosystem/hp.webp', false, 28],
  ['Sophos', 'ecosystem/sophos.webp'],
  ['Fortinet', 'ecosystem/fortinet.webp'],
  ['Dahua Technology', 'ecosystem/dahua.webp', false, 101],
  ['EZVIZ', 'ecosystem/ezviz.webp', false, 110],
  ['Hikvision', 'ecosystem/hikvision.svg'],
] as const;

export function HeroSection() {
  return (
    <MotionSection className="enterprise-hero" id="home" aria-labelledby="hero-title">
      <header className="enterprise-shell enterprise-hero__content">
        <p className="enterprise-eyebrow enterprise-hero__eyebrow">YOUR TECHNOLOGY PARTNER</p>
        <h1 className={`type-hero enterprise-hero__title ${poppins.className}`} id="hero-title" aria-describedby="hero-description">
          <WordReveal text={heroHeadline} suffix={<span>.</span>} />
        </h1>
        <p id="hero-description" className={`type-description enterprise-hero__description ${poppins.className}`}>
          Intelligent software, AI and infrastructure for every business.
        </p>
        <div className="enterprise-hero__actions">
          <EnterpriseCta href="/contact" measure="build_with_us">
            Build With Us
            <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
          </EnterpriseCta>
          <EnterpriseCta href="#services" variant="secondary">
            Explore Services
            <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
          </EnterpriseCta>
        </div>
        <HeroMarquee>
          <div className="enterprise-hero__technology-track">
            {[false, true].map((duplicate) => (
              <ul
                className="enterprise-hero__technology-list"
                key={String(duplicate)}
                aria-hidden={duplicate || undefined}
              >
                {technologies.map(([name, logo, showLabel, width = 116]) => (
                  <li key={name}>
                    <Image
                      unoptimized
                      src={`/images/${logo}`}
                      width={showLabel ? 22 : width}
                      height={showLabel ? 22 : 28}
                      alt={duplicate ? '' : `${name} logo`}
                    />
                    {showLabel && <span aria-hidden="true">{name}</span>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </HeroMarquee>
      </header>
    </MotionSection>
  );
}
