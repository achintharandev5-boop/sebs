'use client';

import { NexRobot } from './NexRobot';
import Link from 'next/link';
import { ArrowUpRight, Bot, BriefcaseBusiness, CalendarDays, Layers3, Maximize2, Minimize2, Plus, Send, Square, X } from 'lucide-react';
import type { FormEvent, RefObject } from 'react';
import { maxMessage } from '@/lib/chatbot/contract.mjs';
import type { ChatHandoff } from './ChatbotTypes';

type ButtonRef = RefObject<HTMLButtonElement | null>;

export function ChatbotHeader({ expanded, onExpand, onReset, onClose, closeRef }: {
  expanded: boolean; onExpand: () => void; onReset: () => void; onClose: () => void; closeRef: ButtonRef;
}) {
  const ExpandIcon = expanded ? Minimize2 : Maximize2;
  return (
    <header className="sebs-chat__header">
      <div className="sebs-chat__identity">
        <span className="sebs-chat__brand"><NexRobot /></span>
        <div><h2 id="sebs-ai-title">SEBS AI</h2><p>AI Technology Assistant</p></div>
      </div>
      <div className="sebs-chat__header-actions">
        <button type="button" className="sebs-chat__icon" onClick={onReset} title="New conversation" aria-label="New conversation"><Plus size={18} /></button>
        <button type="button" className="sebs-chat__icon sebs-chat__expand" onClick={onExpand} aria-pressed={expanded}
          title={expanded ? 'Restore chat size' : 'Expand chat'} aria-label={expanded ? 'Restore chat size' : 'Expand chat'}><ExpandIcon size={16} /></button>
        <button type="button" className="sebs-chat__icon" ref={closeRef} onClick={onClose} title="Minimize chat" aria-label="Minimize chat"><X size={18} /></button>
      </div>
    </header>
  );
}

const quickActions = [
  { label: 'Explore our services', icon: Layers3, question: 'What services does SEBS Labs offer for enterprise businesses?' },
  { label: 'Discuss a project', icon: BriefcaseBusiness, question: 'I would like to discuss a project. Help me scope it one question at a time.' },
  { label: 'AI & business automation', icon: Bot, question: 'How can AI and business automation help my organisation?' },
];

export function ChatbotQuickActions({ onSelect, consultation }: { consultation: string; onSelect: (question: string) => void }) {
  return (
    <div className="sebs-chat__quick">
      {quickActions.map(({ label, icon: Icon, question }) => (
        <button key={label} type="button" onClick={() => onSelect(question)}>
          <Icon aria-hidden="true" size={16} /><span>{label}</span><ArrowUpRight size={14} aria-hidden="true" />
        </button>
      ))}
      <a href={consultation} target="_blank" rel="noopener noreferrer" data-measure="consultation_request">
        <CalendarDays aria-hidden="true" size={16} /><span>Book a consultation</span><ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  );
}

export function ChatbotWelcome({ onSelect, consultation }: { consultation: string; onSelect: (question: string) => void }) {
  return (
    <div className="sebs-chat__welcome">
      <span className="sebs-chat__welcome-icon"><NexRobot /></span>
      <h3>How can we help?</h3>
      <p>Hi! I&apos;m SEBS AI, your technology assistant. I can help you explore our services, discuss your project and find the right technology solutions for your business.</p>
      <ChatbotQuickActions consultation={consultation} onSelect={onSelect} />
    </div>
  );
}

export function ChatbotHandoff({ channels, onNavigate }: {
  channels: ChatHandoff; onNavigate: () => void;
}) {
  return (
    <div className="sebs-chat__handoff" aria-label="Contact and booking options">
      <a href={channels.consultation} data-measure="consultation_request" target="_blank" rel="noopener noreferrer">Book a consultation <ArrowUpRight size={12} /></a>
      <Link href={channels.contact} onClick={onNavigate}>Contact Our Team <ArrowUpRight size={12} /></Link>
      {channels.whatsapp && <a href={channels.whatsapp} target="_blank" rel="noopener noreferrer">Continue on WhatsApp <ArrowUpRight size={12} /></a>}
    </div>
  );
}

export function ChatbotComposer({ value, onChange, onSend, pending, onStop, inputRef }: {
  value: string; onChange: (value: string) => void; onSend: () => void; pending: boolean; onStop: () => void;
  inputRef: RefObject<HTMLTextAreaElement | null>;
}) {
  function submit(event: FormEvent) {
    event.preventDefault();
    onSend();
  }
  return (
    <div className="sebs-chat__composer-wrap">
      <form onSubmit={submit} className="sebs-chat__composer">
        <textarea rows={1} ref={inputRef} aria-label="Message SEBS AI" placeholder="Ask us anything..." value={value} maxLength={maxMessage}
          onChange={event => onChange(event.target.value)} onKeyDown={event => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              if (!pending) onSend();
            }
          }} />
        {pending ? <button type="button" aria-label="Stop generation" onClick={onStop}><Square size={16} fill="currentColor" /></button> :
          <button type="submit" aria-label="Send message" disabled={!value.trim()}><Send size={17} /></button>}
      </form>
      <p>Messages go to OpenRouter AI. Avoid sensitive data. <Link href="/privacy-policy">Privacy</Link></p>
    </div>
  );
}
