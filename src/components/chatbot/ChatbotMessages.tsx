'use client';

import Link from 'next/link';
import Markdown from 'react-markdown';
import { ArrowDown, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import { languageOf } from '@/lib/chatbot/contract.mjs';
import type { ChatMessage } from './ChatbotTypes';

export function ChatbotTypingIndicator() {
  return <div className="sebs-chat__typing" role="status"><span>SEBS AI is responding</span><i /><i /><i /></div>;
}

const ChatbotMessage = memo(function ChatbotMessage({ message, allowedLinks, retry, onNavigate, streaming }: {
  message: ChatMessage; allowedLinks: string[]; retry?: () => void; onNavigate: () => void; streaming: boolean;
}) {
  const [feedback, setFeedback] = useState('');
  if (message.role === 'user') return <p className="sebs-chat__user"><span className="sr-only">You: </span>{message.content}</p>;
  if (!message.content) return <ChatbotTypingIndicator />;

  return (
    <div className="sebs-chat__assistant">
      <span className="sebs-chat__message-icon"><Sparkles size={15} aria-hidden="true" /><span className="sr-only">SEBS AI</span></span>
      <div className="sebs-chat__answer">
        <div lang={languageOf(message.content)}>
          {streaming ? <p className="sebs-chat__partial">{message.content}</p> : (
            <Markdown skipHtml disallowedElements={['img', 'iframe', 'input']} urlTransform={url => allowedLinks.includes(url) ? url : ''}
              components={{ a: ({ href, children }) => href ? <Link href={href} onClick={onNavigate}>{children}</Link> : <>{children}</> }}>
              {message.content}
            </Markdown>
          )}
        </div>
        {!streaming && <div className="sebs-chat__message-actions">
          <button className="sebs-chat__icon" type="button" aria-label="Copy response" title="Copy response" onClick={async () => {
            try { await navigator.clipboard.writeText(message.content); setFeedback('Copied'); }
            catch { setFeedback('Could not copy'); }
          }}><Copy size={15} /></button>
          {retry && <button className="sebs-chat__icon" type="button" aria-label="Regenerate response" title="Regenerate response" onClick={retry}><RotateCcw size={15} /></button>}
          <span role="status">{feedback}</span>
        </div>}
      </div>
    </div>
  );
});

export function ChatbotMessages({ messages, allowedLinks, pending, onRetry, onNavigate, error, children }: {
  messages: ChatMessage[]; allowedLinks: string[]; pending: boolean; onRetry: () => void; onNavigate: () => void; error: string; children: ReactNode;
}) {
  const area = useRef<HTMLDivElement>(null);
  const pinned = useRef(true);
  const [hasLatest, setHasLatest] = useState(true);

  function toLatest() {
    if (!area.current) return;
    area.current.scrollTop = area.current.scrollHeight;
    pinned.current = true;
    setHasLatest(true);
  }

  useEffect(() => {
    const scroll = area.current;
    if (!scroll || !pinned.current) return;
    scroll.scrollTop = scroll.scrollHeight;
  }, [messages, error, pending]);

  return (
    <div className="sebs-chat__conversation">
      <div className="sebs-chat__scroll" data-lenis-prevent role="region" tabIndex={0} aria-label="Conversation"
        ref={area} onScroll={event => {
          const scroll = event.currentTarget;
          const near = scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop < 56;
          pinned.current = near;
          setHasLatest(near);
        }}>
        {messages.map((message, index) => (
          <ChatbotMessage key={message.id} message={message} allowedLinks={allowedLinks} onNavigate={onNavigate}
            retry={!pending && index === messages.length - 1 ? onRetry : undefined}
            streaming={pending && index === messages.length - 1} />
        ))}
        {error && <div className="sebs-chat__error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={onRetry}>Try again</button>
        </div>}
        {children}
      </div>
      <p className="sr-only" role="status">{!pending && messages.at(-1)?.role === 'assistant' && messages.at(-1)?.content ? 'SEBS AI response ready.' : ''}</p>
      {!hasLatest && <button type="button" className="sebs-chat__latest sebs-chat__icon" onClick={toLatest} aria-label="Jump to latest message"><ArrowDown size={16} /></button>}
    </div>
  );
}
