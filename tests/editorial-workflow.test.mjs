import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { isPublicInsight, legacyCategory, visibleInsights } from '../src/lib/insights/catalog.ts';
import { insightReading } from '../src/lib/insights/reading-manifest.ts';
import { sitemapPaths } from '../src/lib/seo/policy.mjs';

test('isolated editorial records reach public discovery only after approval and publication', () => {
  const fixture = { slug: 'fixture-only', category: 'enterprise-technology', approvedAt: null, publishedAt: null, updatedAt: null };
  const entries = [
    { ...fixture, status: 'draft' },
    { ...fixture, status: 'in-review' },
    { ...fixture, status: 'approved', approvedAt: '2025-01-01' },
    { ...fixture, status: 'published', publishedAt: '2025-01-02' },
    { ...fixture, status: 'published', approvedAt: '2025-01-01', publishedAt: '2099-01-02' },
    { ...fixture, status: 'archived', approvedAt: '2025-01-01', publishedAt: '2025-01-02' },
  ];
  const buildDate = Date.UTC(2025, 0, 2);
  assert.equal(visibleInsights(entries, false, buildDate).length, 0);
  assert.equal(visibleInsights(entries, true, buildDate).length, 3);
  const published = { ...fixture, status: 'published', approvedAt: '2025-01-01', publishedAt: '2025-01-02' };
  assert.equal(isPublicInsight(published, Date.UTC(2025, 0, 2)), true);
  const paths = sitemapPaths(true, visibleInsights([...entries, published], false, buildDate)).map(entry => entry.path);
  assert.ok(paths.includes('/insights/category/enterprise-technology'));
  assert.equal(paths.filter(path => path.endsWith('/fixture-only')).length, 1);
  assert.deepEqual(sitemapPaths(false, visibleInsights([published])), []);
  assert.equal(legacyCategory('company-news'), 'enterprise-technology');
});

test('editorial reading metadata reflects the current source text and usable H2 anchors', () => {
  const processResult = spawnSync(process.execPath, ['scripts/sync-insight-reading.mjs', '--check'], { encoding: 'utf8' });
  assert.equal(processResult.status, 0, processResult.stderr);
  for (const [slug, record] of Object.entries(insightReading)) {
    assert.ok(record.words >= 180, slug);
    assert.ok(record.headings.length >= 3, slug);
    assert.equal(new Set(record.headings).size, record.headings.length, slug);
  }
});

test('service clusters and proposed drafts use only real routes and varied commercial intent', async () => {
  const manifest = await readFile(new URL('../src/lib/insights/editorial-index.ts', import.meta.url), 'utf8');
  const serviceData = await readFile(new URL('../src/lib/services/content.ts', import.meta.url), 'utf8');
  const realSlugs = [...serviceData.matchAll(/"slug": "([^"]+)"/g)].map(match => match[1]);
  const topics = [...manifest.matchAll(/primaryKeyword: "([^"]+)"/g)].map(match => match[1]);
  const serviceReferences = [...manifest.matchAll(/services: \[([^\]]+)\]/g)].flatMap(match => [...match[1].matchAll(/"([^"]+)"/g)].map(item => item[1]));
  assert.equal(topics.length, 32);
  assert.equal(new Set(topics).size, topics.length);
  assert.deepEqual([...new Set(serviceReferences)].sort(), realSlugs.sort());
  for (const slug of realSlugs) assert.ok(serviceReferences.filter(item => item === slug).length >= 2, slug);
});
