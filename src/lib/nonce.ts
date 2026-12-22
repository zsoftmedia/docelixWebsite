import { headers } from "next/headers";

/**
 * The CSP nonce of the current request, set by src/proxy.ts. Reading it makes the page render per request,
 * which a nonce needs: a pre-built page would carry no nonce and its scripts would be blocked.
 */
export async function getNonce(): Promise<string | undefined> {
  return (await headers()).get("x-nonce") ?? undefined;
}
