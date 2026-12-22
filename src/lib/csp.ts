/**
 * Content Security Policy for the website, built per request with a fresh nonce (see src/middleware.ts).
 *
 * Scripts: only those carrying the request's nonce run. Next adds the nonce to its own scripts when it finds it in the
 * request's CSP header; 'strict-dynamic' lets those scripts load the page's chunks. No inline event handlers, no eval
 * (development only, for React Refresh).
 * Styles: 'unsafe-inline' stays, because React `style` attributes and next/image set inline styles that nonces cannot
 * cover; style injection cannot run code.
 */

import { gtmId, plausibleDomain, plausibleHost } from "./analytics";

const origin = (url: string | undefined) => {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
};

/** Plausible, while a site is configured (src/lib/analytics.ts): its script and the events it sends. */
const analyticsOrigin = plausibleDomain ? origin(plausibleHost) : null;

/**
 * Where Google tags send data once a visitor has consented (src/components/GoogleTagManager.tsx): Tag Manager itself,
 * Google Analytics 4 (regional endpoints, and the bare analytics.google.com host, which a "*." entry does not cover) and
 * Google Ads conversions. The scripts need no entry: 'strict-dynamic' trusts
 * scripts that the nonce-carrying loader adds.
 */
const googleTagOrigins = gtmId
  ? ["https://*.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com", "https://analytics.google.com", "https://*.g.doubleclick.net", "https://www.google.com"]
  : [];
/** Google Ads may measure conversions in a hidden frame; Tag Manager's preview mode is a frame too. */
const googleTagFrames = gtmId ? ["https://td.doubleclick.net", "https://www.googletagmanager.com"] : [];

/** Origins the browser itself talks to: the Docelix API (public forms), Supabase (blog admin sign-in), analytics. */
function connectOrigins(isDev: boolean) {
  const api = origin(process.env.NEXT_PUBLIC_DOCELIX_API_URL) ?? (isDev ? "http://localhost:3000" : "https://docelix.onrender.com");
  const supabase = origin(process.env.NEXT_PUBLIC_SUPABASE_URL);
  return [api, supabase, analyticsOrigin, ...googleTagOrigins].filter((value): value is string => !!value);
}

export function buildContentSecurityPolicy(nonce: string, isDev = process.env.NODE_ENV === "development") {
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'", ...(isDev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    // Practice logos and blog covers are on each owner's own HTTPS host.
    "img-src": ["'self'", "data:", "blob:", "https:"],
    "font-src": ["'self'"],
    // Development also needs the hot-reload websocket.
    "connect-src": ["'self'", ...connectOrigins(isDev), ...(isDev ? ["ws:"] : [])],
    "frame-src": googleTagFrames.length ? googleTagFrames : ["'none'"],
    "frame-ancestors": ["'self'"],
    "form-action": ["'self'"],
    "base-uri": ["'self'"],
    "object-src": ["'none'"],
    "manifest-src": ["'self'"],
    "worker-src": ["'self'", "blob:"],
  };
  const policy = Object.entries(directives).map(([name, values]) => `${name} ${values.join(" ")}`);
  if (!isDev) policy.push("upgrade-insecure-requests");
  return policy.join("; ");
}

/** A 128-bit random nonce, base64-encoded; works in the Edge runtime (no Node Buffer). */
export function createNonce() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}
