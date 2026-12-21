import assert from 'node:assert/strict';
import test from 'node:test';
import { canonicalUrl, parseSiteOrigin, productionOrigin, resolveSeoEnvironment } from '../src/config/seo-origin.mjs';
import { robotsPolicy, sitemapPaths } from '../src/lib/seo/policy.mjs';

const ready = { NODE_ENV: 'production', SEO_DEPLOYMENT_ENV: 'production', NEXT_PUBLIC_SITE_URL: productionOrigin };

test('SEO URLs are canonical, absolute and independent of request hosts', () => {
  assert.equal(productionOrigin, 'https://www.sebslabs.com');
  assert.equal(canonicalUrl('/'), productionOrigin + '/');
  assert.equal(canonicalUrl('/about/'), productionOrigin + '/about');
  for (const unsafe of ['//example.test', '/\\example.test', 'https://example.test/', '/about?draft=1', '/about#name']) {
    assert.throws(() => canonicalUrl(unsafe), TypeError);
  }
  for (const invalid of ['not a URL', 'ftp://www.sebslabs.com', 'https://user@www.sebslabs.com', productionOrigin + '/about', productionOrigin + '?foo=bar']) {
    assert.equal(parseSiteOrigin(invalid), null);
  }
  assert.equal(parseSiteOrigin(productionOrigin + '/'), productionOrigin);
});

test('indexing fails closed unless deployment and origin agree', () => {
  assert.equal(resolveSeoEnvironment(ready).indexable, true);
  assert.equal(resolveSeoEnvironment({ ...ready, VERCEL_ENV: 'production' }).indexable, true);
  for (const changes of [
    { SEO_DEPLOYMENT_ENV: undefined }, { SEO_DEPLOYMENT_ENV: 'preview' }, { SEO_DEPLOYMENT_ENV: 'staging' },
    { SEO_DEPLOYMENT_ENV: 'typo' }, { NODE_ENV: 'development' }, { NODE_ENV: 'test' },
    { VERCEL_ENV: 'preview' }, { CONTEXT: 'deploy-preview' }, { NEXT_PUBLIC_SITE_URL: undefined },
    { NEXT_PUBLIC_SITE_URL: 'http://localhost:3000' }, { NEXT_PUBLIC_SITE_URL: 'https://sebslabs.com' },
  ]) {
    assert.equal(resolveSeoEnvironment({ ...ready, ...changes }).indexable, false, JSON.stringify(changes));
  }
  assert.equal(resolveSeoEnvironment({ ...ready, NODE_ENV: 'development' }).mode, 'development');
});

test('Vercel production uses the built-in environment independently of legacy settings', () => {
  const env = { NODE_ENV: 'production', VERCEL_ENV: 'production' };
  for (const overrides of [
    {}, { NEXT_PUBLIC_SITE_URL: productionOrigin }, { NEXT_PUBLIC_SITE_URL: 'https://sebslabs.com' },
    { NEXT_PUBLIC_SITE_URL: 'http://localhost:3000', SEO_DEPLOYMENT_ENV: 'preview' },
    { SEO_DEPLOYMENT_ENV: 'staging', CONTEXT: 'deploy-preview' },
  ]) {
    const { indexable } = resolveSeoEnvironment({ ...env, ...overrides });
    assert.equal(indexable, true);
    assert.equal(robotsPolicy(indexable, canonicalUrl('/sitemap.xml')).sitemap, productionOrigin + '/sitemap.xml');
    assert.ok(sitemapPaths(indexable, []).length > 0);
  }
  assert.equal(resolveSeoEnvironment({ ...env, NODE_ENV: 'development' }).indexable, false);
});

test('Vercel preview, development and unknown environments cannot opt into indexing', () => {
  for (const VERCEL_ENV of ['preview', 'development', 'unknown', '']) {
    const { indexable } = resolveSeoEnvironment({ ...ready, VERCEL_ENV });
    assert.equal(indexable, false);
    assert.deepEqual(sitemapPaths(indexable, []), []);
    assert.equal(robotsPolicy(indexable, canonicalUrl('/sitemap.xml')).sitemap, undefined);
  }
});

test('robots preserves technical exclusions for explicit search groups and blocks training', () => {
  const sitemap = canonicalUrl('/sitemap.xml');
  const rules = robotsPolicy(true, sitemap);
  assert.equal(rules.sitemap, sitemap);
  const search = rules.rules[0];
  assert.ok(['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'Applebot', 'ChatGPT-User'].every(agent => search.userAgent.includes(agent)));
  assert.ok(search.disallow.includes('/api'));
  assert.ok(!search.disallow.includes('/lab'));
  assert.ok(!search.disallow.includes('/insights'));
  assert.ok(rules.rules[1].userAgent.includes('GPTBot'));
  assert.ok(rules.rules[1].userAgent.includes('Applebot-Extended'));
  assert.equal(rules.rules[1].disallow, '/');
  assert.equal(robotsPolicy(false, sitemap).sitemap, undefined);
});

test('sitemap excludes empty areas and uses only real publication dates', () => {
  assert.deepEqual(sitemapPaths(false, []), []);
  assert.deepEqual(sitemapPaths(true, []).map(entry => entry.path), ['/', '/about', '/contact', '/insights', '/services']);
  const records = [
    { slug: 'pending', category: 'company-news', publishedAt: null, updatedAt: null },
    { slug: 'published-example', category: 'software-engineering', publishedAt: '2026-11-01', updatedAt: '2026-11-05' },
  ];
  const entries = sitemapPaths(true, records);
  assert.ok(entries.some(item => item.path === '/insights'));
  assert.ok(entries.some(item => item.path === '/insights/category/software-engineering'));
  assert.ok(!entries.some(item => item.path.includes('company-news') || item.path.includes('pending')));
  assert.deepEqual(entries.at(-1), { path: '/insights/published-example', lastModified: '2026-11-05' });
});
