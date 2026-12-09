'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { GlassSurface } from '@/components/ui/GlassSurface';
import { MagneticButton } from '@/components/ui/MagneticButton';

type NavItem =
  | {
      id: string;
      label: string;
      kind: 'anchor';
      href: string;
      sectionId: string;
    }
  | {
      id: string;
      label: string;
      kind: 'temporary';
      notice: string;
      fallbackHref: string;
      fallbackLabel: string;
    };

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', kind: 'anchor', href: '/#home', sectionId: 'home' },
  { id: 'about', label: 'About', kind: 'anchor', href: '/#about', sectionId: 'about' },
  { id: 'products', label: 'Products', kind: 'anchor', href: '/#work', sectionId: 'work' },
  {
    id: 'insights',
    label: 'Insights',
    kind: 'temporary',
    notice: 'Insights & editorial articles launch in Phase 06.',
    fallbackHref: '/#technology',
    fallbackLabel: 'Explore our technology stack',
  },
  {
    id: 'careers',
    label: 'Careers',
    kind: 'temporary',
    notice: 'Careers launches in Phase 06. No open vacancies are published yet.',
    fallbackHref: '/#about',
    fallbackLabel: 'Learn about SEBS Labs',
  },
  {
    id: 'contact',
    label: 'Contact',
    kind: 'anchor',
    href: '/#consultation',
    sectionId: 'consultation',
  },
];

const observedSectionIds = ['home', 'about', 'work', 'consultation'] as const;

export function GlassNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [tempNoticeId, setTempNoticeId] = useState<string | null>(null);
  const pathname = usePathname();
  const navListRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return;

    const elements = observedSectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          const matched = navItems.find(
            (item) => item.kind === 'anchor' && item.sectionId === visible[0].target.id,
          );
          if (matched) {
            setActiveId(matched.id);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeAll = useCallback(() => {
    setIsOpen(false);
    setTempNoticeId(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeAll();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeAll]);

  const handleNavListKeyDown = (event: ReactKeyboardEvent<HTMLUListElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const focusables = Array.from(
      navListRef.current?.querySelectorAll<HTMLElement>('a, button') ?? [],
    );
    const index = focusables.indexOf(document.activeElement as HTMLElement);
    if (index === -1 || focusables.length === 0) return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % focusables.length
        : (index - 1 + focusables.length) % focusables.length;
    focusables[nextIndex]?.focus();
  };

  const activeTempItem = navItems.find(
    (item): item is Extract<NavItem, { kind: 'temporary' }> =>
      item.kind === 'temporary' && item.id === tempNoticeId,
  );

  return (
    <>
      <header className={`glass-nav ${scrolled ? 'glass-nav--scrolled' : ''}`}>
        <GlassSurface
          as="nav"
          shape="pill"
          elevated={scrolled}
          className="glass-nav__bar"
          aria-label="Main navigation"
        >
          <Link
            href="/#home"
            className="glass-nav__brand"
            aria-label="SEBS Labs home"
            onClick={() => {
              setActiveId('home');
              closeAll();
            }}
          >
            <span className="glass-nav__brand-mark" aria-hidden="true" />
            <span>SEBS Labs</span>
          </Link>

          <ul
            ref={navListRef}
            className="glass-nav__links"
            onKeyDown={handleNavListKeyDown}
          >
            {navItems.map((item) => {
              const isItemActive =
                pathname === '/' &&
                (tempNoticeId ? tempNoticeId === item.id : activeId === item.id);

              if (item.kind === 'temporary') {
                const isExpanded = tempNoticeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`glass-nav__link ${isItemActive ? 'glass-nav__link--active' : ''}`}
                      aria-expanded={isExpanded}
                      aria-controls="glass-nav-temp-notice"
                      onClick={() =>
                        setTempNoticeId((prev) => (prev === item.id ? null : item.id))
                      }
                    >
                      {item.label}
                      {isItemActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          className="glass-nav__indicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                    </button>
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={`glass-nav__link ${isItemActive ? 'glass-nav__link--active' : ''}`}
                    aria-current={isItemActive ? 'page' : undefined}
                    onClick={() => {
                      setActiveId(item.id);
                      setTempNoticeId(null);
                    }}
                  >
                    {item.label}
                    {isItemActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="glass-nav__indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="glass-nav__actions">
            <MagneticButton
              href="/#consultation"
              variant="primary"
              size="sm"
              className="glass-nav__cta"
              onClick={() => {
                setActiveId('contact');
                closeAll();
              }}
            >
              Build With Us
              <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2} data-icon-direction="diagonal" />
            </MagneticButton>

            <button
              className="glass-nav__toggle"
              type="button"
              onClick={() => {
                setTempNoticeId(null);
                setIsOpen((open) => !open);
              }}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="glass-nav-mobile"
            >
              {isOpen ? (
                <X aria-hidden="true" size={20} strokeWidth={1.75} />
              ) : (
                <Menu aria-hidden="true" size={20} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </GlassSurface>

        <AnimatePresence>
          {activeTempItem && (
            <motion.div
              id="glass-nav-temp-notice"
              role="status"
              aria-live="polite"
              className="glass-nav__notice glass-surface glass-surface--panel glass-surface--elevated"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="glass-nav__notice-body">
                <span className="glass-nav__notice-badge">Phase 01 Preview</span>
                <p>{activeTempItem.notice}</p>
              </div>
              <div className="glass-nav__notice-actions">
                <Link
                  href={activeTempItem.fallbackHref}
                  className="glass-nav__notice-link"
                  onClick={() => setTempNoticeId(null)}
                >
                  {activeTempItem.fallbackLabel}
                  <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} />
                </Link>
                <button
                  type="button"
                  className="glass-nav__notice-close"
                  aria-label={`Dismiss ${activeTempItem.label} notice`}
                  onClick={() => setTempNoticeId(null)}
                >
                  <X aria-hidden="true" size={16} strokeWidth={1.75} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="glass-nav__mobile glass-surface glass-surface--panel glass-surface--elevated"
            id="glass-nav-mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="glass-nav__mobile-nav" aria-label="Mobile navigation">
              {navItems.map((item) => {
                if (item.kind === 'temporary') {
                  return (
                    <Link
                      key={item.id}
                      href={item.fallbackHref}
                      onClick={closeAll}
                      className="glass-nav__mobile-link glass-nav__mobile-link--temp"
                    >
                      <span>{item.label}</span>
                      <span className="glass-nav__mobile-tag">Phase 06</span>
                    </Link>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      closeAll();
                    }}
                    className={`glass-nav__mobile-link ${
                      activeId === item.id ? 'glass-nav__mobile-link--active' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <Link
                href="/#consultation"
                onClick={() => {
                  setActiveId('contact');
                  closeAll();
                }}
                className="ds-btn ds-btn--primary ds-btn--md glass-nav__mobile-cta"
              >
                Build With Us
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
