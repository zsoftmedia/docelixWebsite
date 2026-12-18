import { headers } from "next/headers";

/**
 * The CSP nonce of the current request, set by src/middleware.ts. Reading it makes the page render per request,
 * which a nonce needs: a pre-built page would carry no nonce and its scripts would be blocked.
 */
export function getNonce(): string | undefined {
  return headers().get("x-nonce") ?? undefined;
}
