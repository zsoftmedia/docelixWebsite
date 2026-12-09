/**
 * Public BerriNex winning-gift form → Docelix API (POST /api/public/winning-gift).
 *
 * The browser calls Docelix directly (Docelix allows this site's origin for its public form routes only), so the
 * Docelix rate limit sees each visitor's own IP instead of the website server's.
 * Same variable as the pricing route; it is public by nature because the browser calls it.
 */
// Local development talks to the local Docelix API (`npm run dev` in docelix, port 3000); builds use production.
const defaultApi = process.env.NODE_ENV === "development" ? "http://localhost:3000/api" : "https://docelix.onrender.com/api";
const apiBase = (process.env.NEXT_PUBLIC_DOCELIX_API_URL || defaultApi).replace(/\/$/, "");

export type GiftPlatform = "docelix" | "gosocio";
export type GiftField = "full_name" | "email" | "company_name" | "platform" | "winning_discount";
export type GiftFieldErrors = Partial<Record<GiftField, string>>;

export type WinningGiftPayload = {
  /** One id per form fill: Docelix stores and emails a repeated submit only once. */
  submission_id: string;
  full_name: string;
  email: string;
  company_name: string;
  platform: GiftPlatform;
  winning_discount: string;
  /** Page language: Docelix sends the visitor's confirmation email in it. */
  locale: "de" | "en";
  /** Honeypot, always empty for people. */
  website: string;
};

export class WinningGiftError extends Error {
  constructor(
    readonly kind: "network" | "rate_limited" | "invalid" | "server",
    readonly fields: GiftFieldErrors = {},
  ) {
    super(kind);
  }
}

export async function submitWinningGift(payload: WinningGiftPayload): Promise<void> {
  let res: Response;
  try {
    res = await fetch(`${apiBase}/public/winning-gift`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new WinningGiftError("network");
  }
  if (res.ok) return;
  if (res.status === 429) throw new WinningGiftError("rate_limited");
  const body = (await res.json().catch(() => ({}))) as { fields?: GiftFieldErrors };
  if (res.status === 400) throw new WinningGiftError("invalid", body.fields ?? {});
  throw new WinningGiftError("server");
}

export function newSubmissionId(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
