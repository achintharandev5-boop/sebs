'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { languageOf, maxMessage, notices, requestContext } from '@/lib/chatbot/contract.mjs';
import { ChatbotComposer, ChatbotWelcome } from './ChatbotControls';
import { ChatbotPanel } from './ChatbotPanel';
import type { ChatEvent, ChatHandoff, ChatMessage } from './ChatbotTypes';
import { emitAnalytics } from '@/lib/analytics/dispatch.mjs';

const ChatbotMessages = dynamic(() => import('./ChatbotMessages').then(module => module.ChatbotMessages));

export function ChatbotConversation({ channels, allowedLinks, open, close, dock }: {
  channels: ChatHandoff; allowedLinks: string[]; open: boolean; close: () => void; dock: RefObject<HTMLDivElement | null>;
}) {
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const request = useRef<AbortController | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) closeButton.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport) return;
    function sync() {
      if (!viewport || !dock.current) return;
      dock.current.style.setProperty('--chat-keyboard', Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) + 'px');
      dock.current.style.setProperty('--chat-viewport', viewport.height + 'px');
    }
    sync();
    viewport.addEventListener('resize', sync);
    viewport.addEventListener('scroll', sync);
    return () => {
      viewport.removeEventListener('resize', sync);
      viewport.removeEventListener('scroll', sync);
    };
  }, [dock, open]);

  useEffect(() => () => request.current?.abort(), []);

  function reset() {
    request.current?.abort();
    request.current = null;
    setPending(false);
    setError('');
    setDraft('');
    setMessages([]);
    input.current?.focus({ preventScroll: true });
  }

  async function generate(history: ChatMessage[]) {
    const last = history.at(-1);
    if (!last || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    input.current?.focus({ preventScroll: true });
    const answer: ChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: '' };
    const language = languageOf(last.content, navigator.language.slice(0, 2));
    const copy = notices[language];
    let streamText = '';
    let completed = false;

    setPending(true);
    setError('');
    setMessages([...history, answer]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ language, messages: requestContext(history) }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(process.env.NODE_ENV === 'development' ? 100_000 : 65_000)]),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(typeof result.message === 'string' ? result.message : copy.unavailable);
      }
      if (!response.body) throw new Error(copy.unavailable);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      try {
        while (!completed) {
          const chunk = await reader.read();
          if (chunk.done) break;
          buffer += decoder.decode(chunk.value, { stream: true });
          let newline;
          while ((newline = buffer.indexOf('\n')) !== -1) {
            const frame = JSON.parse(buffer.slice(0, newline)) as ChatEvent;
            buffer = buffer.slice(newline + 1);
            if (frame.type === 'error') throw new Error(frame.text);
            if (frame.type === 'done') { completed = true; break; }
            streamText += frame.text;
          }
          if (request.current === controller && streamText) setMessages([...history, { ...answer, content: streamText }]);
        }
      } finally {
        await reader.cancel().catch(() => {});
        reader.releaseLock();
      }
      if (!completed) throw new Error(copy.unavailable);
    } catch (reason) {
      if (request.current !== controller) return;
      setMessages(streamText ? [...history, { ...answer, content: streamText, incomplete: true }] : history);
      setError(controller.signal.aborted ? copy.stopped :
        reason instanceof Error && [copy.unavailable, copy.limit, copy.invalid].includes(reason.message) ? reason.message : copy.unavailable);
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPending(false);
      }
    }
  }

  function send(text = draft) {
    const value = text.trim().slice(0, maxMessage);
    if (!value || request.current) return;
    emitAnalytics('nex_message_started');
    const history = [...messages];
    // A stopped turn with no answer cannot be included in the next alternating context.
    if (history.at(-1)?.role === 'user') history.pop();
    setDraft('');
    void generate([...history.slice(-38), { id: crypto.randomUUID(), role: 'user', content: value }]);
  }

  function retry() {
    if (request.current) return;
    void generate(messages.at(-1)?.role === 'assistant' ? messages.slice(0, -1) : messages);
  }

  return (
    <ChatbotPanel open={open} expanded={expanded} channels={channels} closeRef={closeButton}
      onClose={close} onReset={reset} onExpand={() => setExpanded(value => !value)}
    >
      <ChatbotMessages messages={messages} pending={pending} allowedLinks={allowedLinks} error={error} onRetry={retry} onNavigate={close}>
        {!messages.length && <ChatbotWelcome consultation={channels.consultation} onSelect={send} />}
      </ChatbotMessages>
      <ChatbotComposer value={draft} onChange={setDraft} onSend={() => send()} pending={pending}
        onStop={() => request.current?.abort()} inputRef={input} />
    </ChatbotPanel>
  );
}
