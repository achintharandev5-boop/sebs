'use client';

import localFont from 'next/font/local';
import { motion, useReducedMotion } from 'motion/react';
import type { KeyboardEvent, ReactNode, RefObject } from 'react';
import { ChatbotHandoff, ChatbotHeader } from './ChatbotControls';
import type { ChatHandoff } from './ChatbotTypes';

const poppins = localFont({
  src: [
    { path: '../../app/fonts/poppins/Poppins-400.woff2', weight: '400' },
    { path: '../../app/fonts/poppins/Poppins-500.woff2', weight: '500' },
    { path: '../../app/fonts/poppins/Poppins-600.woff2', weight: '600' },
    { path: '../../app/fonts/poppins/Poppins-700.woff2', weight: '700' },
  ],
  preload: false,
  display: 'swap',
});

export function ChatbotPanel({ open, expanded, channels, onClose, onExpand, onReset, closeRef, children }: {
  open: boolean; expanded: boolean; channels: ChatHandoff;
  onClose: () => void; onExpand: () => void; onReset: () => void;
  closeRef: RefObject<HTMLButtonElement | null>; children: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  function keyDown(event: KeyboardEvent) {
    if (event.key === 'Tab' && window.matchMedia('(max-width: 600px), (max-height: 500px)').matches) {
      const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
        'a[href], button:enabled, textarea:enabled, input:enabled, select:enabled, [tabindex="0"]'
      )).filter(item => item.getClientRects().length > 0);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.target === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    onClose();
  }

  return (
    <motion.section id="sebs-ai-panel" className={`sebs-chat__panel ${poppins.className}`} role="dialog" aria-labelledby="sebs-ai-title"
      aria-hidden={!open || undefined} inert={!open} data-expanded={expanded} onKeyDown={keyDown}
      initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: open ? 1 : 0, y: open || reducedMotion ? 0 : 14, scale: open || reducedMotion ? 1 : 0.97, transitionEnd: { visibility: open ? 'visible' : 'hidden' } }}
      style={open ? { visibility: 'visible' } : undefined}
      transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}>
      <ChatbotHeader expanded={expanded} onExpand={onExpand} onReset={onReset} onClose={onClose} closeRef={closeRef} />
      {children}
      <ChatbotHandoff channels={channels} onNavigate={onClose} />
    </motion.section>
  );
}
