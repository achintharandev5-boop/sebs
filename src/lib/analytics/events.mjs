const actions = new Set([
  'build_with_us', 'consultation_request', 'email_click', 'telephone_click', 'whatsapp_click',
  'social_click', 'nex_open', 'nex_message_started', 'service_engagement', 'article_engagement',
  'contact_submission', 'nex_lead_submission',
]);
const channels = new Set(['email', 'telephone', 'whatsapp', 'facebook', 'instagram', 'linkedin', 'booking', 'contact']);
export const consentKey = 'sebs.cookie-preferences.v1';
export const policyVersion = 2;
const days = Number(process.env.NEXT_PUBLIC_CONSENT_DAYS);
export const preferenceLifetime = (Number.isInteger(days) && days > 0 && days <= 365 ? days : 180) * 24 * 60 * 60 * 1000;

export function readConsent(value, now = Date.now()) {
  try {
    const data = JSON.parse(value);
    if (data?.version === policyVersion && typeof data.external === 'boolean' &&
      Number.isSafeInteger(data.savedAt) && data.savedAt > 0 && data.savedAt <= now &&
      data.expires === data.savedAt + preferenceLifetime && typeof data.analytics === 'boolean' && typeof data.marketing === 'boolean' &&
      Number.isFinite(data.expires) && data.expires > now && data.expires <= now + preferenceLifetime) return data;
  } catch {
    // An unreadable preference is equivalent to no optional permission.
  }
  return null;
}

export function googleConsent(consent) {
  return {
    analytics_storage: consent.analytics ? 'granted' : 'denied',
    ad_storage: consent.marketing ? 'granted' : 'denied',
    ad_user_data: consent.marketing ? 'granted' : 'denied',
    ad_personalization: 'denied',
  };
}

export function analyticsPayload(action, path, channel) {
  if (!actions.has(action) || typeof path !== 'string') return null;
  const page = path === '/' ? 'home' : path === '/contact' ? 'contact' : path === '/about' ? 'about'
    : /^\/services\/[^/?#]+\/?$/.test(path) ? 'service' : path === '/services' ? 'services'
    : /^\/insights\/(?!category\/)[^/?#.]+\/?$/.test(path) ? 'article'
    : path === '/insights' || path.startsWith('/insights/category/') ? 'insights' : 'other';
  const lead = action === 'contact_submission' || action === 'nex_lead_submission';
  return {
    name: lead ? 'generate_lead' : action,
    page_type: page,
    ...(lead ? { source: action === 'contact_submission' ? 'contact_form' : 'nex' } : {}),
    ...(!lead && channels.has(channel) ? { channel } : {}),
  };
}

