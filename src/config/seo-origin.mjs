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
  if (env.NODE_ENV === 'development' || env.VERCEL_ENV === 'development') {
    return { mode: 'development', indexable: false };
  }

  // Vercel sets this for both production and preview builds. Both run Next in production mode.
  if (env.VERCEL_ENV !== undefined) {
    const mode = env.VERCEL_ENV === 'production' ? 'production' : 'preview';
    return { mode, indexable: mode === 'production' && env.NODE_ENV === 'production' };
  }

  // Preserve explicit opt-in for standalone deployments outside Vercel.
  const declared = env.SEO_DEPLOYMENT_ENV?.trim();
  const mode = declared === 'production' || declared === 'staging' ? declared : 'preview';
  return {
    mode,
    indexable: mode === 'production' && env.NODE_ENV === 'production' &&
      parseSiteOrigin(env.NEXT_PUBLIC_SITE_URL) === productionOrigin &&
      (!env.CONTEXT || env.CONTEXT === 'production'),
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
