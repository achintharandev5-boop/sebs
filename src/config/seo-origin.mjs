export const productionOrigin = 'https://www.sebslabs.com';

/** @param {string | undefined} value */
export function parseSiteOrigin(value) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
      url.pathname !== '/' || url.search || url.hash) return null;
    return url.origin;
  } catch {
    return null;
  }
}

/** @param {NodeJS.ProcessEnv} env */
export function resolveSeoEnvironment(env = process.env) {
  const declared = env.SEO_DEPLOYMENT_ENV?.trim();
  const origin = parseSiteOrigin(env.NEXT_PUBLIC_SITE_URL);
  const mode = env.NODE_ENV === 'development' ? 'development' :
    declared === 'production' || declared === 'staging' || declared === 'preview' ? declared : 'preview';
  const hostingIsProduction = (!env.VERCEL_ENV || env.VERCEL_ENV === 'production') &&
    (!env.CONTEXT || env.CONTEXT === 'production');
  return {
    mode,
    indexable: mode === 'production' && env.NODE_ENV === 'production' &&
      origin === productionOrigin && hostingIsProduction,
  };
}

/** @param {string} path */
export function canonicalUrl(path) {
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\') || /[?#\s]/.test(path)) {
    throw new TypeError('Expected a site-relative canonical path.');
  }
  const url = new URL(path, productionOrigin);
  if (url.origin !== productionOrigin) throw new TypeError('Invalid canonical origin.');
  if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/+$/, '');
  return url.href;
}
