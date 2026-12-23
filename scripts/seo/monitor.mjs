import { productionOrigin } from '../../src/config/seo-origin.mjs';
import { indexNowKey, keyPath } from '../../src/config/indexnow.mjs';

const base = process.env.SEO_MONITOR_ORIGIN || productionOrigin;
const requiredIcons = [
  ['/favicon.ico', /image\/(x-icon|vnd\.microsoft\.icon)/i],
  ['/favicon.svg', /image\/svg\+xml/i],
  ['/favicon-48x48.png', /image\/png/i],
  ['/favicon-96x96.png', /image\/png/i],
  ['/favicon-192x192.png', /image\/png/i],
  ['/favicon-512x512.png', /image\/png/i],
  ['/apple-touch-icon.png', /image\/png/i],
  ['/images/seo/sebs-labs-brand.png', /image\/png/i],
  ['/images/seo/sebs-labs-social.png', /image\/png/i],
];

const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

const get = (url, opts = {}) =>
  fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15_000), ...opts });

const matchAttr = (html, re) => (html.match(re) || [])[1] ?? '';

async function checkRobots() {
  const res = await get(`${base}/robots.txt`);
  if (res.status !== 200) return fail(`robots.txt returned HTTP ${res.status}`);
  const text = await res.text();
  if (!/Sitemap:\s*https:\/\/www\.sebslabs\.com\/sitemap\.xml/i.test(text)) {
    fail('robots.txt is missing Sitemap directive');
  }
  if (/User-Agent:\s*\*[\s\S]*?Disallow:\s*\/\s*(?:\r?\n|$)/i.test(text.split(/User-Agent:\s*GPTBot/i)[0])) {
    fail('robots.txt may disallow root for *');
  }
  console.log('OK robots.txt');
}

async function checkVerificationFiles() {
  const idx = await get(`${base}${keyPath}`);
  if (idx.status !== 200) fail(`IndexNow key returned HTTP ${idx.status}`);
  else {
    const body = await idx.text();
    if (body !== indexNowKey) fail('IndexNow key file body mismatch');
    const rev = idx.headers.get('x-indexnow-revision');
    if (!rev) warn('IndexNow proof missing X-IndexNow-Revision header');
    else console.log(`OK IndexNow key (revision: ${rev})`);
  }

  const bing = await get(`${base}/BingSiteAuth.xml`);
  if (bing.status !== 200) fail(`BingSiteAuth.xml returned HTTP ${bing.status}`);
  else console.log('OK BingSiteAuth.xml');
}

async function checkIcons() {
  for (const [path, ctRe] of requiredIcons) {
    const res = await get(`${base}${path}`);
    const ct = res.headers.get('content-type') || '';
    if (res.status !== 200) fail(`Asset ${path} returned HTTP ${res.status}`);
    else if (!ctRe.test(ct)) fail(`Asset ${path} unexpected content-type: ${ct}`);
    await res.body?.cancel();
  }
  console.log(`Checked ${requiredIcons.length} favicon/SEO image assets`);
}

async function checkSitemapAndPages() {
  const res = await get(`${base}/sitemap.xml`);
  if (res.status !== 200) return fail(`sitemap.xml returned HTTP ${res.status}`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  if (urls.length === 0) return fail('sitemap.xml contains 0 URLs');
  console.log(`OK sitemap.xml (${urls.length} URLs)`);

  const internalLinks = new Set();

  for (const url of urls) {
    const page = await get(url);
    const xRobots = page.headers.get('x-robots-tag') || '';
    if (page.status !== 200) {
      fail(`Sitemap URL ${url} returned HTTP ${page.status}`);
      await page.body?.cancel();
      continue;
    }
    if (/noindex/i.test(xRobots)) fail(`Accidental X-Robots-Tag noindex on ${url}`);
    const html = await page.text();
    const robots = matchAttr(html, /<meta[^>]*name="robots"[^>]*content="([^"]*)"/i);
    if (/noindex/i.test(robots)) fail(`Accidental meta robots noindex on ${url}`);
    const canonical = matchAttr(html, /<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i);
    if (canonical !== url) fail(`Canonical mismatch on ${url}: got "${canonical}"`);
    const title = matchAttr(html, /<title>(.*?)<\/title>/i);
    if (!title) fail(`Missing <title> on ${url}`);

    const ldBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gis)].map((m) => m[1]);
    if (ldBlocks.length === 0) fail(`Missing JSON-LD on ${url}`);
    let hasOrg = false;
    let hasWebSite = false;
    let hasBreadcrumb = false;
    for (const block of ldBlocks) {
      try {
        const parsed = JSON.parse(block);
        const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        if (parsed['@context'] !== 'https://schema.org') fail(`Invalid JSON-LD @context on ${url}`);
        for (const node of graph) {
          if (node['@type'] === 'Organization') {
            hasOrg = true;
            if (node.logo?.url !== `${base}/favicon-512x512.png`) {
              warn(`Organization.logo.url is "${node.logo?.url}" (expected ${base}/favicon-512x512.png)`);
            }
          }
          if (node['@type'] === 'WebSite') hasWebSite = true;
          if (node['@type'] === 'BreadcrumbList') hasBreadcrumb = true;
          if (node['@type'] === 'WebSite' && node.alternateName === 'sebslabs.com') {
            warn(`WebSite alternateName still set to domain on ${url}`);
          }
        }
      } catch (e) {
        fail(`Invalid JSON-LD on ${url}: ${e.message}`);
      }
    }
    if (!hasOrg || !hasWebSite) fail(`Missing Organization/WebSite JSON-LD on ${url}`);
    if (url !== `${base}/` && !hasBreadcrumb) fail(`Missing BreadcrumbList JSON-LD on ${url}`);

    for (const m of html.matchAll(/<a[^>]*href="(\/[^"#?]*)"/gi)) {
      const target = m[1];
      if (!target.startsWith('//')) internalLinks.add(target);
    }
  }

  // Check all discovered internal links not already verified in sitemap
  const sitemapSet = new Set(urls);
  for (const path of [...internalLinks].sort()) {
    const full = `${base}${path}`;
    if (sitemapSet.has(full)) continue;
    const resLink = await get(full);
    if (resLink.status >= 400) fail(`Broken internal link ${path} (HTTP ${resLink.status})`);
    await resLink.body?.cancel();
  }
  console.log(`Checked ${urls.length} sitemap pages and ${internalLinks.size} unique internal link targets`);
}

async function main() {
  console.log(`SEBS Labs SEO monitor against ${base}`);
  await checkRobots();
  await checkVerificationFiles();
  await checkIcons();
  await checkSitemapAndPages();

  if (warnings.length) {
    console.warn('\nWarnings:');
    for (const w of warnings) console.warn('  -', w);
  }
  if (errors.length) {
    console.error('\nFailures:');
    for (const e of errors) console.error('  -', e);
    process.exitCode = 1;
  } else {
    console.log('\nAll SEO monitoring checks passed.');
  }
}

main().catch((err) => {
  console.error('SEO monitor error:', err.message);
  process.exit(1);
});
