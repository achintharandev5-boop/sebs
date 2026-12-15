'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight } from 'lucide-react';

export function NewsletterForm({ privacyUrl }: { privacyUrl?: string }) {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string }>();

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setResult(undefined);
    setPending(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.get('email'), consent: data.has('consent'), website: data.get('website') }),
      });
      const { message } = await response.json();
      setResult({ ok: response.ok, message });
      if (response.ok) form.reset();
    } catch {
      setResult({ ok: false, message: 'We couldn’t process your request. Please try again later.' });
    } finally {
      setPending(false);
    }
  }

  return (
    <form action="/api/newsletter" method="post" className="insights-tools insights-newsletter__form" onSubmit={subscribe} aria-busy={pending}>
      <label><span>Email address</span><input type="email" name="email" autoComplete="email" maxLength={254} required /></label>
      <Button type="submit" disabled={pending}>{pending ? 'Subscribing…' : 'Subscribe'} <ArrowUpRight size={18} aria-hidden="true" /></Button>
      <label className="insights-newsletter__consent">
        <input type="checkbox" name="consent" required />
        <span>I agree to receive email updates from SEBS Labs. I can unsubscribe at any time.</span>
      </label>
      {privacyUrl && <a href={privacyUrl}>Privacy Policy</a>}
      <div hidden><label>Leave blank <input name="website" autoComplete="off" tabIndex={-1} /></label></div>
      <p className="type-small" role="status">{result?.ok ? result.message : ''}</p>
      <p className="type-small" role="alert">{result?.ok === false ? result.message : ''}</p>
    </form>
  );
}
