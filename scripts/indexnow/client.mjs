import { setTimeout as sleep } from 'node:timers/promises';
import { productionOrigin } from '../../src/config/seo-origin.mjs';
import { indexNowKey, keyPath } from '../../src/config/indexnow.mjs';
import { blockedByRobots, isPublicUrl, pageFingerprint, sitemapEntries } from './inventory.mjs';

const endpoint = 'https://api.indexnow.org/indexnow';
const keyLocation = productionOrigin + keyPath;
const maxBatch = 10_000;

export function productionRun(env, event) {
  if (env.INDEXNOW_ENABLED !== 'true' || env.NODE_ENV !== 'production' ||
      env.GITHUB_ACTIONS !== 'true' || env.GITHUB_REF !== 'refs/heads/main' ||
      env.GITHUB_REPOSITORY !== 'achintharandev5-boop/sebs' ||
      !/^[a-f0-9]{40}$/.test(env.GITHUB_SHA ?? '') ||
      (env.VERCEL_ENV && env.VERCEL_ENV !== 'production')) return false;
  if (env.GITHUB_EVENT_NAME === 'workflow_dispatch') return true;
  return env.GITHUB_EVENT_NAME === 'repository_dispatch' &&
    event?.action === 'vercel.deployment.success' &&
    event.client_payload?.environment === 'production' &&
    event.client_payload?.git?.sha === env.GITHUB_SHA;
}

function retryDelay(response, attempt) {
  const retry = response?.headers.get('retry-after');
  if (retry) {
    const ms = /^\d+$/.test(retry) ? Number(retry) * 1000 : Date.parse(retry) - Date.now();
    if (Number.isFinite(ms)) return Math.max(1000, ms);
  }
  return (response?.status === 429 ? 10_000 : 1000) * 2 ** attempt;
}

async function request(url, options, { fetchImpl, wait, log }) {
  for (let attempt = 0; ; attempt++) {
    let response;
    try {
      response = await fetchImpl(url, { ...options, redirect: 'manual', signal: AbortSignal.timeout(20_000) });
    } catch (error) {
      if (attempt >= 3) throw error;
    }
    if (response && response.status !== 429 && response.status !== 408 && response.status < 500) return response;
    await response?.body?.cancel();
    const delay = retryDelay(response, attempt);
    if (attempt >= 3 || delay > 60_000) {
      throw new Error(`Request deferred (HTTP ${response?.status ?? 'network error'}). Retry after ${delay} ms or later.`);
    }
    log(`Retry ${attempt + 1} after ${delay} ms (${response?.status ?? 'network error'})`);
    await wait(delay);
  }
}

async function verifyDeployment(revision, io) {
  const response = await request(keyLocation, {}, io);
  if (response.status !== 200 || response.headers.get('x-indexnow-revision') !== revision ||
      blockedByRobots(response.headers.get('x-robots-tag')) || await response.text() !== indexNowKey) {
    throw new Error('Production key or deployment revision mismatch. No submission sent.');
  }
}

async function readInventory(previous, io) {
  const response = await request(productionOrigin + '/sitemap.xml', {}, io);
  if (response.status !== 200 || blockedByRobots(response.headers.get('x-robots-tag'))) {
    throw new Error('Production sitemap unavailable or non-indexable');
  }
  const entries = sitemapEntries(await response.text());
  const current = {};
  const deleted = [];
  for (const [url, lastModified] of entries) {
    const page = await request(url, {}, io);
    if (page.status !== 200) throw new Error(`Sitemap page returned ${page.status}: ${url}`);
    if (blockedByRobots(page.headers.get('x-robots-tag'))) {
      await page.body?.cancel();
      continue;
    }
    const hash = pageFingerprint(url, await page.text(), lastModified);
    if (hash) current[url] = hash;
  }
  if (!current[productionOrigin + '/']) throw new Error('Production homepage is not indexable');
  for (const [url, hash] of Object.entries(previous)) {
    if (!isPublicUrl(url) || !/^[a-f0-9]{64}$/.test(hash)) throw new Error('Invalid IndexNow snapshot');
    if (entries.has(url)) continue;
    const removed = await request(url, {}, io);
    await removed.body?.cancel();
    if ([404, 410].includes(removed.status)) deleted.push(url);
    else if (removed.status !== 200 && ![301, 308].includes(removed.status)) {
      throw new Error(`Cannot confirm removal: HTTP ${removed.status} for ${url}`);
    }
  }
  return { current, deleted };
}

// Accept one canonical URL, a list, or no URL argument for the full inventory.
// Only the production job can send. The transport is injectable for offline tests.
export async function submitIndexNow({
  urls, changedOnly = false, previous = {}, env = process.env, event,
  fetchImpl = fetch, wait = sleep, log = console.info,
} = {}) {
  if (!productionRun(env, event)) throw new Error('IndexNow requires an enabled production workflow on main');
  const io = { fetchImpl, wait, log };
  await verifyDeployment(env.GITHUB_SHA, io);
  const { current, deleted } = await readInventory(previous, io);
  const active = Object.keys(current);
  const added = active.filter(url => !previous[url]);
  const updated = active.filter(url => previous[url] && current[url] !== previous[url]);
  const eligible = new Set([...active, ...deleted]);
  const selected = urls === undefined
    ? (changedOnly ? [...added, ...updated, ...deleted] : [...eligible])
    : [...new Set(Array.isArray(urls) ? urls : [urls])];
  if (selected.some(url => !isPublicUrl(url) || !eligible.has(url))) {
    throw new Error('Requested URL is outside the verified public inventory');
  }
  log(`IndexNow: ${active.length} eligible, ${added.length} new, ${updated.length} updated, ${deleted.length} deleted, ${selected.length} selected`);
  for (let start = 0; start < selected.length; start += maxBatch) {
    // Check again in case a newer release reached the alias during the crawl.
    await verifyDeployment(env.GITHUB_SHA, io);
    const urlList = selected.slice(start, start + maxBatch);
    const response = await request(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(productionOrigin).hostname, key: indexNowKey, keyLocation, urlList }),
    }, io);
    await response.body?.cancel();
    if (![200, 202].includes(response.status)) throw new Error(`IndexNow rejected batch: HTTP ${response.status}`);
    log(`IndexNow HTTP ${response.status} for ${urlList.length} URL(s)${response.status === 202 ? ' (key validation pending)' : ''}`);
    for (const url of urlList) log(`${current[url] ? 'Submitted' : 'Removed'} ${url}`);
  }
  return { current, selected };
}
