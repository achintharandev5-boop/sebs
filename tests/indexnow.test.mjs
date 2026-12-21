import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { indexNowKey, keyPath } from '../src/config/indexnow.mjs';
import { productionOrigin as site } from '../src/config/seo-origin.mjs';
import { corePublicPaths } from '../src/lib/seo/policy.mjs';
import { serviceContent } from '../src/lib/services/content.ts';
import { productionRun, submitIndexNow } from '../scripts/indexnow/client.mjs';
import { isPublicUrl, pageFingerprint, sitemapEntries } from '../scripts/indexnow/inventory.mjs';

const revision = 'a'.repeat(40);
const env = {
  INDEXNOW_ENABLED: 'true', NODE_ENV: 'production', GITHUB_ACTIONS: 'true',
  GITHUB_REPOSITORY: 'achintharandev5-boop/sebs', GITHUB_REF: 'refs/heads/main',
  GITHUB_EVENT_NAME: 'repository_dispatch', GITHUB_SHA: revision,
};
const event = {
  action: 'vercel.deployment.success',
  client_payload: { environment: 'production', git: { sha: revision } },
};
const home = site + '/';
const about = site + '/about';
const post = site + '/insights/fixture';
const key = site + keyPath;
const api = 'https://api.indexnow.org/indexnow';
const sitemap = urls => '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  urls.map(url => '<url><loc>' + url + '</loc></url>').join('') + '</urlset>';
const html = (url, text = 'Public page') =>
  '<link rel="canonical" href="' + url + '"><title>SEBS Labs</title><main>' + text + '</main>';

// Every request, including the website checks, goes to this in-memory transport.
function fixture(urls = [home, about]) {
  const known = new Set(urls);
  const state = { calls: [], posts: [], responses: [], pages: new Map(), delays: [], logs: [] };
  state.run = (options = {}) => submitIndexNow({
    env, event, ...options,
    log: message => state.logs.push(message),
    wait: async delay => state.delays.push(delay),
    fetchImpl: async (url, init) => {
      state.calls.push(url);
      assert.equal(init.redirect, 'manual');
      if (url === api) {
        assert.equal(init.method, 'POST');
        assert.equal(init.headers['Content-Type'], 'application/json; charset=utf-8');
        state.posts.push(JSON.parse(init.body));
        return state.responses.shift() ?? new Response(null, { status: 200 });
      }
      if (state.pages.has(url)) {
        const response = state.pages.get(url);
        return new Response(await response.clone().text(), { status: response.status, headers: response.headers });
      }
      if (url === key) return new Response(indexNowKey, { headers: { 'X-IndexNow-Revision': revision } });
      if (url === site + '/sitemap.xml') return new Response(sitemap(urls));
      assert.ok(known.has(url), 'Unexpected request ' + url);
      return new Response(html(url));
    },
  });
  return state;
}

test('IndexNow proof is a byte-exact UTF-8 file with a matching root path', () => {
  assert.match(indexNowKey, /^[a-f0-9]{32}$/);
  assert.equal(keyPath, '/' + indexNowKey + '.txt');
  assert.deepEqual(readFileSync('public' + keyPath), Buffer.from(indexNowKey));
});

test('only enabled main production jobs can make requests', async () => {
  const f = fixture();
  assert.equal(productionRun({}, event), false);
  for (const change of [
    { INDEXNOW_ENABLED: '' }, { GITHUB_ACTIONS: undefined }, { NODE_ENV: 'development' },
    { VERCEL_ENV: 'preview' }, { VERCEL_ENV: 'development' }, { GITHUB_EVENT_NAME: 'push' },
    { GITHUB_REF: 'refs/heads/preview' }, { GITHUB_REPOSITORY: 'someone/fork' }, { GITHUB_SHA: 'b'.repeat(40) },
  ]) await assert.rejects(f.run({ env: { ...env, ...change } }), /production workflow/);
  for (const change of [
    { action: 'vercel.deployment.failed' }, { client_payload: { environment: 'preview', git: { sha: revision } } },
  ]) await assert.rejects(f.run({ event: { ...event, ...change } }), /production workflow/);
  assert.equal(f.calls.length, 0);
});

test('single URL and manual full production batches use the official endpoint and key', async () => {
  const urls = [...corePublicPaths, ...serviceContent.map(s => '/services/' + s.slug)].map(path => site + path);
  const f = fixture([...urls, about]);
  f.responses.push(new Response(null, { status: 202 }));
  await f.run({ urls: about });
  assert.deepEqual(f.posts[0], { host: 'www.sebslabs.com', key: indexNowKey, keyLocation: key, urlList: [about] });
  assert.ok(f.logs.some(line => line.includes('202')));
  await f.run({ env: { ...env, GITHUB_EVENT_NAME: 'workflow_dispatch' } });
  assert.deepEqual(f.posts[1].urlList, urls);
  assert.equal(urls.length, 20);
  await f.run({ urls: [about, home, about] });
  assert.deepEqual(f.posts[2].urlList, [about, home]);
  assert.ok(!f.logs.join('').includes(indexNowKey));
});

