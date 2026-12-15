'use client';

import { useEffect, useRef, useState, type FormEvent, type MouseEvent as ReactMouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import type { analyticsConfig } from '@/lib/analytics/config.mjs';
import { analyticsEvent } from '@/lib/analytics/dispatch.mjs';
import { analyticsPayload, consentKey, googleConsent, preferenceLifetime, readConsent } from '@/lib/analytics/events.mjs';
import './analytics.css';

type Preferences = { analytics: boolean; marketing: boolean };
type Stored = Preferences & { version: number; expires: number };
type Config = NonNullable<ReturnType<typeof analyticsConfig>>;
type Action = { name: string; page_type: string; source?: string; channel?: string };
type Provider = 'google' | 'clarity' | 'meta' | 'linkedin';
const denied: Preferences = { analytics: false, marketing: false };
const allowed: Preferences = { analytics: true, marketing: true };
const measurementEvent = 'sebs:measurement';

function storedPreference(): Stored | null {
  try { return readConsent(localStorage.getItem(consentKey)); } catch { return null; }
}

function trackLink(anchor: HTMLAnchorElement) {
  if (anchor.dataset.measure === 'build_with_us') return ['build_with_us', undefined] as const;
  if (anchor.dataset.measure === 'consultation_request') {
    return ['consultation_request', anchor.origin === location.origin ? 'contact' : 'booking'] as const;
  }
  if (anchor.protocol === 'mailto:') return ['email_click', 'email'] as const;
  if (anchor.protocol === 'tel:') return ['telephone_click', 'telephone'] as const;
  if (anchor.protocol !== 'https:') return null;
  const host = anchor.hostname.toLowerCase().replace(/^(www\.|m\.)/, '');
  if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(host)) return ['whatsapp_click', 'whatsapp'] as const;
  if (['facebook.com', 'instagram.com', 'linkedin.com'].includes(host)) return ['social_click', host.split('.')[0]] as const;
  return null;
}

