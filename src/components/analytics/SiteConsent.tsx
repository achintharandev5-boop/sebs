'use client';

import localFont from 'next/font/local';
import { setExternal } from './external';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';
import type { analyticsConfig } from '@/lib/analytics/config.mjs';
import { analyticsEvent } from '@/lib/analytics/dispatch.mjs';
import { analyticsPayload, consentKey, googleConsent, policyVersion, preferenceLifetime, readConsent } from '@/lib/analytics/events.mjs';
import './analytics.css';

type Preferences = { external: boolean; analytics: boolean; marketing: boolean };
type Stored = Preferences & { version: number; expires: number };
type Config = Partial<NonNullable<ReturnType<typeof analyticsConfig>>>;
const poppins = localFont({
  src: [
    { path: '../../app/fonts/poppins/Poppins-400.woff2', weight: '400' },
    { path: '../../app/fonts/poppins/Poppins-600.woff2', weight: '600' },
  ], preload: false, display: 'swap',
});
type Action = { name: string; page_type: string; source?: string; channel?: string };
type Provider = 'google' | 'clarity' | 'meta' | 'linkedin';
const denied: Preferences = { external: false, analytics: false, marketing: false };
const allowed: Preferences = { external: true, analytics: true, marketing: true };
const measurementEvent = 'sebs:measurement';

function privacySignal() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