test('IndexNow splits a large inventory at 10,000 URLs without dropping the remainder', async () => {
  const urls = [home, ...Array.from({ length: 10_000 }, (_, i) => site + '/insights/article-' + i)];
  const f = fixture(urls);
  await f.run();
  assert.deepEqual(f.posts.map(batch => batch.urlList.length), [10_000, 1]);
  assert.deepEqual(f.posts.flatMap(batch => batch.urlList), urls);
});

test('strict host, route, sitemap and robots checks exclude unsafe or unpublished URLs', async () => {
  const invalid = ['http://localhost:3000/', 'http://www.sebslabs.com/', 'https://sebslabs.com/',
    'https://www.sebslabs.com.example.org/', 'https://user@www.sebslabs.com/', site + ':444/',
    ...['/lab/typography', '/private', '/admin', '/api/chat', '/services/../about', '/insights/%2f',
      '/insights/__unpublished__', '/contact?test=1', '/#work', '/about/', '/dashboard'].map(p => site + p)];
  for (const url of invalid) assert.equal(isPublicUrl(url), false, url);
  const f = fixture([home, about, post, ...invalid]);
  f.pages.set(about, new Response(html(about), { headers: { 'X-Robots-Tag': 'noindex' } }));
  f.pages.set(post, new Response('<meta name="robots" content="noindex,follow">' + html(post)));
  await f.run();
  assert.deepEqual(f.posts[0].urlList, [home]);
  assert.ok(invalid.every(url => !f.calls.includes(url)));
  await assert.rejects(f.run({ urls: site + '/insights/draft' }), /outside/);
  assert.equal(f.posts.length, 1);
  assert.throws(() => sitemapEntries(sitemap([])), /empty/);
  assert.throws(() => sitemapEntries(sitemap([home]).slice(0, -5)), /Invalid/);
  assert.throws(() => pageFingerprint(home, html(about)), /canonical/);
});

test('new, unchanged, edited and deleted Insights pages follow the accepted snapshot', async () => {
  const initial = await fixture([home]).run({ changedOnly: true });
  const added = fixture([home, post]);
  const first = await added.run({ changedOnly: true, previous: initial.current });
  assert.deepEqual(first.selected, [post]);
  const edited = fixture([home, post]);
  await edited.run({ changedOnly: true, previous: first.current });
  assert.equal(edited.posts.length, 0);
  edited.pages.set(post, new Response(html(post, 'Revised body')));
  const next = await edited.run({ changedOnly: true, previous: first.current });
  assert.deepEqual(next.selected, [post]);
  for (const status of [404, 410, 200, 301]) {
    const removed = fixture([home]);
    removed.pages.set(post, new Response(null, { status }));
    const result = await removed.run({ changedOnly: true, previous: next.current });
    assert.deepEqual(result.selected, [404, 410].includes(status) ? [post] : []);
    assert.deepEqual(Object.keys(result.current), [home]);
  }
  assert.equal(pageFingerprint(home, html(home)), pageFingerprint(home, html(home) + '<script>build()</script>'));
  assert.notEqual(pageFingerprint(home, html(home)), pageFingerprint(home, html(home), '2026-01-02'));
});

test('stale or missing production proof, sitemap failures and uncertain deletions stop submissions', async () => {
  for (const [url, response] of [
    [key, new Response(indexNowKey)], [key, new Response('wrong', { headers: { 'X-IndexNow-Revision': revision } })],
    [site + '/sitemap.xml', new Response(null, { status: 403 })],
    [home, new Response(null, { status: 302 })], [post, new Response(null, { status: 503 })],
  ]) {
    const f = fixture();
    f.pages.set(url, response);
    await assert.rejects(f.run({ previous: { [post]: 'e'.repeat(64) } }));
    assert.equal(f.posts.length, 0);
  }
});

test('rate limits respect Retry-After, retry counts are bounded and permanent errors fail', async () => {
  const f = fixture();
  f.responses.push(new Response(null, { status: 429, headers: { 'Retry-After': '5' } }),
    new Response(null, { status: 502 }));
  await f.run();
  assert.deepEqual(f.delays, [5000, 2000]);
  assert.deepEqual(f.posts[0], f.posts[2]);
  for (const status of [400, 403, 422, 429, 503]) {
    const rejected = fixture();
    rejected.responses = Array.from({ length: 4 }, () => new Response(null, { status, headers: { 'Retry-After': '120' } }));
    await assert.rejects(rejected.run(), new RegExp(String(status)));
    assert.equal(rejected.posts.length, 1);
  }
  const busy = fixture();
  busy.responses = Array.from({ length: 4 }, () => new Response(null, { status: 429 }));
  await assert.rejects(busy.run(), /429/);
  assert.equal(busy.posts.length, 4);
});
