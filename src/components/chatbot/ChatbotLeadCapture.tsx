'use client';

import { ArrowLeft, ArrowRight, Check, Send } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { consentText } from '@/lib/contact/enquiry-schema.mjs';
import { budgets, services, timelines, validateLead } from '@/lib/chatbot/lead';
import { emitAnalytics } from '@/lib/analytics/dispatch.mjs';

type Details = NonNullable<ReturnType<typeof validateLead>['details']>;
const projectFields = ['services', 'requirements', 'currency', 'budget', 'timeline'] as const;
const contactFields = ['name', 'email', 'company', 'phone'] as const;

export function ChatbotLeadCapture({ initialRequirements, onBack }: { initialRequirements: string; onBack: () => void }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({ requirements: initialRequirements });
  const [currency, setCurrency] = useState<'LKR' | 'USD'>('LKR');
  const [details, setDetails] = useState<Details>();
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>;
    const input = { ...values, ...fields };
    setValues(input);
    setError('');
    if (step === 0) { setStep(1); return; }

    const data = new FormData();
    for (const field of [...projectFields, ...contactFields]) data.set(field, input[field] ?? '');
    // Preview validation does not submit or record consent.
    data.set('consent', 'on');
    const validation = validateLead(data);
    if (!validation.details) {
      setError(Object.values(validation.errors ?? {}).flat().find(Boolean) || 'Please review your details.');
      return;
    }
    setDetails(validation.details);
    setStep(2);
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!details || pending) return;
    const data = new FormData(event.currentTarget);
    for (const field of [...projectFields, ...contactFields]) data.set(field, values[field] ?? '');
    const validation = validateLead(data);
    if (!validation.body) { setError('Please confirm your consent before sending.'); return; }
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/contact', { method: 'POST', body: validation.body });
      if (!response.ok) throw new Error('Delivery failed.');
      if (response.status === 201) emitAnalytics('nex_lead_submission');
      setValues({});
      setDetails(undefined);
      setSent(true);
    } catch {
      setError('We couldn’t deliver your enquiry. Please try again or use the Contact page.');
    } finally {
      setPending(false);
    }
  }

  function goBack() {
    if (pending) return;
    setError('');
    if (step === 0 || sent) onBack();
    else setStep(step - 1);
  }

  return (
    <div className="sebs-chat__lead" data-lenis-prevent>
      <button className="sebs-chat__lead-back" type="button" onClick={goBack} disabled={pending}><ArrowLeft size={16} /> {step === 0 || sent ? 'Back to chat' : 'Previous step'}</button>
      {sent ? (
        <div className="sebs-chat__lead-result" role="status"><Check size={24} /><p>Thank you for reaching out. Our team has received your enquiry and will be in touch.</p></div>
      ) : (
        <>
          <p className="enterprise-eyebrow">Project enquiry · {step + 1} of 3</p>
          <h3>{['Tell us about your project', 'How can we reach you?', 'Review your enquiry'][step]}</h3>
          {step < 2 ? (
            <form key={step} method="post" action="/api/contact" onSubmit={advance} className="sebs-chat__lead-form">
              {step === 0 ? (
                <>
                  <label>Required service<select name="services" defaultValue={values.services ?? 'Other'}>{services.map(service => <option key={service}>{service}</option>)}</select></label>
                  <label>Business requirements<textarea name="requirements" rows={3} minLength={10} maxLength={5000} defaultValue={values.requirements} required /></label>
                  <div className="sebs-chat__lead-pair">
                    <label>Currency<select name="currency" value={currency} onChange={event => setCurrency(event.target.value === 'USD' ? 'USD' : 'LKR')}><option>LKR</option><option>USD</option></select></label>
                    <label>Estimated budget<select name="budget" key={currency} defaultValue={values.currency === currency ? values.budget : ''}><option value="">Optional</option>{budgets[currency].map(value => <option key={value}>{value}</option>)}</select></label>
                  </div>
                  <label>Expected timeline<select name="timeline" defaultValue={values.timeline ?? ''}><option value="">Optional</option>{timelines.map(timeline => <option key={timeline}>{timeline}</option>)}</select></label>
                </>
              ) : (
                <>
                  <label>Full name<input name="name" autoComplete="name" defaultValue={values.name} minLength={2} maxLength={100} required /></label>
                  <label>Company name<input name="company" autoComplete="organization" defaultValue={values.company} maxLength={150} /></label>
                  <label>Work email<input name="email" type="email" autoComplete="email" defaultValue={values.email} maxLength={254} required /></label>
                  <label>Phone with country code<input name="phone" type="tel" autoComplete="tel" defaultValue={values.phone} maxLength={32} placeholder="+94…" /></label>
                </>
              )}
              <button className="ds-btn ds-btn--primary" type="submit">{step === 0 ? 'Continue' : 'Review enquiry'} <ArrowRight size={17} /></button>
            </form>
          ) : details && (
            <form method="post" action="/api/contact" onSubmit={send} className="sebs-chat__lead-form">
              <dl className="sebs-chat__summary">
                {Object.entries({
                  Name: details.name, Company: details.company, Email: details.email, Phone: details.phone,
                  Service: details.services.join(', '), Requirements: details.requirements, Budget: details.budget,
                  Timeline: details.timeline,
                }).filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
              <label className="sebs-chat__consent"><input name="consent" type="checkbox" required /> <span>{consentText}</span></label>
              <div hidden><label>Leave blank<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
              <button className="ds-btn ds-btn--primary" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send Project Enquiry'} <Send size={16} /></button>
            </form>
          )}
          {error && <p className="sebs-chat__error" role="alert">{error} <Link href="/contact">Contact page</Link></p>}
        </>
      )}
    </div>
  );
}
