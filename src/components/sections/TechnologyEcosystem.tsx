import Image from 'next/image';
import { MotionSection } from './MotionSection';
import { ScrollReveal } from './ScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EcosystemMarquee as AnimatedMarquee } from './EcosystemMarquee';
import '@/styles/technology-ecosystem.css';

const rows = [
  [['odoo', 'Odoo'], ['snowflake', 'Snowflake'], ['n8n', 'n8n'], ['langchain', 'LangChain', 'svg'],
    ['google-cloud', 'Google Cloud'], ['grandstream', 'Grandstream'], ['hpe', 'Hewlett Packard Enterprise (HPE)', 'svg'],
    ['dell', 'Dell Technologies'], ['aruba', 'HPE Aruba Networking'], ['ezviz', 'EZVIZ'], ['cisco', 'Cisco']],
  [['huawei', 'Huawei'], ['microsoft', 'Microsoft'], ['dahua', 'Dahua Technology'],
    ['aws', 'Amazon Web Services (AWS)', 'svg'], ['red-hat', 'Red Hat'], ['openai', 'OpenAI', 'svg'],
    ['hp', 'HP'], ['sophos', 'Sophos'], ['hikvision', 'Hikvision', 'svg'], ['fortinet', 'Fortinet']],
] as const;

export function TechnologyEcosystem() {
  return (
    <MotionSection className="section-container technology-ecosystem" id="technology-ecosystem" aria-labelledby="technology-heading">
      <div className="enterprise-shell">
        <ScrollReveal>
          <SectionHeading id="technology-heading" eyebrow="OUR TECHNOLOGY ECOSYSTEM"
            description="We leverage leading technologies to engineer intelligent, secure and scalable business solutions.">
            Built with leading technology.
          </SectionHeading>
        </ScrollReveal>
        <ScrollReveal className="technology-ecosystem__art" delay={0.1}>
          <AnimatedMarquee>
            {rows.map((row, index) => (
              <div key={row[0][0]} className="technology-ecosystem__row" role="group"
                aria-label={index === 0 ? 'Technology logos, first row' : 'Technology logos, second row'}>
                <div className="technology-ecosystem__track">
                  {[false, true].map(duplicate => (
                    <ul className="technology-ecosystem__logos" aria-hidden={duplicate || undefined} key={String(duplicate)} role="list">
                      {row.map(([id, name, format = 'webp']) => (
                        <li key={id} data-logo={id}>
                          <span className="technology-ecosystem__mark">
                            <Image unoptimized src={`/images/ecosystem/${id}.${format}`} alt={duplicate ? '' : `${name} logo`} width={240} height={88} />
                            {id === 'odoo' && <Image unoptimized className="technology-ecosystem__color"
                              src="/images/ecosystem/odoo-color.webp" alt="" width={240} height={88} />}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            ))}
          </AnimatedMarquee>
        </ScrollReveal>
      </div>
    </MotionSection>
  );
}
