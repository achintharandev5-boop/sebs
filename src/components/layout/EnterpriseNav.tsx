'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { EnterpriseCta } from '@/components/ui/EnterpriseCta';

const mainLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/#services' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export function EnterpriseNav() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia('(min-width: 961px)');
    const closeOnResize = () => {
      if (desktop.matches) setIsOpen(false);
    };
    panelRef.current?.querySelector('a')?.focus({ preventScroll: true });
    desktop.addEventListener('change', closeOnResize);
    return () => desktop.removeEventListener('change', closeOnResize);
  }, [isOpen]);

  return (
    <header
      className="enterprise-header"
      onKeyDown={(event) => {
        if (event.key === 'Tab' && isOpen) {
          const first = event.currentTarget.querySelector('a');
          if (event.shiftKey && event.target === first) {
            event.preventDefault();
            toggleRef.current?.focus();
          } else if (!event.shiftKey && event.target === toggleRef.current) {
            event.preventDefault();
            first?.focus();
          }
        }
        if (event.key === 'Escape' && isOpen) {
          closeMenu();
          toggleRef.current?.focus();
        }
      }}
    >
      <nav className="enterprise-nav enterprise-shell" aria-label="Main navigation">
        <Link href="/#home" className="enterprise-nav__brand" onClick={closeMenu}>
          <Image className="enterprise-nav__mark" src="/images/brand/sebs-labs.svg" alt="" width={36} height={36} unoptimized />
          SEBS LABS
        </Link>

        <div
          className="enterprise-nav__panel"
          id="enterprise-nav-links"
          data-open={isOpen}
          ref={panelRef}
        >
          <ul className="enterprise-nav__links">
            {mainLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={false}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="enterprise-nav__actions">
          <EnterpriseCta
            className="enterprise-nav__cta"
            href="/contact"
            measure="build_with_us"
            onClick={() => {
              closeMenu();
              // Same-page clicks don't trigger the route change scroll reset.
              if (window.location.pathname === '/contact') {
                window.scrollTo({ top: 0, behavior: 'instant' });
              }
            }}
          >
            Build With Us
            <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
          </EnterpriseCta>
          <button
            className="enterprise-nav__toggle"
            type="button"
            ref={toggleRef}
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isOpen}
            aria-controls="enterprise-nav-links"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Dismiss menu"
          className="enterprise-nav__backdrop"
          onClick={() => {
            closeMenu();
            toggleRef.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </header>
  );
}
