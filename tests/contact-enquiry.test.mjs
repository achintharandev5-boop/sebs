import assert from 'node:assert/strict';
import test from 'node:test';
import { handleEnquiry } from '../src/lib/contact/enquiry-handler.mjs';
import { validateAttachment } from '../src/lib/contact/attachment.mjs';
import { maxAttachmentBytes } from '../src/lib/contact/enquiry-schema.mjs';

const origin = 'https://contact.example.test';

function request(fields = {}, attachment, headers = {}) {
  const form = new FormData();
  const data = {
    name: 'Fixture Sender', email: 'FIXTURE@example.test', requirements: 'A synthetic project to test delivery.',
    consent: 'on', category: 'Partnerships', currency: 'USD', budget: '$1,000–5,000', website: '', ...fields,
  };
  for (const [name, value] of Object.entries(data)) form.set(name, value);
  form.append('services', 'AI Automation');
  if (attachment) form.append('attachment', attachment);
  return new Request(origin + '/api/contact', {
    method: 'POST', body: form,
    headers: { Origin: origin, ...(attachment ? { 'X-Enquiry-Attachment': '1' } : {}), ...headers },
  });
}

function fixture(overrides = {}) {
  const calls = [];
  const backend = {
    ready: true, rateSecret: 'fixture-only-secret-for-contact-validation', allowedOrigin: origin, trustedIpHeader: 'x-test-ip',
    attachmentsEnabled: async () => false,
    rate: async (...args) => { calls.push(['rate', ...args]); return true; },
    store: async (...args) => { calls.push(['store', ...args]); return { id: 'fixture-id', duplicate: false }; },
    notify: async (...args) => { calls.push(['notify', ...args]); },
    upload: async (...args) => { calls.push(['upload', ...args]); },
    remove: async (...args) => { calls.push(['remove', ...args]); },
    ...overrides,
  };
  return { calls, backend };
}

test('success requires durable storage and records consent, category and sanitized inputs', async () => {
  const { calls, backend } = fixture();
  const response = await handleEnquiry(request({ name: '  Fixture Sender  ' }), backend);
  assert.equal(response.status, 201);
  assert.match((await response.json()).message, /has received your enquiry/);
  assert.deepEqual(calls.map(([name]) => name), ['rate', 'store', 'notify']);
  const [, fingerprint, details, consentVersion, attachment] = calls[1];
  assert.match(fingerprint, /^[a-f0-9]{64}$/);
  assert.equal(details.name, 'Fixture Sender');
  assert.equal(details.email, 'fixture@example.test');
  assert.equal(details.category, 'Partnerships');
  assert.equal(details.consent, true);
  assert.equal(consentVersion, 'contact-enquiry-v1');
  assert.equal(attachment, null);
});

test('invalid input and honeypot spam are rejected before storage', async () => {
  const { calls, backend } = fixture();
  const invalid = await handleEnquiry(request({ email: 'not-an-email', consent: 'off', budget: 'Below LKR 100,000' }), backend);
  assert.equal(invalid.status, 422);
  const { errors } = await invalid.json();
  assert.ok(errors.email && errors.consent);
  const wrongBudget = await handleEnquiry(request({ budget: 'Below LKR 100,000' }), backend);
  assert.ok((await wrongBudget.json()).errors.budget);
  assert.equal((await handleEnquiry(request({ website: 'https://spam.example.test' }), backend)).status, 400);
  assert.deepEqual(calls, []);
});

test('cross-origin, oversized and rate-limited submissions are rejected', async () => {
  const { backend } = fixture({ rate: async () => false });
  assert.equal((await handleEnquiry(request({}, undefined, { Origin: 'https://other.example.test' }), backend)).status, 403);
  assert.equal((await handleEnquiry(request({}, undefined, { 'Content-Length': '60000' }), backend)).status, 413);
  assert.equal((await handleEnquiry(request({ requirements: 'x'.repeat(60000) }), backend)).status, 413);
  assert.equal((await handleEnquiry(request(), backend)).status, 429);
});

test('duplicates use the saved reference and do not create another success record', async () => {
  const seen = new Set();
  const { backend, calls } = fixture({
    store: async (key) => {
      const duplicate = seen.has(key);
      seen.add(key);
      return { id: 'one-saved-enquiry', duplicate };
    },
  });
  assert.equal((await handleEnquiry(request(), backend)).status, 201);
  assert.equal((await handleEnquiry(request(), backend)).status, 200);
  assert.equal(seen.size, 1);
  assert.deepEqual(calls.filter(([name]) => name === 'notify').map(([, id]) => id), ['one-saved-enquiry', 'one-saved-enquiry']);
});

test('unconfigured storage and failed storage do not produce a false success', async () => {
  assert.equal((await handleEnquiry(request(), fixture({ ready: false }).backend)).status, 503);
  const { backend, calls } = fixture({ store: async () => { throw new Error('synthetic outage'); } });
  const response = await handleEnquiry(request(), backend);
  assert.equal(response.status, 503);
  assert.doesNotMatch((await response.json()).message, /has received/);
  assert.ok(!calls.some(([name]) => name === 'notify'));
});

test('attachment gating, content validation, and private upload order', async () => {
  const pdf = new File(['%PDF-1.7\nExample\n%%EOF'], 'brief.pdf', { type: 'application/pdf' });
  const spoof = new File(['MZ synthetic executable'], 'fake.pdf', { type: 'application/pdf' });
  const zip = new File(['PK\u0003\u0004not-a-word-document'], 'fake.docx');
  assert.equal(await validateAttachment(spoof), null);
  assert.equal(await validateAttachment(zip), null);
  assert.equal(await validateAttachment(new File([new Uint8Array(maxAttachmentBytes + 1)], 'large.pdf')), null);
  assert.equal((await handleEnquiry(request({}, pdf), fixture().backend)).status, 422);

  const { calls, backend } = fixture({ attachmentsEnabled: async () => true });
  assert.equal((await handleEnquiry(request({}, spoof), backend)).status, 422);
  assert.deepEqual(calls, []);
  assert.equal((await handleEnquiry(request({}, pdf), backend)).status, 201);
  assert.deepEqual(calls.map(([name]) => name), ['rate', 'upload', 'store', 'notify']);
  assert.match(calls[1][1], /^enquiries\/[0-9a-f-]+\.pdf$/);
  assert.equal(calls[2][4].path, calls[1][1]);
});
