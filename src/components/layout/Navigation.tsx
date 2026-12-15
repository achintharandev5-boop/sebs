'use client';

import '@/app/homepage.css';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenuOnEscape = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', closeMenuOnEscape);
    return () => document.removeEventListener('keydown', closeMenuOnEscape);
  }, [closeMenuOnEscape]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <div className="site-nav__inner">
          <Link
            href="/"
            className="site-nav__brand"
            aria-label={`${siteConfig.name} home`}
          >
            {siteConfig.name}
          </Link>

          <div className="site-nav__links">
            {siteConfig.navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>

          <Link className="site-nav__cta" href="#consultation">
            Book a Free Consultation
            <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} />
          </Link>

          <button
            className="site-nav__toggle"
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? (
              <X aria-hidden="true" size={21} strokeWidth={1.75} />
            ) : (
              <Menu aria-hidden="true" size={21} strokeWidth={1.75} />
            )}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              className="site-nav__mobile-panel"
              id="mobile-navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <nav aria-label="Mobile navigation">
                {siteConfig.navigation.map((item) => (
                  <Link key={item.href} href={item.href} onClick={closeMenu}>
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link className="site-nav__cta" href="#consultation" onClick={closeMenu}>
                Book a Free Consultation
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
