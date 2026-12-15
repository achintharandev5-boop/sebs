import { ArrowUpRight } from 'lucide-react';
import '@/styles/homepage-checkpoint-b.css';
import { industries } from '@/config/homepage-checkpoint-b';
import { ScrollReveal } from './ScrollReveal';

type IndustryId = (typeof industries)[number]['id'];

function IndustryArtwork({ industry }: { industry: IndustryId }) {
  switch (industry) {
    case 'banking-finance':
      return (
        <svg viewBox="0 0 360 250" aria-hidden="true">
          <rect x="14" y="18" width="332" height="214" rx="15" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".16" />
          <rect x="30" y="34" width="300" height="24" rx="6" fill="#111111" />
          <circle cx="45" cy="46" r="3" fill="#2563FF" />
          <path d="M59 46h72M149 46h38M289 46h25" stroke="#EEF3FF" strokeOpacity=".48" strokeWidth="3" strokeLinecap="round" />
          <rect x="31" y="72" width="77" height="143" rx="7" fill="#111111" />
          <path d="M45 89h46M45 101h33M45 127h48M45 139h36M45 165h48M45 177h30" stroke="#EEF3FF" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
          <rect x="122" y="72" width="192" height="64" rx="8" fill="#111111" />
          <path d="M139 119l28-20 23 10 29-20 25 12 27-16" fill="none" stroke="#2563FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M139 126h157" stroke="#EEF3FF" strokeOpacity=".12" />
          <rect x="122" y="148" width="117" height="66" rx="8" fill="#111111" />
          <path d="M140 196v-18M161 196v-31M182 196v-24M203 196v-39M224 196v-14" stroke="#2563FF" strokeWidth="8" strokeLinecap="round" />
          <rect x="250" y="148" width="64" height="66" rx="8" fill="#111111" />
          <circle cx="282" cy="177" r="17" fill="none" stroke="#EEF3FF" strokeOpacity=".22" strokeWidth="7" />
          <path d="M282 160a17 17 0 0 1 16 22" fill="none" stroke="#2563FF" strokeWidth="7" strokeLinecap="round" />
          <path d="M267 200h30" stroke="#EEF3FF" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'healthcare':
      return (
        <svg viewBox="0 0 360 250" aria-hidden="true">
          <rect x="18" y="17" width="324" height="216" rx="16" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".16" />
          <rect x="33" y="32" width="294" height="28" rx="7" fill="#111111" />
          <circle cx="49" cy="46" r="4" fill="#2563FF" />
          <path d="M65 46h81M290 46h20" stroke="#EEF3FF" strokeOpacity=".42" strokeWidth="3" strokeLinecap="round" />
          <rect x="34" y="74" width="86" height="142" rx="9" fill="#111111" />
          <circle cx="77" cy="106" r="19" fill="#050B19" stroke="#2563FF" strokeOpacity=".8" strokeWidth="2" />
          <path d="M52 157c4-17 16-25 25-25s22 8 26 25M53 179h48M53 192h35" fill="none" stroke="#EEF3FF" strokeOpacity=".48" strokeWidth="4" strokeLinecap="round" />
          <rect x="135" y="74" width="192" height="71" rx="9" fill="#111111" />
          <path d="M148 110h20l9-15 12 31 12-22h17l8-12 11 18h17l9-11 13 14h26" fill="none" stroke="#2563FF" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M148 128h163" stroke="#EEF3FF" strokeOpacity=".12" />
          <rect x="135" y="157" width="89" height="59" rx="8" fill="#111111" />
          <path d="M150 177h59M150 189h43M150 202h52" stroke="#EEF3FF" strokeOpacity=".42" strokeWidth="3" strokeLinecap="round" />
          <rect x="236" y="157" width="91" height="59" rx="8" fill="#111111" />
          <path d="M276 168v37M258 186h37" stroke="#2563FF" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case 'logistics':
      return (
        <svg viewBox="0 0 360 250" aria-hidden="true">
          <rect x="14" y="18" width="332" height="214" rx="15" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".16" />
          <rect x="29" y="33" width="302" height="27" rx="7" fill="#111111" />
          <path d="M44 46h78M284 46h31" stroke="#EEF3FF" strokeOpacity=".42" strokeWidth="3" strokeLinecap="round" />
          <rect x="30" y="74" width="204" height="142" rx="9" fill="#111111" />
          <path d="M43 95h178M43 119h178M43 143h178M43 167h178M43 191h178M66 83v122M100 83v122M134 83v122M168 83v122M202 83v122" stroke="#EEF3FF" strokeOpacity=".08" />
          <path d="M51 185c22-5 24-36 49-41 28-5 29 28 54 19 23-8 22-38 49-43" fill="none" stroke="#2563FF" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 0" />
          <circle cx="51" cy="185" r="7" fill="#2563FF" stroke="#EEF3FF" strokeWidth="2" />
          <circle cx="203" cy="120" r="7" fill="#2563FF" stroke="#EEF3FF" strokeWidth="2" />
          <path d="M191 108l12 12 12-12" fill="none" stroke="#EEF3FF" strokeWidth="2" />
          <rect x="249" y="74" width="81" height="142" rx="9" fill="#111111" />
          <rect x="260" y="87" width="59" height="35" rx="5" fill="#050B19" />
          <path d="M269 107h40M269 98h24" stroke="#2563FF" strokeWidth="3" strokeLinecap="round" />
          <path d="M261 139h56M261 154h43M261 176h56M261 191h37" stroke="#EEF3FF" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
          <circle cx="270" cy="206" r="3" fill="#2563FF" />
          <circle cx="288" cy="206" r="3" fill="#EEF3FF" fillOpacity=".55" />
        </svg>
      );
    case 'manufacturing':
      return (
        <svg viewBox="0 0 360 250" aria-hidden="true">
          <rect x="16" y="18" width="328" height="214" rx="15" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".16" />
          <rect x="32" y="33" width="296" height="28" rx="7" fill="#111111" />
          <path d="M48 47h70M285 47h26" stroke="#EEF3FF" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
          <rect x="32" y="75" width="177" height="78" rx="9" fill="#111111" />
          <path d="M47 135l27-23 27 9 28-28 25 13 34-18" fill="none" stroke="#2563FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M47 143h146" stroke="#EEF3FF" strokeOpacity=".16" />
          <rect x="220" y="75" width="108" height="78" rx="9" fill="#111111" />
          <circle cx="273" cy="111" r="24" fill="none" stroke="#EEF3FF" strokeOpacity=".16" strokeWidth="7" />
          <circle cx="273" cy="111" r="24" fill="none" stroke="#2563FF" strokeWidth="7" strokeDasharray="91 60" transform="rotate(-90 273 111)" />
          <path d="M260 141h27" stroke="#EEF3FF" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
          <rect x="32" y="166" width="296" height="49" rx="8" fill="#111111" />
          <path d="M44 190h266" stroke="#EEF3FF" strokeOpacity=".26" strokeWidth="2" />
          <path d="M64 174v28M115 174v28M166 174v28M217 174v28M268 174v28" stroke="#EEF3FF" strokeOpacity=".3" strokeWidth="2" />
          <rect x="52" y="181" width="25" height="18" rx="3" fill="#2563FF" />
          <rect x="142" y="181" width="25" height="18" rx="3" fill="#2563FF" fillOpacity=".55" />
          <rect x="231" y="181" width="25" height="18" rx="3" fill="#2563FF" fillOpacity=".8" />
        </svg>
      );
    case 'government':
      return (
        <svg viewBox="0 0 360 250" aria-hidden="true">
          <rect x="19" y="18" width="322" height="214" rx="15" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".16" />
          <rect x="34" y="33" width="292" height="27" rx="7" fill="#111111" />
          <path d="M50 46h93M289 46h22" stroke="#EEF3FF" strokeOpacity=".44" strokeWidth="3" strokeLinecap="round" />
          <rect x="35" y="75" width="132" height="141" rx="9" fill="#111111" />
          <path d="M52 98h95M52 113h73M52 138h95M52 153h84M52 178h95M52 193h62" stroke="#EEF3FF" strokeOpacity=".42" strokeWidth="4" strokeLinecap="round" />
          <rect x="181" y="75" width="145" height="75" rx="9" fill="#111111" />
          <path d="M199 96h81M199 111h107M199 126h71" stroke="#EEF3FF" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" />
          <rect x="181" y="163" width="145" height="53" rx="9" fill="#111111" />
          <path d="M202 177l18-7 18 7v12c0 12-9 19-18 23-9-4-18-11-18-23z" fill="#050B19" stroke="#2563FF" strokeWidth="2" />
          <path d="M213 188l5 5 9-11" fill="none" stroke="#EEF3FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M249 180h57M249 193h47M249 205h54" stroke="#EEF3FF" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'education':
      return (
        <svg viewBox="0 0 360 250" aria-hidden="true">
          <rect x="17" y="18" width="326" height="214" rx="15" fill="#050B19" stroke="#EEF3FF" strokeOpacity=".16" />
          <rect x="33" y="33" width="294" height="27" rx="7" fill="#111111" />
          <circle cx="49" cy="46" r="4" fill="#2563FF" />
          <path d="M65 46h72M287 46h25" stroke="#EEF3FF" strokeOpacity=".42" strokeWidth="3" strokeLinecap="round" />
          <rect x="33" y="75" width="190" height="140" rx="9" fill="#111111" />
          <rect x="47" y="89" width="162" height="72" rx="7" fill="#050B19" />
          <path d="M62 145l34-34 25 21 24-15 40 25" fill="none" stroke="#2563FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="97" cy="111" r="4" fill="#EEF3FF" />
          <circle cx="145" cy="117" r="4" fill="#EEF3FF" />
          <path d="M48 177h143M48 190h113M48 202h85" stroke="#EEF3FF" strokeOpacity=".42" strokeWidth="3" strokeLinecap="round" />
          <rect x="236" y="75" width="91" height="65" rx="8" fill="#111111" />
          <path d="M252 92h59M252 106h46M252 122h51" stroke="#EEF3FF" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" />
          <rect x="236" y="151" width="91" height="64" rx="8" fill="#111111" />
          <path d="M250 192v-14M266 192v-25M282 192v-19M298 192v-33M314 192v-9" stroke="#2563FF" strokeWidth="6" strokeLinecap="round" />
          <path d="M249 202h68" stroke="#EEF3FF" strokeOpacity=".2" />
        </svg>
      );
  }
}

export function IndustriesSection() {
  return (
    <section
      className="industries-b"
      id="industries"
      aria-labelledby="industries-heading"
    >
      <div className="section-shell">
        <header className="industries-b__header">
          <div>
            <p className="editorial-label">Industries we serve</p>
            <h2 className="editorial-heading" id="industries-heading">
              Technology for every industry.
            </h2>
          </div>
          <p className="industries-b__intro">
            We engineer intelligent solutions around the unique challenges of
            modern industries.
          </p>
        </header>

        <div className="industries-b__grid">
          {industries.map((industry, index) => (
            <ScrollReveal
              key={industry.id}
              delay={(index % 3) * 0.06}
              className={`industries-b__item industries-b__item--${industry.id}`}
            >
              <article className="industries-b__card">
                <div className="industries-b__copy">
                  <p className="industries-b__index">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3>{industry.title}</h3>
                  <p className="industries-b__description">
                    {industry.description}
                  </p>
                  <ul>
                    {industry.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                  <a
                    className="industries-b__action"
                    href="#consultation"
                    aria-label={`${industry.action} with SEBS Labs`}
                  >
                    {industry.action}
                    <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} />
                  </a>
                </div>
                <div className="industries-b__art">
                  <IndustryArtwork industry={industry.id} />
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
        <p className="industries-b__note">
          These are solution capabilities, not claims of completed industry
          projects.
        </p>
      </div>
    </section>
  );
}
