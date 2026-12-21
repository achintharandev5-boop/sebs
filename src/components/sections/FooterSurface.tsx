'use client';

import { useExternal } from '../analytics/external';
import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { useViewportVisibility } from '@/hooks/useViewportVisibility';

function moveLight(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== 'mouse' ||
    !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
  ) return;

  const footer = event.currentTarget;
  const { left, top, width, height } = footer.getBoundingClientRect();
  footer.style.setProperty('--footer-light-x', `${(event.clientX - left - width / 2) * 0.16}px`);
  footer.style.setProperty('--footer-light-y', `${(event.clientY - top - height / 2) * 0.1}px`);
}

function resetLight(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--footer-light-x');
  event.currentTarget.style.removeProperty('--footer-light-y');
}

export function VerificationLogo() {
  const external = useExternal();
  return external ? <OfficialBadge /> : <span>View TechBehemoths profile</span>;
}

// Remount after a new grant so a previous CDN failure cannot hide a valid logo.
function OfficialBadge() {
  const [failed, setFailed] = useState(false);
  if (failed) return <span>View TechBehemoths profile</span>;
  return (
    <picture>
      <img
        src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
        alt="TechBehemoths Verification"
        onError={() => setFailed(true)}
      />
    </picture>
  );
}

export function FooterSurface({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useViewportVisibility(ref);

  return (
    <footer
      className="site-footer"
      id="footer"
      ref={ref}
      data-motion-visible={visible}
      onPointerMove={moveLight}
      onPointerLeave={resetLight}
      onPointerCancel={resetLight}
    >
      <div className="site-footer__lighting" aria-hidden="true" />
      {children}
    </footer>
  );
}
