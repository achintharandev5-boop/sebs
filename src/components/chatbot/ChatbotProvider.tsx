'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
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

  useEffect(() => {
    const node = dock.current;
    if (!node || open) return;

    // Observe the dock footprint instead of measuring every control on scroll.
    const compact = matchMedia('(max-width: 1024px), (pointer: coarse)');
    // The social row can include a non-link placeholder while a profile is unavailable.
    const controls = 'a, button, input, select, textarea, summary, iframe, [role="button"], .site-footer__socials';
    let observer: IntersectionObserver | undefined;
    const blocked = new Set<Element>();
    function watch(element: Element, added = true) {
      if (node?.contains(element)) return;
      function update(control: Element) {
        if (node?.contains(control)) return;
        if (added) observer?.observe(control);
        else {
          observer?.unobserve(control);
          if (blocked.delete(control)) node?.toggleAttribute('data-obstructed', blocked.size > 0);
        }
      }
      if (element.matches(controls)) update(element);
      element.querySelectorAll(controls).forEach(update);
    }
    const updates = new MutationObserver(records => {
      for (const record of records) {
        for (const child of record.removedNodes) if (child instanceof Element) watch(child, false);
        for (const child of record.addedNodes) if (child instanceof Element) watch(child);
      }
    });
    function reset() {
      observer?.disconnect();
      updates.disconnect();
      blocked.clear();
      node?.removeAttribute('data-obstructed');
    }
    function sync() {
      reset();
      if (!compact.matches || !node) return;
      const { top, left, bottom, right } = node.getBoundingClientRect();
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) blocked.add(entry.target);
          else blocked.delete(entry.target);
        }
        node.toggleAttribute('data-obstructed', blocked.size > 0);
      }, {
        rootMargin: `${-top}px ${right - innerWidth}px ${bottom - innerHeight}px ${-left}px`,
      });
      watch(document.body);
      updates.observe(document.body, { childList: true, subtree: true });
    }
    sync();
    window.addEventListener('resize', sync);
    compact.addEventListener('change', sync);
    return () => {
      reset();
      window.removeEventListener('resize', sync);
      compact.removeEventListener('change', sync);
    };
  }, [host, open]);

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
