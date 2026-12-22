import Image from 'next/image';
import Link from 'next/link';
import '@/styles/site-footer.css';
import { siteConfig } from '@/config/site';
import { FooterSurface, VerificationLogo } from './FooterSurface';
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
const message = encodeURIComponent("Hi SEBS LABS, I'd like to discuss your technology services.");
const socials = [
  {
    label: 'WhatsApp',
    href: whatsapp ? `https://wa.me/${whatsapp}?text=${message}` : '',
    icon: (
      <path d="M12 2a9.7 9.7 0 0 0-8.3 14.7L2 22l5.4-1.6A9.7 9.7 0 1 0 12 2Zm0 17.5a7.8 7.8 0 0 1-4-1.1l-.3-.2-3.2 1 .9-3.1-.2-.4A7.8 7.8 0 1 1 12 19.5Zm4.3-5.8c-.2-.1-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3-2.6c-.2-.3.2-.5.5-1 .1-.2.1-.3 0-.4l-.7-1.7c-.1-.4-.3-.4-.5-.4h-.4c-.2 0-.5.1-.7.3-.2.2-.8.7-.8 1.8s.8 2.2.9 2.4c.1.1 1.6 2.4 3.9 3.4 1.5.6 2.1.7 2.8.6.5-.1 1.3-.6 1.5-1.1.2-.5.2-1 .1-1.1l-.4-.3Z" />
    ),
  },
  {
    label: 'Facebook',
    href: siteConfig.social.facebook,
    icon: <path d="M14 21v-8h2.7l.4-3.1H14v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8v3.1h2.7v8H14Z" />,
  },
  {
    label: 'Instagram',
    href: siteConfig.social.instagram,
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
    href: siteConfig.social.linkedin,
    icon: <path d="M6.5 9H3.1v12h3.4V9ZM4.8 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm7.6 6H9.1v12h3.4v-6.5c0-1.7.4-2.8 2-2.8 1.5 0 1.8 1.1 1.8 2.8V21h3.5v-7.4c0-3-1.4-4.8-4.2-4.8-1.3 0-2.5.6-3.2 1.6V9Z" />,
  },
  {
    label: 'X',
    href: siteConfig.social.x,
    icon: <path transform="translate(2 2) scale(.83333)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />,
  },
  {
    label: 'TikTok',
    href: '',
    icon: <path transform="translate(2 2) scale(.83333)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />,
  },
];

const policies = [
  { label: 'Privacy Policy', href: process.env.NEXT_PUBLIC_PRIVACY_URL || '/privacy-policy' },
  { label: 'Terms and Conditions', href: process.env.NEXT_PUBLIC_TERMS_URL || '/terms-and-conditions' },
];

export function SiteFooter({ homePath = '', topHref = homePath ? '#about-top' : '#home' }: { homePath?: '/' | ''; topHref?: string } = {}) {
  const { email, phone } = siteConfig.contact;

  return (
    <FooterSurface>
      <div className="site-footer__top">
        <nav aria-label="Footer navigation">
          <ul className="site-footer__nav">
            {pages.map(({ label, href }, index) => (
              <li className="stagger-item" style={{ '--interval': index * 90 + 'ms' } as React.CSSProperties} key={label}>
                {href.startsWith('#') ? (
                  <a href={`${homePath}${href}`}>{label}</a>
                ) : (
                  <Link href={href} prefetch={false}>{label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contact">
          <ul className="site-footer__socials" aria-label="Social media">
            {socials.map(({ label, href, icon }, index) => {
              const glyph = (
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {icon}
                </svg>
              );

              return (
                <li className="stagger-item" style={{ '--interval': index * 90 + 'ms' } as React.CSSProperties} key={label}>
                  {href ? (
                    <a href={href} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
                      {glyph}
                    </a>
                  ) : (
                    <span role="img" aria-label={`${label} unavailable`} title={`${label} unavailable`}>{glyph}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <address className="site-footer__address">
            {email && <a href={`mailto:${email}`}>{email}</a>}
            {phone && <a href={`tel:${phone}`}>{phone}</a>}
            <span className="site-footer__location">
              <svg
                className="site-footer__location-icon"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Colombo, Sri Lanka
            </span>
          </address>
          <a
            className="site-footer__verification"
            href={siteConfig.companyProfile}
            target="_blank"
            rel="noopener"
            data-techbehemoths-verification=""
          >
            <VerificationLogo />
          </a>
        </div>
      </div>

      <ScrollReveal className="site-footer__brand">
        <a className="site-footer__wordmark" href={topHref} aria-label="SEBS LABS, back to top">
          <Image src="/images/brand/sebs-labs.svg" width={192} height={192} alt="" unoptimized />
          <span data-wordmark="SEBS LABS">SEBS LABS</span>
        </a>
      </ScrollReveal>

      <div className="site-footer__bottom">
        <small>
          © {siteConfig.legalName}
          <Image
            src="/images/brand/sri-lanka.svg"
            alt="Sri Lanka"
            title="Proudly based in Sri Lanka."
            width={22}
            height={11}
            unoptimized
          />
        </small>
        <ul className="site-footer__legal" aria-label="Legal">
          {policies.map(({ label, href }) => (
            <li key={label}><Link href={href} prefetch={false}>{label}</Link></li>
          ))}
          <li><Link href="/cookie-policy" prefetch={false}>Cookie Policy</Link></li>
          <li><button type="button" data-cookie-settings>Cookie Settings</button></li>
        </ul>
      </div>
    </FooterSurface>
  );
}
