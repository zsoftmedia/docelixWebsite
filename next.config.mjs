/** Security headers for every response. The Content Security Policy is set per request in src/proxy.ts (nonce). */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // allow-popups keeps links that open checkout or sign-in in a new window working.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Not experimental.inlineCss: tried with Next 16 (2026-12-22). The site CSS (~226 KB raw) went into every page twice
  // (<style> plus the RSC payload), HTML grew 57 → 141 KB, the hero image loaded later and mobile Lighthouse fell from
  // 92–94 to 77–84. A separate, cacheable stylesheet is faster for a stylesheet this size.
  // Keep development and production artifacts separate. This prevents an
  // active `next dev` process from reading chunks replaced by `next build`.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  // src/app/global-not-found.tsx: the site has two root layouts, so unmatched URLs need their own 404 document.
  experimental: { globalNotFound: true },
  images: {
    // WebP only: AVIF was smaller but its decoding blocked the main thread for 2–5 s on throttled phones (Lighthouse,
    // 2026-12-18), while WebP kept the home page at 82–88.
    formats: ["image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }, {
      // Fonts change only with a new release of the site; let browsers keep them.
      source: "/fonts/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
    }];
  },
  async redirects() {
    return [
      // The product guide PDF was retired; old /guide links land on the guide page that replaces it.
      { source: "/guide", destination: "/de/guide", permanent: false },
      { source: "/einsatzbereiche", destination: "/de/solutions", permanent: true },
      // The home page is German and does not depend on the visitor's language, so the redirect is permanent (308).
      // As a temporary one (the page's redirect(), 307) Google kept "https://docelix.at/" as a separate "Page with redirect".
      { source: "/", destination: "/de", permanent: true },
      // The feature page was renamed from "Incoming invoices" to "Purchase invoices"; keep old links and indexed URLs working.
      { source: "/:lang(de|en)/features/incoming-invoices", destination: "/:lang/features/purchase-invoices", permanent: true },
      { source: "/features/incoming-invoices", destination: "/de/features/purchase-invoices", permanent: true },
      // Section links without a language (old links, shared URLs, typed addresses) were 404s in Search Console.
      {
        source: "/:section(features|integrations|pricing|tax-advisors|blog|demo|contact|legal|solutions)/:rest*",
        destination: "/de/:section/:rest*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
