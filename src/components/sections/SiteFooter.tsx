import Image from 'next/image';
import '@/styles/site-footer.css';
import { siteConfig } from '@/config/site';
import { FooterSurface } from './FooterSurface';
import { ScrollReveal } from './ScrollReveal';

const pages = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '#work' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact Us', href: '/contact' },
];

const whatsapp = siteConfig.contact.whatsapp.replace(/\D/g, '');
const socials = [
  {
    label: 'WhatsApp',
    href: whatsapp ? `https://wa.me/${whatsapp}` : '',
    icon: (
      <path d="M12 2a9.7 9.7 0 0 0-8.3 14.7L2 22l5.4-1.6A9.7 9.7 0 1 0 12 2Zm0 17.5a7.8 7.8 0 0 1-4-1.1l-.3-.2-3.2 1 .9-3.1-.2-.4A7.8 7.8 0 1 1 12 19.5Zm4.3-5.8c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3-2.6c-.2-.3.2-.5.5-1 .1-.2.1-.3 0-.4l-.7-1.7c-.1-.4-.3-.4-.5-.4h-.4c-.2 0-.5.1-.7.3-.2.2-.8.7-.8 1.8s.8 2.2.9 2.4c.1.1 1.6 2.4 3.9 3.4 1.5.6 2.1.7 2.8.6.5-.1 1.3-.6 1.5-1.1.2-.5.2-1 .1-1.1l-.4-.3Z" />
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61584487451279',
    icon: <path d="M14 21v-8h2.7l.4-3.1H14v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8v3.1h2.7v8H14Z" />,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/sebslabs_/',
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/sebslabs/',
    icon: <path d="M6.5 9H3.1v12h3.4V9ZM4.8 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm7.6 6H9.1v12h3.4v-6.5c0-1.7.4-2.8 2-2.8 1.5 0 1.8 1.1 1.8 2.8V21h3.5v-7.4c0-3-1.4-4.8-4.2-4.8-1.3 0-2.5.6-3.2 1.6V9Z" />,
  },
];

const policies = [
  { label: 'Privacy Policy', href: process.env.NEXT_PUBLIC_PRIVACY_URL },
  { label: 'Terms and Conditions', href: process.env.NEXT_PUBLIC_TERMS_URL },
];

export function SiteFooter({ homePath = '', topHref = homePath ? '#about-top' : '#home' }: { homePath?: '/' | ''; topHref?: string } = {}) {
  const { email, phone } = siteConfig.contact;

  return (
    <FooterSurface>
      <div className="site-footer__top">
        <nav aria-label="Footer navigation">
          <ul className="site-footer__nav">
            {pages.map(({ label, href }) => (
              <li key={label}><a href={href.startsWith('#') ? `${homePath}${href}` : href}>{label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contact">
          <ul className="site-footer__socials" aria-label="Social media">
            {socials.map(({ label, href, icon }) => {
              const glyph = (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {icon}
                </svg>
              );

              return (
                <li key={label}>
                  {href ? (
                    <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                      {glyph}
                    </a>
                  ) : (
                    <span role="img" aria-label={`${label} unavailable`}>{glyph}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <address className="site-footer__address">
            {email && <a href={`mailto:${email}`}>{email}</a>}
            {phone && <a href={`tel:${phone}`}>{phone}</a>}
            <span>Colombo, Sri Lanka</span>
          </address>
        </div>
      </div>

      <ScrollReveal className="site-footer__brand">
        <a className="site-footer__wordmark" href={topHref} aria-label="SEBS LABS, back to top">
          <Image src="/images/brand/sebs-labs.svg" width={192} height={192} alt="" unoptimized />
          <span data-wordmark="SEBS LABS">SEBS LABS</span>
        </a>
      </ScrollReveal>

      <div className="site-footer__bottom">
        <small>© SEBS (Private) Limited</small>
        <ul className="site-footer__legal" aria-label="Legal">
          {policies.map(({ label, href }) => (
            <li key={label}>{href ? <a href={href}>{label}</a> : <span>{label}</span>}</li>
          ))}
        </ul>
      </div>
    </FooterSurface>
  );
}