function MeasurementFrame({ provider, id, conversion, consent, tagManager }: {
  provider: Provider;
  id: string;
  conversion?: string;
  consent: Preferences;
  tagManager?: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const ready = useRef(false);
  const queued = useRef<Action[]>([]);
  useEffect(() => {
    function receive(event: Event) {
      const action = (event as CustomEvent<Action>).detail;
      if ((provider === 'meta' || provider === 'linkedin') && action.name !== 'generate_lead') return;
      if (ready.current) send(action);
      else if (queued.current.length < 20) queued.current.push(action);
    }
    window.addEventListener(measurementEvent, receive);
    return () => window.removeEventListener(measurementEvent, receive);
  }, [provider]);

  function send({ name, ...parameters }: Action) {
    frame.current?.contentWindow?.postMessage({ kind: 'event', name, parameters }, '*');
  }

  function initialize() {
    const target = frame.current?.contentWindow;
    if (!target || ready.current) return;
    target.postMessage({ kind: 'init', provider, id, conversion, tagManager, consent: googleConsent(consent) }, '*');
    ready.current = true;
    queued.current.splice(0).forEach(send);
  }

  return <iframe ref={frame} title={`${provider} site measurement`} src="/api/measurement"
    sandbox="allow-scripts" referrerPolicy="no-referrer" hidden aria-hidden="true" tabIndex={-1} onLoad={initialize} />;
}

export function SiteConsent({ config }: { config: Config }) {
  const path = usePathname();
  const [hydrated, setHydrated] = useState(false);
  const [choice, setChoice] = useState<Stored | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement>(null);
  const persistentControl = useRef<HTMLButtonElement>(null);
  const lastAction = useRef<{ key: string; time: number } | null>(null);
  const engaged = useRef('');
  const preferences = choice ?? denied;
  const allowedAnalysis = preferences.analytics && !!(config.google || config.tagManager || config.clarity);
  const allowedMarketing = preferences.marketing && !!(config.meta || config.linkedin || config.tagManager);
  const collection = allowedAnalysis || allowedMarketing;

  useEffect(() => {
    const sync = () => setChoice(storedPreference());
    const storage = (event: StorageEvent) => { if (!event.key || event.key === consentKey) sync(); };
    const visible = () => {
      if (!document.hidden) setChoice(previous => previous && previous.expires <= Date.now() ? storedPreference() : previous);
    };
    // Schedule local persistence updates after browser hydration.
    const task = window.setTimeout(() => { sync(); setHydrated(true); }, 0);
    window.addEventListener('storage', storage);
    document.addEventListener('visibilitychange', visible);
    return () => {
      clearTimeout(task);
      window.removeEventListener('storage', storage);
      document.removeEventListener('visibilitychange', visible);
    };
  }, []);

  useEffect(() => {
    if (!choice) return;
    let expiryTask = 0;
    function scheduleExpiry(expires: number) {
      const delay = expires - Date.now();
      if (delay <= 0) setChoice(current => current === choice ? null : current);
      else expiryTask = window.setTimeout(() => scheduleExpiry(expires), Math.min(delay, 2_147_483_647));
    }
    expiryTask = window.setTimeout(() => scheduleExpiry(choice.expires), 0);
    return () => clearTimeout(expiryTask);
  }, [choice]);

  useEffect(() => {
    if (!collection || !choice) return;

    function publish(action: string, channel?: string) {
      if (!choice || choice.expires <= Date.now()) return;
      const detail = analyticsPayload(action, path, channel);
      if (!detail || (!allowedAnalysis && detail.name !== 'generate_lead')) return;
      const key = JSON.stringify(detail);
      const time = performance.now();
      if (detail.name !== 'generate_lead' && lastAction.current?.key === key && time - lastAction.current.time < 650) return;
      lastAction.current = { key, time };
      window.dispatchEvent(new CustomEvent(measurementEvent, { detail }));
    }

    function click(event: MouseEvent) {
      if (event.button !== 0 && event.button !== 1) return;
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const eventData = trackLink(anchor);
      if (eventData) publish(eventData[0], eventData[1]);
    }
    function custom(event: Event) {
      const action = (event as CustomEvent<unknown>).detail;
      if (typeof action === 'string') publish(action);
    }
    document.addEventListener('click', click, true);
    document.addEventListener('auxclick', click, true);
    window.addEventListener(analyticsEvent, custom);

    const page = analyticsPayload('service_engagement', path)?.page_type;
    let timeout = 0;
    function watchVisibility() {
      clearTimeout(timeout);
      if (!document.hidden && allowedAnalysis && path !== engaged.current && (page === 'service' || page === 'article')) {
        timeout = window.setTimeout(() => {
          engaged.current = path;
          publish(page === 'service' ? 'service_engagement' : 'article_engagement');
        }, 10_000);
      }
    }
    watchVisibility();
    document.addEventListener('visibilitychange', watchVisibility);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener('click', click, true);
      document.removeEventListener('auxclick', click, true);
      window.removeEventListener(analyticsEvent, custom);
      document.removeEventListener('visibilitychange', watchVisibility);
    };
  }, [allowedAnalysis, choice, collection, path]);

  function save(prefs: Preferences) {
    const value = { version: 1, ...prefs, expires: Date.now() + preferenceLifetime };
    try { localStorage.setItem(consentKey, JSON.stringify(value)); } catch { /* Use the current tab's preference. */ }
    setChoice(value);
    if (dialog.current?.open) dialog.current.close();
    else requestAnimationFrame(() => persistentControl.current?.focus());
  }

  function manage(event: ReactMouseEvent<HTMLButtonElement>) {
    returnFocus.current = event.currentTarget;
    const form = dialog.current?.querySelector('form');
    for (const key of ['analytics', 'marketing'] as const) {
      const field = form?.elements.namedItem(key);
      if (field instanceof HTMLInputElement) field.checked = preferences[key];
    }
    dialog.current?.showModal();
  }

  function saveForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    save({ analytics: data.has('analytics'), marketing: data.has('marketing') });
  }

  if (!hydrated) return null;
  const key = `${preferences.analytics}:${preferences.marketing}`;
  return (
    <>
      {collection && (
        <div key={key} hidden>
          {config.tagManager && preferences.analytics && preferences.marketing
            ? <MeasurementFrame provider="google" id={config.google} tagManager={config.tagManager} consent={preferences} />
            : config.google && !config.tagManager && allowedAnalysis && <MeasurementFrame provider="google" id={config.google} consent={preferences} />}
          {config.clarity && allowedAnalysis && <MeasurementFrame provider="clarity" id={config.clarity} consent={preferences} />}
          {config.meta && allowedMarketing && <MeasurementFrame provider="meta" id={config.meta} consent={preferences} />}
          {config.linkedin && allowedMarketing && <MeasurementFrame provider="linkedin" id={config.linkedin} conversion={config.linkedinConversion} consent={preferences} />}
        </div>
      )}
      {choice ? (
        <button ref={persistentControl} type="button" className="consent-settings" onClick={manage}>Cookie settings</button>
      ) : (
        <aside className="consent-banner" aria-labelledby="consent-banner-title">
          <h2 id="consent-banner-title">Cookie preferences</h2>
          <p>Choose whether to allow optional analytics and marketing. Essential site functions are always available.</p>
          <div className="consent-actions">
            <button type="button" onClick={() => save(allowed)}>Accept all</button>
            <button type="button" onClick={() => save(denied)}>Reject optional cookies</button>
            <button type="button" onClick={manage}>Manage preferences</button>
          </div>
        </aside>
      )}
      <dialog ref={dialog} className="consent-dialog" aria-labelledby="consent-dialog-title" onClose={() => {
        if (returnFocus.current?.isConnected) returnFocus.current.focus();
        else persistentControl.current?.focus();
      }}>
        <form onSubmit={saveForm}>
          <h2 id="consent-dialog-title">Manage cookie preferences</h2>
          <p>Change or withdraw optional permissions at any time in Cookie settings.</p>
          <dl><dt>Essential · Always active</dt><dd>Remembers privacy choices and supports basic site functions.</dd></dl>
          <label><input type="checkbox" name="analytics" /> <span><strong>Analytics cookies</strong><small>Measure how the website is used.</small></span></label>
          <label><input type="checkbox" name="marketing" /> <span><strong>Marketing cookies</strong><small>Measure advertising and enquiry conversions.</small></span></label>
          {config.privacyUrl && <p><a href={config.privacyUrl}>Privacy Policy</a></p>}
          <div className="consent-actions">
            <button type="submit">Save preferences</button>
            <button type="button" onClick={() => save(denied)}>Reject optional cookies</button>
            <button type="button" onClick={() => dialog.current?.close()}>Cancel</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
