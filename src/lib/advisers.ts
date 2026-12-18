import type { AdviserQuery, AdviserRole, PublicAdviser } from "@/lib/marketingApi";
import { locales, type Locale } from "@/lib/site";
import { getAdviserCopy } from "@/lib/adviserCopy";

/** Cards per page: four rows of the three-column grid. */
export const ADVISERS_PAGE_SIZE = 12;

export const ADVISER_ROLES: AdviserRole[] = ["tax_adviser", "accountant"];

type SearchParams = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => String(Array.isArray(v) ? v[0] ?? "" : v ?? "").trim();

/** Reads ?role=&city=&q=&page= from the page URL; anything invalid is dropped rather than sent on to the API. */
export function advisersQueryFromSearch(searchParams: SearchParams): Required<Pick<AdviserQuery, "page">> & Omit<AdviserQuery, "page" | "limit"> {
  const role = first(searchParams.role);
  const page = Number(first(searchParams.page));
  return {
    role: ADVISER_ROLES.includes(role as AdviserRole) ? (role as AdviserRole) : undefined,
    city: first(searchParams.city).slice(0, 120) || undefined,
    q: first(searchParams.q).slice(0, 100) || undefined,
    page: Number.isInteger(page) && page >= 1 && page <= 10_000 ? page : 1,
  };
}

/** Directory URL for a filter state; page 1 and empty filters are left out so URLs stay short and canonical. */
export function advisersHref(locale: Locale, query: Omit<AdviserQuery, "limit">) {
  const params = new URLSearchParams();
  if (query.role) params.set("role", query.role);
  if (query.city) params.set("city", query.city);
  if (query.q) params.set("q", query.q);
  if (query.page && query.page > 1) params.set("page", String(query.page));
  return `/${locale}/tax-advisors${params.size ? `?${params}` : ""}`;
}

export const adviserHref = (locale: Locale, adviser: Pick<PublicAdviser, "id">) => `/${locale}/tax-advisors/${adviser.id}`;

export const roleLabel = (locale: Locale, role: AdviserRole) => getAdviserCopy(locale).roles[role];

/** Membership label for a recognised professional body; "other" and unknown bodies get no label. */
export const bodyLabel = (locale: Locale, body: PublicAdviser["professional_body"]) =>
  body === "ksw" || body === "stbk" ? getAdviserCopy(locale).bodies[body] : null;

const normalise = (name: string) => name.trim().toLocaleLowerCase("de");

let countryCodesByName: Map<string, string> | null = null;

/** Country names in every site language mapped to their ISO code ("österreich" and "austria" → "AT"), built once. */
function countryCodeByName(name: string) {
  if (!countryCodesByName) {
    countryCodesByName = new Map();
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (const lang of locales) {
      const names = new Intl.DisplayNames([lang], { type: "region", fallback: "none" });
      for (const a of letters) for (const b of letters) {
        const label = names.of(a + b);
        if (label && !countryCodesByName.has(normalise(label))) countryCodesByName.set(normalise(label), a + b);
      }
    }
  }
  return countryCodesByName.get(normalise(name));
}

/**
 * Practices store the country as an ISO code ("AT") or as a name in their own language ("Österreich");
 * both are shown as the country name in the page language. Unknown values are shown as entered.
 */
export function countryLabel(locale: Locale, country: string | null) {
  if (!country?.trim()) return null;
  const code = /^[A-Za-z]{2}$/.test(country.trim()) ? country.trim().toUpperCase() : countryCodeByName(country);
  if (!code) return country;
  try {
    return new Intl.DisplayNames([locale], { type: "region", fallback: "none" }).of(code) ?? country;
  } catch {
    return country;
  }
}

export const placeOf = (locale: Locale, a: Pick<PublicAdviser, "postal_code" | "city" | "country">) => {
  const country = countryLabel(locale, a.country);
  return [a.postal_code, a.city].filter(Boolean).join(" ") + (country ? `, ${country}` : "");
};

export const hostOf = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