function cleanCookies(prefs: Preferences) {
  try {
    const host = location.hostname;
    const domains = ['', '; Domain=' + host];
    if (host === 'sebslabs.com' || host.endsWith('.sebslabs.com')) domains.push('; Domain=sebslabs.com');
    for (const entry of document.cookie.split(';')) {
      const name = entry.trim().split('=')[0];
      if ((!prefs.analytics && /^(_ga(_[\w-]+)?|_gid|_gat|_clck|_clsk)$/.test(name)) ||
          (!prefs.marketing && /^(_fbp|_fbc|_gcl_au|li_fat_id)$/.test(name))) {
        for (const domain of domains) document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
  } catch { /* Browser storage may be disabled. */ }
}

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
  const [gpc, setGpc] = useState(false);
  const lastAction = useRef<{ key: string; time: number } | null>(null);
  const engaged = useRef('');
  const preferences = gpc ? { ...(choice ?? denied), marketing: false } : choice ?? denied;
  useEffect(() => {
    if (!hydrated) return;
    setExternal(preferences.external);
    cleanCookies({ ...denied, analytics: preferences.analytics, marketing: preferences.marketing });
  }, [hydrated, preferences.external, preferences.analytics, preferences.marketing]);
  const allowedAnalysis = preferences.analytics && !!(config.google || config.tagManager || config.clarity);
  const allowedMarketing = preferences.marketing && !!(config.meta || config.linkedin || config.tagManager);
  const collection = allowedAnalysis || allowedMarketing;

  useEffect(() => {
    const sync = () => {
      setGpc(privacySignal());
      setChoice(storedPreference());
    };
    function openSettings(event: MouseEvent) {
      const button = event.target instanceof Element && event.target.closest<HTMLElement>('[data-cookie-settings]');
      if (!button || !dialog.current) return;
      returnFocus.current = button;
      dialog.current.showModal();
    }
    document.addEventListener('click', openSettings);
    const storage = (event: StorageEvent) => { if (!event.key || event.key === consentKey) sync(); };
    const visible = () => {
      if (!document.hidden) setGpc(privacySignal());
      if (!document.hidden) setChoice(previous => previous && previous.expires <= Date.now() ? storedPreference() : previous);
    };
    // Schedule local persistence updates after browser hydration.
    const task = window.setTimeout(() => { sync(); setHydrated(true); }, 0);
    window.addEventListener('pageshow', sync);
    window.addEventListener('storage', storage);
    document.addEventListener('visibilitychange', visible);
    return () => {
      document.removeEventListener('click', openSettings);
      clearTimeout(task);
      window.removeEventListener('pageshow', sync);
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
    const savedAt = Date.now();
    const value = { version: policyVersion, savedAt, ...prefs, marketing: prefs.marketing && !privacySignal(), expires: savedAt + preferenceLifetime };
    try { localStorage.setItem(consentKey, JSON.stringify(value)); } catch { /* Use the current tab's preference. */ }
    setGpc(privacySignal());
    setChoice(value);
    if (dialog.current?.open) dialog.current.close();
    else document.querySelector<HTMLElement>('#main-content')?.focus({ preventScroll: true });
  }

  function saveForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    save({ external: data.has('external'), analytics: data.has('analytics'), marketing: data.has('marketing') });
  }

  if (!hydrated) return null;
  const key = `${preferences.analytics}:${preferences.marketing}`;
  return (
    <>
      {collection && (
        <div key={key} hidden>
          {config.tagManager && preferences.analytics && preferences.marketing
            ? <MeasurementFrame provider="google" id={config.google ?? ''} tagManager={config.tagManager} consent={preferences} />
            : config.google && !config.tagManager && allowedAnalysis && <MeasurementFrame provider="google" id={config.google} consent={preferences} />}
          {config.clarity && allowedAnalysis && <MeasurementFrame provider="clarity" id={config.clarity} consent={preferences} />}
          {config.meta && allowedMarketing && <MeasurementFrame provider="meta" id={config.meta} consent={preferences} />}
          {config.linkedin && allowedMarketing && <MeasurementFrame provider="linkedin" id={config.linkedin} conversion={config.linkedinConversion} consent={preferences} />}
        </div>
      )}
      {!choice && (
        <aside className={`consent-banner ${poppins.className}`} aria-labelledby="consent-banner-title">
          <h2 id="consent-banner-title">Your privacy matters.</h2>
          <p>We use cookies and similar technologies to improve your experience, understand website usage and provide relevant content. You can manage your preferences at any time.</p>
          <p><a href={config.privacyUrl || '/privacy-policy'}>Privacy Policy</a> &middot; <a href="/cookie-policy">Cookie Policy</a></p>
          {gpc && <p>Global Privacy Control is on. Marketing stays off.</p>}
          <div className="consent-actions">
            <button onClick={() => save(allowed)}>Accept All</button>
            <button onClick={() => save(denied)}>Reject Non-Essential</button>
            <button data-cookie-settings>Customize Preferences</button>
          </div>
        </aside>
      )}
      <dialog ref={dialog} className={`consent-dialog ${poppins.className}`} aria-labelledby="consent-dialog-title" onClose={() => {
        dialog.current?.querySelector('form')?.reset();
        if (returnFocus.current?.isConnected) returnFocus.current.focus();
        else document.querySelector<HTMLElement>('#main-content')?.focus({ preventScroll: true });
      }}>
        <form key={key + ':' + preferences.external + ':' + gpc} onSubmit={saveForm}>
          <button type="button" aria-label="Close preferences" className="consent-close" onClick={() => dialog.current?.close()}>&times;</button>
          <h2 id="consent-dialog-title">Privacy preferences</h2>
          <p>Change or withdraw consent anytime in Cookie Settings.</p>
          <label><input type="checkbox" checked disabled /><span>Strictly Necessary<small>Always on. Stores your choices and supports essential site functions.</small></span></label>
          <label><input type="checkbox" name="analytics" defaultChecked={preferences.analytics} /><span>Analytics<small>Allow configured Google Analytics and Clarity tools to measure usage.</small></span></label>
          <label><input type="checkbox" name="marketing" disabled={gpc} defaultChecked={preferences.marketing} /><span>Marketing<small>{gpc ? 'Disabled by Global Privacy Control.' : 'Allow configured Meta and LinkedIn tools to measure conversions. Tag Manager requires both marketing and analytics.'}</small></span></label>
          <label><input type="checkbox" name="external" defaultChecked={preferences.external} /><span>External Services<small>Load the TechBehemoths badge and enable the Cal.com calendar on request. Providers receive browser and network details.</small></span></label>
          <div className="consent-actions">
            <button type="button" onClick={() => save(allowed)}>Accept All</button>
            <button type="button" onClick={() => save(denied)}>Reject Non-Essential</button>
            <button type="submit">Save Preferences</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
