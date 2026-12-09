export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://docelix.at";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "de" ? "en" : "de";
}

export function localPath(locale: Locale, path = "") {
  return `/${locale}${path}`;
}
