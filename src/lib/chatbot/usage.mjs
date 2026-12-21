import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { boundedInteger } from './provider.mjs';

// One bounded bucket per dev server, never selected on a deployed production build.
const local = { day: -1, window: -1, total: 0, recent: 0 };

export function usageMonitor(env = process.env, send = fetch) {
  const url = (env.SUPABASE_URL || '').replace(/\/+$/, '');
  const key = env.SUPABASE_SECRET_KEY || env.SUPABASE_SERVICE_ROLE_KEY || '';
  const secret = env.CHATBOT_RATE_LIMIT_SECRET || env.CONTACT_RATE_LIMIT_SECRET || '';
  const daily = boundedInteger(env.AI_DAILY_REQUEST_LIMIT, 300, 1, 100000);
  const visitorLimit = boundedInteger(env.AI_VISITOR_REQUEST_LIMIT, 12, 1, 1000);
  const shared = /^https:\/\/[^/]+$/i.test(url) && Boolean(key) && secret.length >= 32;
  const development = env.NODE_ENV === 'development' && env.CHATBOT_LOCAL_DEV === '1' && !url && !key;
  return {
    ready: shared || development,
    /** @param {Request} request */
    async reserve(request) {
      if (development) {
        const now = Date.now();
        const day = Math.floor(now / 86400000);
        const window = Math.floor(now / 600000);
        if (local.day !== day) { local.day = day; local.total = 0; }
        if (local.window !== window) { local.window = window; local.recent = 0; }
        if (local.total >= daily || local.recent >= visitorLimit) return false;
        local.total++;
        local.recent++;
        return true;
      }
      if (!shared) throw new Error('Quota unavailable.');
      const header = env.CHATBOT_TRUSTED_IP_HEADER || env.CONTACT_TRUSTED_IP_HEADER;
      const candidate = header ? request.headers.get(header)?.trim() || '' : '';
      const ip = isIP(candidate) ? candidate : '';
      const visitor = createHmac('sha256', secret).update(ip || 'unidentified').digest('hex');
      const response = await send(`${url}/rest/v1/rpc/reserve_chatbot_request`, {
        method: 'POST',
        headers: {
          apikey: key,
          'Content-Type': 'application/json',
          ...(key.startsWith('sb_secret_') ? {} : { Authorization: `Bearer ${key}` }),
        },
        body: JSON.stringify({ p_visitor: visitor, p_daily: daily, p_visitor_limit: ip ? visitorLimit : Math.min(1000, daily, visitorLimit * 3) }),
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(4500)]),
        cache: 'no-store',
      });
      if (!response.ok) throw new Error('Chat quota unavailable.');
      const reserved = await response.json();
      if (typeof reserved !== 'boolean') throw new Error('Invalid chat quota response.');
      return reserved;
    },
  };
}
