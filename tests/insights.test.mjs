import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { categories, filterInsights, headingId, isPublicInsight, legacyCategory, readingMinutes, visibleInsights } from '../src/lib/insights/catalog.ts';
import { handleNewsletter, registerSubscriber } from '../src/lib/insights/newsletter.mjs';

const article = (id, status, publishedAt, fields = {}) => ({
  id, status, publishedAt, approvedAt: publishedAt ? '2023-12-31' : null, updatedAt: null,
  title: 'Cloud readiness', excerpt: 'Planning business continuity',
  category: 'cloud-devops', ...fields,
});

test('public visibility excludes draft, archived, future-dated and undated articles', () => {
  const records = [
    article('draft', 'draft', null),
    article('review', 'in-review', null),
    article('approved', 'approved', null, { approvedAt: '2024-01-01' }),
    article('archived', 'archived', '2024-01-01'),
    article('public', 'published', '2024-01-01'),
    article('unapproved', 'published', '2024-01-01', { approvedAt: null }),
    article('late-approval', 'published', '2024-01-01', { approvedAt: '2024-01-02' }),
    article('invalid-date', 'published', '2024-02-31'),
    article('invalid-update', 'published', '2024-01-01', { updatedAt: '2023-12-31' }),
    article('future', 'published', '2999-01-01'),
    article('undated', 'published', null),
  ];
  const buildDate = Date.UTC(2025, 0, 1);
  assert.deepEqual(visibleInsights(records, false, buildDate).map(item => item.id), ['public']);
  assert.deepEqual(visibleInsights(records, true, buildDate).map(item => item.id), ['draft', 'review', 'approved', 'public']);
  assert.equal(isPublicInsight(article('same-day', 'published', '2024-01-02', { approvedAt: '2024-01-02' }), Date.UTC(2024, 0, 2)), true);
});

test('filters title, excerpt and category without mutating source order', () => {
  const older = article('old', 'published', '2024-01-01');
  const newer = article('new', 'published', '2024-02-01', { title: 'Cloud migration' });
  const list = [older, newer];
  assert.deepEqual(filterInsights(list, 'cloud-devops', 'DEVOPS continuity'), [newer, older]);
  assert.deepEqual(filterInsights(list, '', 'readiness'), [older]);
  assert.deepEqual(filterInsights(list, '', 'cloud', true), [older, newer]);
  assert.deepEqual(filterInsights(list, 'cybersecurity'), []);
  assert.equal(Object.keys(categories).length, 8);
  assert.equal(legacyCategory('technology-infrastructure'), 'enterprise-technology');
  assert.equal(legacyCategory('constructor'), undefined);
  assert.equal(readingMinutes(441), 3);
  assert.equal(headingId('Planning & Review'), 'planning-review');
});

test('editorial package includes thirty planned drafts and two preserved companion drafts', async () => {
  const catalog = await readFile(new URL('../src/lib/insights/editorial-index.ts', import.meta.url), 'utf8');
  const repository = await readFile(new URL('../src/lib/insights/repository.ts', import.meta.url), 'utf8');
  const files = await readdir(new URL('../src/content/insights/', import.meta.url));
  assert.equal(files.filter(name => name.endsWith('.mdx')).length, 32);
  assert.equal((catalog.match(/publication: draft/g) ?? []).length, 32);
  for (const name of files) {
    const body = await readFile(new URL(`../src/content/insights/${name}`, import.meta.url), 'utf8');
    assert.ok(body.split(/\s+/).length >= 180, name);
    assert.match(body, /^## /m);
    assert.ok(repository.includes(name), name);
  }
});

const config = { key: 'fixture', segment: 'segment', enabled: true, origin: 'https://example.test', guard: {
  allowedOrigin: 'https://example.test', rateSecret: 'fixture', trustedIpHeader: '', rate: async () => true,
} };
const request = (body, origin = 'https://example.test') => new Request('https://example.test/api/newsletter', {
  method: 'POST', headers: { origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});
const valid = { email: ' Executive@Example.test ', consent: true, website: '' };

test('newsletter rejects unconfigured, unconsented, spam and cross-origin submissions', async () => {
  const noNetwork = async () => assert.fail('Provider must not be called');
  assert.equal((await handleNewsletter(request(valid), { ...config, enabled: false }, noNetwork)).status, 503);
  assert.equal((await handleNewsletter(request({ ...valid, consent: false }), config, noNetwork)).status, 400);
  assert.equal((await handleNewsletter(request({ ...valid, website: 'spam' }), config, noNetwork)).status, 400);
  assert.equal((await handleNewsletter(request(valid, 'https://evil.test'), config, noNetwork)).status, 403);
  assert.equal((await handleNewsletter(request({ ...valid, email: 'x'.repeat(3000) }), config, noNetwork)).status, 413);
  assert.equal((await handleNewsletter(request(valid), { ...config, guard: { ...config.guard, rate: async () => false } }, noNetwork)).status, 429);
});

test('newsletter registers only after provider success and respects an existing opt-out', async () => {
  const calls = [];
  const provider = async (path, init) => {
    calls.push([path, init.method]);
    if (path.endsWith('/contacts')) {
      assert.equal(JSON.parse(init.body).email, 'executive@example.test');
      return new Response(null, { status: 201 });
    }
    return new Response(null, { status: 404 });
  };
  assert.equal((await handleNewsletter(request(valid), config, provider)).status, 200);
  assert.equal(calls.length, 2);
  assert.equal((await handleNewsletter(request(valid), config, async () => new Response(null, { status: 500 }))).status, 503);
  await registerSubscriber('person@example.test', 'segment', async (path, options) => {
    assert.equal(path, '/contacts/person%40example.test');
    assert.equal(options, undefined);
    return Response.json({ unsubscribed: true });
  });
});

test('an existing subscriber is not registered twice', async () => {
  await registerSubscriber('person@example.test', 'segment', async (path, options) => {
    assert.equal(options, undefined);
    return Response.json(path.endsWith('/segments') ? { data: [{ id: 'segment' }] } : { unsubscribed: false });
  });
});

