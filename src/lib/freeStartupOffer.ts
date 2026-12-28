import { formatDate, viennaDateKey } from "@/lib/dates";
import type { Locale } from "./site";
import { getPublishedPricing } from "./publishedPricing";

/**
 * The last day of a promotion that ends at `endsAt` (exclusive, e.g. 2027-01-01T00:00+01:00 → 31 December 2026),
 * as Vienna sees it. Shared by the pricing page and the home page so both print the same date.
 */
export function offerLastDay(endsAt: string, locale: Locale): string {
  return formatDate(new Date(Date.parse(endsAt) - 1), locale);
}

/** The free start plan while it runs, else null. Every page renders per request, so it disappears on the day it ends. */
export function activeFreeStartupOffer(now = Date.now()): { endsAt: string; lastDayIso: string } | null {
  const offer = getPublishedPricing(now).freeStartup;
  if (!offer?.active || !offer.endsAt) return null;
  const lastDayIso = viennaDateKey(new Date(Date.parse(offer.endsAt) - 1));
  return { endsAt: offer.endsAt, lastDayIso };
}
