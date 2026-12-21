import { chatSchema, languageOf, maxAnswer, notices } from './contract.mjs';
import { systemInstructions } from './instructions.mjs';

const noCache = { 'Cache-Control': 'no-store' };
const providerFailures = new Map([
  [400, 'request_or_model'], [401, 'authentication'], [402, 'credits'], [403, 'permission'],
  [404, 'no_matching_endpoint'], [429, 'rate_limit'], [500, 'internal'], [502, 'gateway'], [503, 'unavailable'],
]);

/** @param {unknown} error @param {AbortSignal} signal */
function reportProvider(error, signal) {
  const code = error instanceof Error && 'status' in error ? Number(error.status) : 0;
  const status = providerFailures.has(code) ? code : 0;
  const category = error instanceof Error && 'category' in error ? String(error.category) : '';
  const failure = ['token_limit', 'provider_stream_error', 'incomplete_stream', 'empty_completion'].includes(category)
    ? category : 'network_or_invalid_stream';
  console.warn('[SEBS AI] OpenRouter', status, signal.aborted ? 'aborted_or_timeout' :
    providerFailures.get(status) ?? failure);
  return status;
}

const maximumBytes = 42_000;

/** @param {Request} request */
async function readJson(request) {
  if (Number(request.headers.get('content-length')) > maximumBytes) throw new RangeError();
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Missing body.');
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      size += value.byteLength;
      if (size > maximumBytes) { await reader.cancel(); throw new RangeError(); }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

/** @param {string} text */
export function redactContact(text) {
  return text.replace(/[\w.+%'-]+@[\w.-]+\.[a-z]{2,}/gi, '[email removed]')
    .replace(/(?:\+?\d[\s().-]*){8,15}\d(?!\d)/g, '[number removed]')
    .replace(/\b(?:sk-(?:or-)?|sb_secret_|re_)[a-z\d_-]{12,}\b/gi, '[credential removed]');
}

/**
 * @param {Request} request
 * @param {{provider: ReturnType<typeof import('./provider.mjs').openRouterProvider>,
 * usage: ReturnType<typeof import('./usage.mjs').usageMonitor>, origin?:string,
 * knowledge: (query: string) => object}} dependencies
 */
export async function handleChat(request, { provider, usage, origin, knowledge }) {
  const fail = (/** @type {number} */ status, /** @type {string} */ message) =>
    Response.json({ message }, { status, headers: noCache });
  const expectedOrigin = origin || request.url;
  if (!URL.canParse(expectedOrigin)) return fail(503, notices.en.unavailable);
  if (!request.headers.get('origin') || request.headers.get('origin') !== new URL(expectedOrigin).origin) {
    return fail(403, notices.en.unavailable);
  }
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') ?? '')) return fail(415, notices.en.invalid);
  let body;
  try {
    body = await readJson(request);
  } catch (error) {
    return fail(error instanceof RangeError ? 413 : 400, notices.en.invalid);
  }
  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) return fail(400, notices.en.invalid);
  const { messages, language } = parsed.data;
  const latest = messages.at(-1)?.content || '';
  const detected = languageOf(latest, language);
  const notice = notices[detected];
  if (!provider.ready || !usage.ready) {
    console.warn('[SEBS AI] configuration', { providerReady: provider.ready, quotaReady: usage.ready });
    return fail(503, notice.unavailable);
  }

  try {
    if (!await usage.reserve(request)) {
      console.warn('[SEBS AI] quota limit');
      return fail(429, notice.limit);
    }
  } catch {
    console.warn('[SEBS AI] quota service unavailable');
    return fail(503, notice.unavailable);
  }

  const cancel = new AbortController();
  const signal = AbortSignal.any([cancel.signal, request.signal, AbortSignal.timeout(process.env.NODE_ENV === 'development' ? 90_000 : 55_000)]);
  const clean = messages.map(({ role, content }) => ({ role, content: redactContact(content) }));
  const reference = knowledge(clean.filter(message => message.role === 'user').slice(-2).map(message => message.content).join(' '));
  const responseLanguage = detected === 'ta' ? 'Tamil (?????)' : detected === 'si' ? 'Sinhala (?????)' : 'English';
  const input = [
    { role: 'system', content: systemInstructions + '\nVisitor language hint: ' + detected + '\nCompany reference data (JSON): ' + JSON.stringify(reference) +
      '\nRespond in ' + responseLanguage + ' for this turn. Follow the latest explicit language request. Never continue in the previous language after a switch.' },
    ...clean,
  ];
  const iterator = provider.stream(input, signal);
  const encoder = new TextEncoder();
  let count = 0;
  let initial;
  try {
    initial = await iterator.next();
    if (initial.done) throw Object.assign(new Error('Empty completion'), { category: 'empty_completion' });
  } catch (error) {
    if (reportProvider(error, signal) === 429) return fail(429, notice.limit);
    return fail(503, notice.unavailable);
  }

  const bodyStream = new ReadableStream({
    async pull(controller) {
      const write = (/** @type {object} */ frame) => controller.enqueue(encoder.encode(JSON.stringify(frame) + '\n'));
      try {
        const next = initial ?? await iterator.next();
        initial = undefined;
        if (next.done) {
          write({ type: 'done' });
          controller.close();
          return;
        }
        const chunk = next.value.slice(0, maxAnswer - count);
        count += chunk.length;
        write({ type: 'delta', text: chunk });
        if (count >= maxAnswer) {
          await iterator.return(undefined);
          write({ type: 'error', text: notice.unavailable });
          controller.close();
        }
      } catch (error) {
        if (cancel.signal.aborted) return;
        if (request.signal.aborted) { controller.close(); return; }
        const status = reportProvider(error, signal);
        write({ type: 'error', text: status === 429 ? notice.limit : notice.unavailable });
        controller.close();
      }
    },
    async cancel() {
      cancel.abort();
      await iterator.return(undefined).catch(() => {});
    },
  });

  return new Response(bodyStream, {
    headers: { ...noCache, 'Content-Type': 'application/x-ndjson; charset=utf-8', 'X-Accel-Buffering': 'no' },
  });
}
