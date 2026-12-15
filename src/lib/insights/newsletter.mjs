import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { z } from 'zod';
import { contactProviders } from '../contact/providers.mjs';

const schema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
  consent: z.literal(true),
  website: z.literal(''),
});

export function newsletterConfig() {
  const key = process.env.RESEND_API_KEY ?? '';
  const segment = process.env.RESEND_NEWSLETTER_SEGMENT_ID ?? '';
  const guard = contactProviders();
  const origin = URL.canParse(guard.allowedOrigin ?? '') ? new URL(guard.allowedOrigin ?? '').origin : '';
  return {
    key, segment, guard, origin,
    enabled: process.env.INSIGHTS_NEWSLETTER_ENABLED === '1' &&
      guard.ready && origin.startsWith('https://') && Boolean(key) && z.uuid().safeParse(segment).success,
  };
}

/** @param {string} email @param {string} segment @param {(path: string, init?: RequestInit) => Promise<Response>} api */
export async function registerSubscriber(email, segment, api) {
  const path = `/contacts/${encodeURIComponent(email)}`;
  const contact = await api(path);
  if (contact.status === 404) {
    const created = await api('/contacts', {
      method: 'POST',
      body: JSON.stringify({ email, unsubscribed: false, segments: [{ id: segment }] }),
    });
    if (!created.ok && created.status !== 409) throw new Error('Newsletter subscriber could not be created');
    if (created.ok) return;
    // Recheck on a concurrent creation. Never reset an existing global opt-out.
    return addExisting(await api(path));
  }
  return addExisting(contact);

  /** @param {Response} response */
  async function addExisting(response) {
    if (!response.ok) throw new Error('Newsletter subscriber could not be verified');
    const record = await response.json();
    if (record.unsubscribed === true) return;
    if (record.unsubscribed !== false) throw new Error('Newsletter contact response was invalid');

    const membership = await api(`${path}/segments`);
    if (!membership.ok) throw new Error('Newsletter membership could not be verified');
    const segments = (await membership.json()).data;
    if (!Array.isArray(segments)) throw new Error('Newsletter membership response was invalid');
    if (segments.some(item => item.id === segment)) return;
    const added = await api(`${path}/segments/${encodeURIComponent(segment)}`, { method: 'POST' });
    if (!added.ok && added.status !== 409) throw new Error('Newsletter membership could not be saved');
  }
}

/** @param {Request} request @param {ReturnType<typeof newsletterConfig>} config @param {typeof fetch} send */
export async function handleNewsletter(request, config = newsletterConfig(), send = fetch) {
  const respond = (status = 503, message = 'We couldn’t process your request. Please try again later.') =>
    Response.json({ message }, { status });

  if (!config.enabled) return respond();
  const origin = request.headers.get('origin');
  if (!origin || origin !== config.origin) return respond(403, 'Please subscribe from the Insights page.');
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') ?? '')) return respond(415, 'Unsupported submission format.');

  let raw = '';
  let bytes = 0;
  const decoder = new TextDecoder();
  const reader = request.body?.getReader();
  if (!reader) return respond(400, 'Enter a valid email address and provide consent.');
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 2048) {
        await reader.cancel();
        return respond(413, 'This request was too large.');
      }
      raw += decoder.decode(value, { stream: true });
    }
  } catch {
    return respond(400, 'This request could not be read.');
  } finally {
    reader.releaseLock();
  }

  let parsed;
  try {
    parsed = schema.safeParse(JSON.parse(raw + decoder.decode()));
  } catch {
    return respond(400, 'Enter a valid email address and provide consent.');
  }
  if (!parsed.success) return respond(400, 'Enter a valid email address and provide consent.');

  const { guard, key, segment } = config;
  const header = guard.trustedIpHeader ? request.headers.get(guard.trustedIpHeader)?.split(',')[0].trim() : '';
  const visitor = isIP(header || '') ? header : 'unverified';
  const rateKey = createHmac('sha256', guard.rateSecret).update(`newsletter:${visitor}`).digest('hex');
  try {
    if (!await guard.rate(rateKey, 8)) return respond(429, 'Too many requests. Please try again later.');
    await registerSubscriber(parsed.data.email, segment, (path, init) => send(`https://api.resend.com${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(6500),
    }));
    return respond(200, 'Your subscription request has been processed.');
  } catch {
    return respond();
  }
}
