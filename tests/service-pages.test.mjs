import assert from 'node:assert/strict';
import test from 'node:test';
import { canonicalUrl } from '../src/config/seo-origin.mjs';
import { serviceCategories } from '../src/config/homepage-redesign.ts';
import { robotsPolicy, sitemapPaths } from '../src/lib/seo/policy.mjs';
import { serviceContent } from '../src/lib/services/content.ts';

const slugList = [
  'custom-software-development', 'website-development', 'web-application-development', 'mobile-app-development',
  'ai-automation', 'ai-agents', 'saas-development', 'cloud-devops', 'networking-infrastructure', 'hardware-solutions',
  'cybersecurity', 'it-support', 'technology-consulting', 'ui-ux-design', 'api-system-integration',
];

test('service inventory exactly matches the requested routes and approved offerings', () => {
  assert.deepEqual(serviceContent.map(service => service.slug).sort(), [...slugList].sort());
  assert.equal(new Set(serviceContent.map(service => service.intent)).size, slugList.length);
  assert.equal(new Set(serviceContent.map(service => service.intro)).size, slugList.length);
  for (const service of serviceContent) {
    const catalogueEntries = serviceCategories.flatMap(category => category.capabilities).filter(name => name === service.name);
    assert.equal(catalogueEntries.length, 1, service.slug);
    assert.ok(service.faq.length >= 2 && service.faq.every(({ question, answer }) => question.endsWith('?') && answer.length > 40), service.slug);
    for (const key of ['includes', 'problems', 'capabilities', 'technologies', 'process', 'benefits']) {
      assert.ok(service[key].length >= 2, service.slug + ' ' + key);
    }
  }
});

test('service search descriptions are distinct from visible introductions and each other', () => {
  const descriptions = serviceContent.map(service => service.metaDescription);
  assert.equal(new Set(descriptions).size, serviceContent.length);
  for (const service of serviceContent) {
    assert.ok(service.metaDescription.trim(), service.slug);
    assert.notEqual(service.metaDescription, service.intro);
  }
});

test('each related service exists, appears once and is different from the current service', () => {
  for (const service of serviceContent) {
    assert.equal(new Set(service.related).size, service.related.length);
    assert.ok(service.related.every(slug => slugList.includes(slug) && slug !== service.slug), service.slug);
  }
});

test('production sitemap includes the verified service routes and preview excludes them', () => {
  const paths = serviceContent.map(({ slug }) => '/services/' + slug);
  assert.deepEqual(sitemapPaths(false, [], paths), []);
  const entries = sitemapPaths(true, [], paths);
  assert.equal(entries.length, 20);
  assert.deepEqual(entries.slice(4).map(({ path }) => path), ['/services', ...paths]);
  assert.ok(entries.every(({ path, lastModified }) => canonicalUrl(path).startsWith('https://www.sebslabs.com/') && !lastModified));
});

test('AI search and retrieval agents inherit the technical route restrictions', () => {
  const [search, training] = robotsPolicy(true, canonicalUrl('/sitemap.xml')).rules;
  assert.ok(['Claude-SearchBot', 'Claude-User', 'Perplexity-User'].every(agent => search.userAgent.includes(agent)));
  assert.ok(!search.disallow.includes('/services'));
  assert.ok(search.disallow.includes('/api'));
  assert.ok(['ClaudeBot', 'GPTBot', 'Google-Extended', 'Applebot-Extended'].every(agent => training.userAgent.includes(agent)));
  assert.equal(training.disallow, '/');
});
