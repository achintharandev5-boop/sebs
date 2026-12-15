import { resolveSeoEnvironment } from '../../config/seo-origin.mjs';

const match = (value, pattern) => typeof value === 'string' && pattern.test(value.trim()) ? value.trim() : '';

export function verificationMetadata(env = process.env) {
  if (!resolveSeoEnvironment(env).indexable) return undefined;
  const google = match(env.GOOGLE_SITE_VERIFICATION, /^[A-Za-z0-9_-]{8,200}$/);
  const bing = match(env.BING_SITE_VERIFICATION, /^[A-Fa-f0-9]{32}$/);
  return google || bing ? { ...(google && { google }), ...(bing && { other: { 'msvalidate.01': bing } }) } : undefined;
}

export function analyticsConfig(env = process.env) {
  if (env.SEBS_ANALYTICS_ENABLED !== '1' || !resolveSeoEnvironment(env).indexable) return null;
  const config = {
    google: match(env.SEBS_GA4_ID, /^G-[A-Z0-9]{4,20}$/),
    tagManager: match(env.SEBS_GTM_ID, /^GTM-[A-Z0-9]{4,20}$/),
    clarity: match(env.SEBS_CLARITY_ID, /^[A-Za-z0-9]{4,32}$/),
    meta: match(env.SEBS_META_PIXEL_ID, /^\d{5,20}$/),
    linkedin: match(env.SEBS_LINKEDIN_PARTNER_ID, /^\d{3,20}$/),
    linkedinConversion: match(env.SEBS_LINKEDIN_CONVERSION_ID, /^\d{3,20}$/),
    privacyUrl: '',
  };
  try {
    const url = new URL(env.NEXT_PUBLIC_PRIVACY_URL || '');
    if (url.protocol === 'https:' && !url.username && !url.password) config.privacyUrl = url.href;
  } catch {
    // Show a policy link when an owner-approved URL has been supplied.
  }
  return config.google || config.tagManager || config.clarity || config.meta || config.linkedin ? config : null;
}
