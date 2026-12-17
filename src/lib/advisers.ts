import type { AdviserQuery, AdviserRole, PublicAdviser } from "@/lib/marketingApi";
import type { Locale } from "@/lib/site";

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

export const roleLabel = (locale: Locale, role: AdviserRole) =>
  role === "tax_adviser" ? (locale === "de" ? "Steuerberatung" : "Tax adviser") : (locale === "de" ? "Buchhaltung" : "Accountant");

export const bodyLabel = (locale: Locale, body: PublicAdviser["professional_body"]) =>
  body === "ksw" ? (locale === "de" ? "Mitglied der KSW" : "KSW member") : body === "stbk" ? (locale === "de" ? "Mitglied der StBK" : "StBK member") : null;

export const placeOf = (a: Pick<PublicAdviser, "postal_code" | "city" | "country">) => [a.postal_code, a.city].filter(Boolean).join(" ") + (a.country ? `, ${a.country}` : "");

export const hostOf = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
