'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { KeyboardEvent, ReactNode, RefObject } from 'react';
import { ChatbotHandoff, ChatbotHeader } from './ChatbotControls';
import type { ChatHandoff } from './ChatbotTypes';

export function ChatbotPanel({ open, expanded, channels, showHandoff, project, onLead, onClose, onExpand, onReset, closeRef, children }: {
  open: boolean; expanded: boolean; channels: ChatHandoff; showHandoff: boolean; project: boolean;
  onLead: () => void; onClose: () => void; onExpand: () => void; onReset: () => void;
  closeRef: RefObject<HTMLButtonElement | null>; children: ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  function keyDown(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    onClose();
  }

  return (
    <motion.section id="sebs-ai-panel" className="sebs-chat__panel" role="dialog" aria-labelledby="sebs-ai-title"
      aria-hidden={!open || undefined} inert={!open} data-expanded={expanded} onKeyDown={keyDown}
      initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: open ? 1 : 0, y: open || reducedMotion ? 0 : 14, scale: open || reducedMotion ? 1 : 0.97, transitionEnd: { visibility: open ? 'visible' : 'hidden' } }}
      style={open ? { visibility: 'visible' } : undefined}
      transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}>
      <ChatbotHeader expanded={expanded} onExpand={onExpand} onReset={onReset} onClose={onClose} closeRef={closeRef} />
      {children}
      {showHandoff && <ChatbotHandoff channels={channels} onLead={onLead} onNavigate={onClose} project={project} />}
    </motion.section>
  );
}
