'use client';

import dynamic from 'next/dynamic';
import { useCallback, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { ChatbotToggle } from './ChatbotToggle';
import type { ChatHandoff } from './ChatbotTypes';
import { emitAnalytics } from '@/lib/analytics/dispatch.mjs';
import './chatbot.css';

// The portal host is stable across routes and only available after hydration.
const subscribe = () => () => {};
const getHost = () => document.body;
const getServerHost = () => null;

const ChatbotConversation = dynamic(
  () => import('./ChatbotConversation').then(module => module.ChatbotConversation),
  { loading: () => <span className="sr-only" role="status">Loading chat…</span> },
);

export function ChatbotProvider({ channels, allowedLinks }: { channels: ChatHandoff; allowedLinks: string[] }) {
  const host = useSyncExternalStore(subscribe, getHost, getServerHost);
  const [open, setOpen] = useState(false);
  const [visited, setVisited] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const dock = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggle.current?.focus({ preventScroll: true });
  }, []);

  function toggleChat() {
    if (open) close();
    else {
      emitAnalytics('nex_open');
      setVisited(true);
      setOpen(true);
    }
  }

  if (!host) return null;

  return createPortal(
    <div ref={dock} className="sebs-chat" data-open={open}>
      {visited && <ChatbotConversation channels={channels} allowedLinks={allowedLinks} open={open} close={close} dock={dock} />}
      <ChatbotToggle open={open} buttonRef={toggle} onToggle={toggleChat} />
    </div>,
    host,
  );
}
