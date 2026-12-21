'use client';

import type { PointerEvent, RefObject } from 'react';
import { NexRobot } from './NexRobot';

export function ChatbotToggle({ open, onToggle, buttonRef }: { open: boolean; onToggle: () => void; buttonRef: RefObject<HTMLButtonElement | null> }) {
  function followPointer(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse') return;
    const button = event.currentTarget;
    const bounds = button.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    button.style.setProperty('--nex-x', `${x * 1.7}px`);
    button.style.setProperty('--nex-y', `${y * 1.15}px`);
    button.style.setProperty('--nex-tilt', `${x * 5}deg`);
  }

  return (
    <button ref={buttonRef} type="button" className="sebs-chat__toggle" aria-label={open ? 'Close SEBS AI chat' : 'Talk to SEBS AI'}
      aria-expanded={open} aria-controls={open ? 'sebs-ai-panel' : undefined} aria-haspopup="dialog" onClick={onToggle}
      onPointerMove={followPointer} onPointerLeave={event => {
        for (const name of ['--nex-x', '--nex-y', '--nex-tilt']) event.currentTarget.style.removeProperty(name);
      }}>
      <NexRobot />
      <span className="nex-tooltip" aria-hidden="true">{open ? 'Minimize chat' : 'Talk to SEBS AI'}</span>
    </button>
  );
}

