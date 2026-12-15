export const defaultModel = 'google/gemini-3.1-flash-lite';

/** @param {string | undefined} raw @param {number} fallback @param {number} minimum @param {number} maximum */
export function boundedInteger(raw, fallback, minimum, maximum) {
  const value = Number(raw);
  return raw && Number.isInteger(value) && value >= minimum && value <= maximum ? value : fallback;
}

/** @param {NodeJS.ProcessEnv} env */
export function openRouterProvider(env = process.env, send = fetch) {
  const key = env.OPENROUTER_API_KEY?.trim();
  const model = env.AI_MODEL?.trim() || defaultModel;
  const fallback = env.AI_FALLBACK_MODEL?.trim();
  const outputLimit = boundedInteger(env.AI_MAX_OUTPUT_TOKENS, 450, 100, 1000);
  return {
    ready: Boolean(key),
    /**
     * @param {{role: string, content: string}[]} messages
     * @param {AbortSignal} signal
     */
    async *stream(messages, signal) {
      const response = await send('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(fallback && fallback !== model ? { models: [model, fallback] } : { model }),
          stream: true,
          max_tokens: outputLimit,
          reasoning: { enabled: false },
          provider: { data_collection: 'deny', zdr: true, require_parameters: true },
          messages,
        }),
        cache: 'no-store',
        signal,
      });

      if (!response.ok || !response.body || !response.headers.get('content-type')?.includes('text/event-stream')) {
        await response.body?.cancel();
        throw new Error('AI provider unavailable.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let finished = false;
      try {
        while (!finished) {
          const next = await reader.read();
          if (next.done) break;
          buffer += decoder.decode(next.value, { stream: true });
          let newline;
          while ((newline = buffer.indexOf('\n')) !== -1) {
            const line = buffer.slice(0, newline).trim();
            buffer = buffer.slice(newline + 1);
            if (!line.startsWith('data:')) continue;
            const data = line.slice(5).trim();
            if (data === '[DONE]') { finished = true; break; }
            const packet = JSON.parse(data);
            if (packet.error || packet.choices?.some((/** @type {{finish_reason?:string}} */ choice) => choice.finish_reason === 'error')) {
              throw new Error('AI stream interrupted.');
            }
            const delta = packet.choices?.[0]?.delta?.content;
            if (typeof delta === 'string' && delta) yield delta;
          }
          if (buffer.length > 64000) throw new Error('AI stream frame too large.');
        }
        if (!finished) throw new Error('AI stream incomplete.');
      } finally {
        await reader.cancel().catch(() => {});
        reader.releaseLock();
      }
    },
  };
}
