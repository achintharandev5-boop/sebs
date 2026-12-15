import { chatSchema, languageOf, maxAnswer, notices } from './contract.mjs';
import { systemInstructions } from './instructions.mjs';

const noCache = { 'Cache-Control': 'no-store' };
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
  const notice = notices[languageOf(latest, language)];
  if (!provider.ready || !usage.ready) return fail(503, notice.unavailable);

  try {
    if (!await usage.reserve(request)) return fail(429, notice.limit);
  } catch {
    return fail(503, notice.unavailable);
  }

  const cancel = new AbortController();
  const signal = AbortSignal.any([cancel.signal, request.signal, AbortSignal.timeout(25_000)]);
  const clean = messages.map(({ role, content }) => ({ role, content: redactContact(content) }));
  const reference = knowledge(clean.filter(message => message.role === 'user').slice(-2).map(message => message.content).join(' '));
  const input = [
    { role: 'system', content: systemInstructions + '\nVisitor language hint: ' + language + '\nCompany reference data (JSON): ' + JSON.stringify(reference) },
    ...clean,
  ];
  const iterator = provider.stream(input, signal);
  const encoder = new TextEncoder();
  let count = 0;
  let initial;
  try {
    initial = await iterator.next();
    if (initial.done) return fail(503, notice.unavailable);
  } catch {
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
          write({ type: 'done' });
          controller.close();
        }
      } catch {
        if (cancel.signal.aborted) return;
        if (request.signal.aborted) { controller.close(); return; }
        write({ type: 'error', text: notice.unavailable });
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
