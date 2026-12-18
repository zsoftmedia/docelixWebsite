import { NextResponse, type NextRequest } from "next/server";
import { buildContentSecurityPolicy, createNonce } from "@/lib/csp";

/**
 * Sets a nonce-based Content Security Policy on every page. The nonce goes on the request too: Next reads the request's
 * CSP header and adds the nonce to its own scripts, and pages read `x-nonce` for their inline JSON-LD.
 *
 * CSP_REPORT_ONLY=true sends the policy as Content-Security-Policy-Report-Only, to watch a deploy in the browser console
 * before enforcing it.
 */
export function middleware(request: NextRequest) {
  const nonce = createNonce();
  const policy = buildContentSecurityPolicy(nonce);
  const header = process.env.CSP_REPORT_ONLY === "true" ? "Content-Security-Policy-Report-Only" : "Content-Security-Policy";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", policy);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(header, policy);
  return response;
}

export const config = {
  matcher: [
    {
      // Pages only: API routes, build assets, optimised images and public files carry no HTML.
      source: "/((?!api|_next/static|_next/image|images|fonts|downloads|favicon.ico|favicon.png|apple-touch-icon.png|robots.txt|sitemap.xml).*)",
      // Router prefetches reuse the page's nonce; giving them a new one would only cost work.
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
