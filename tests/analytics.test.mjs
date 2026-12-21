import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { analyticsConfig, verificationMetadata } from '../src/lib/analytics/config.mjs';
import { analyticsPayload, googleConsent, preferenceLifetime, readConsent } from '../src/lib/analytics/events.mjs';
import { frameScript } from '../src/lib/analytics/frame.mjs';

const production = { NODE_ENV: 'production', SEO_DEPLOYMENT_ENV: 'production', NEXT_PUBLIC_SITE_URL: 'https://www.sebslabs.com' };
const source = name => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');

test('optional integrations require explicit production enablement and validated IDs', () => {
  assert.equal(analyticsConfig(production), null);
  const environment = { ...production, SEBS_ANALYTICS_ENABLED: '1', SEBS_GA4_ID: 'G-FIXTUREONLY', SEBS_META_PIXEL_ID: 'x?arbitrary=1' };
  assert.equal(analyticsConfig(environment).google, 'G-FIXTUREONLY');
  assert.equal(analyticsConfig(environment).meta, '');
  assert.equal(analyticsConfig({ ...environment, VERCEL_ENV: 'preview' }), null);
  assert.equal(analyticsConfig({ ...environment, SEBS_GA4_ID: '' }), null);
});

test('verification is independent of tracking and stays off previews', () => {
  const env = { ...production, GOOGLE_SITE_VERIFICATION: 'fixture_only', BING_SITE_VERIFICATION: 'A'.repeat(32) };
  assert.deepEqual(verificationMetadata(env), { google: 'fixture_only', other: { 'msvalidate.01': 'A'.repeat(32) } });
  assert.equal(verificationMetadata({ ...env, SEO_DEPLOYMENT_ENV: 'staging' }), undefined);
});

test('consent expires and analytics payloads exclude URL and contact content', () => {
  const now = 1_000_000;
  const value = { version: 2, external: false, savedAt: now, expires: now + preferenceLifetime, analytics: true, marketing: false };
  assert.deepEqual(readConsent(JSON.stringify(value), now), value);
  assert.equal(readConsent(JSON.stringify(value), value.expires), null);
  assert.equal(readConsent(JSON.stringify({ ...value, analytics: 'yes' }), now), null);
  for (const invalid of ['{', null, ...[{version: 1}, {external: 1}, {savedAt: now + 1}, {expires: now + 100}].map(item => JSON.stringify({...value,...item}))]) {
    assert.equal(readConsent(invalid, now), null);
  }
  assert.deepEqual(googleConsent(value), {
    analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  assert.deepEqual(analyticsPayload('nex_lead_submission', '/contact', 'pii@example.invalid'),
    { name: 'generate_lead', page_type: 'contact', source: 'nex' });
  assert.deepEqual(analyticsPayload('article_engagement', '/insights/private-identifier'),
    { name: 'article_engagement', page_type: 'article' });
  assert.equal(analyticsPayload('unknown_payload', '/'), null);
});

test('the isolated Google emitter denies storage before consent and loads a single Google adapter', () => {
  const parent = {};
  const sources = [];
  let receive;
  const window = { parent, addEventListener: (_, listener) => { receive = listener; } };
  const document = { createElement: () => ({}), head: { append: script => sources.push(script.src) } };
  runInNewContext(frameScript, { window, document });
  const consent = googleConsent({ analytics: true, marketing: false });
  const init = { kind: 'init', provider: 'google', id: 'G-FIXTUREONLY', consent };
  receive({ source: {}, data: init });
  assert.equal(sources.length, 0);
  receive({ source: parent, data: init });
  receive({ source: parent, data: init });
  assert.deepEqual(sources, ['https://www.googletagmanager.com/gtag/js?id=G-FIXTUREONLY']);
  const state = JSON.parse(JSON.stringify(Array.from(window.dataLayer[0])));
  assert.deepEqual(state, ['consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  }]);
  receive({ source: parent, data: { kind: 'event', name: 'generate_lead', parameters: { source: 'contact_form' } } });
  assert.deepEqual(Array.from(window.dataLayer.at(-1)), ['event', 'generate_lead', { source: 'contact_form' }]);
});

test('NEX enquiry conversions count only newly stored submissions and the iframe retains an opaque origin', () => {
  for (const name of ['src/components/chatbot/ChatbotLeadCapture.tsx']) {
    assert.match(source(name), /response\.status === 201\) emitAnalytics/);
  }
  assert.doesNotMatch(source('src/app/contact/page.tsx'), /ContactForm|enquiry-form/);
  assert.match(source('src/components/analytics/SiteConsent.tsx'), /sandbox="allow-scripts"/);
  assert.match(source('src/app/api/measurement/route.ts'), /'Cache-Control': 'no-store'/);
});
