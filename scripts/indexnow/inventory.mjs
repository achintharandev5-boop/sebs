import { createHash } from 'node:crypto';
import { parse } from 'parse5';
import { productionOrigin } from '../../src/config/seo-origin.mjs';
import { corePublicPaths } from '../../src/lib/seo/policy.mjs';

// Accept only the literal canonical URL. Never normalize a user-supplied host,
// encoded path, fragment, port or query into an allowed destination.
export function isPublicUrl(url) {
  if (typeof url !== 'string' || !url.startsWith(productionOrigin) || /[\s\\%?#]/.test(url)) return false;
  const path = url.slice(productionOrigin.length);
  return corePublicPaths.includes(path) ||
    /^\/(?:services|insights(?:\/category)?)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(path);
}

// Consume the site's single, uncompressed Next.js sitemap. Fail closed on a
// truncated document or an unexpected format rather than assuming mass deletion.
export function sitemapEntries(xml) {
  const match = xml.trim().match(/^(?:<\?xml[^?]*\?>\s*)?<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">([\s\S]*)<\/urlset>$/);
  if (!match) throw new Error('Invalid production sitemap');
  const entries = new Map();
  const rest = match[1].replace(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>\s*)?<\/url>/g,
    (_, url, lastModified) => {
      if (isPublicUrl(url)) entries.set(url, lastModified ?? '');
      return '';
    });
  if (rest.trim() || !entries.has(productionOrigin + '/')) throw new Error('Unexpected or empty production sitemap');
  return entries;
}

export function blockedByRobots(value) {
  return /\b(?:noindex|none)\b/i.test(value ?? '');
}

// Ignore hydration scripts, generated CSS identifiers and deployment-specific
// asset URLs. Include editorial text, link targets, images, metadata and JSON-LD.
export function pageFingerprint(url, html, lastModified = '') {
  const parts = [lastModified];
  const canonicals = [];
  let blocked = false;
  let hasMain = false;
  function visit(node, inMain = false) {
    const tag = node.tagName;
    const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
    if (tag === 'link' && attrs.rel === 'canonical') canonicals.push(attrs.href);
    if (tag === 'meta') {
      const name = (attrs.name || attrs.property || '').toLowerCase();
      if (['robots', 'bingbot'].includes(name) && blockedByRobots(attrs.content)) blocked = true;
      if (/^(description$|og:|twitter:)/.test(name)) parts.push([name, attrs.content]);
    }
    if (tag === 'script') {
      if (attrs.type === 'application/ld+json') parts.push(JSON.parse(node.childNodes[0].value));
      return;
    }
    if (['style', 'template', 'noscript'].includes(tag)) return;
    if (tag === 'main') hasMain = true;
    if (inMain && tag === 'a') parts.push(['link', attrs.href]);
    if (inMain && tag === 'img') parts.push(['image', attrs.src, attrs.alt]);
    if (node.nodeName === '#text' && (inMain || node.parentNode?.tagName === 'title')) {
      const text = node.value.replace(/\s+/g, ' ').trim();
      if (text) parts.push(text);
    }
    for (const child of node.childNodes ?? []) visit(child, inMain || tag === 'main');
  }
  visit(parse(html));
  if (blocked) return null;
  if (!hasMain || canonicals.length !== 1 || canonicals[0] !== url) {
    throw new Error('Missing page content or incorrect canonical for ' + url);
  }
  return createHash('sha256').update(JSON.stringify(parts)).digest('hex');
}
