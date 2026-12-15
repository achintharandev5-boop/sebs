import { randomUUID } from 'node:crypto';
import { connection } from 'next/server';
import { analyticsConfig } from '@/lib/analytics/config.mjs';
import { frameScript } from '@/lib/analytics/frame.mjs';

export async function GET() {
  await connection();
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'Referrer-Policy': 'no-referrer',
    'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
  });
  if (!analyticsConfig()) return new Response(null, { status: 404, headers });
  const nonce = randomUUID();
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Content-Security-Policy', [
    "default-src 'none'",
    "sandbox allow-scripts",
    "frame-ancestors 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    `script-src 'nonce-${nonce}' https://www.googletagmanager.com https://*.clarity.ms https://connect.facebook.net https://snap.licdn.com`,
    'connect-src https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.clarity.ms https://*.facebook.com https://*.linkedin.com',
    'img-src https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms https://*.facebook.com https://*.linkedin.com',
  ].join('; '));
  return new Response(`<!doctype html><html lang="en"><title>Site measurement</title><script nonce="${nonce}">${frameScript}</script></html>`, { headers });
}
