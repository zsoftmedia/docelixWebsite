export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://docelix.at";

/** The web app. New visitors sign up at /register; existing customers sign in at /login. */
export const appUrl = "https://main.docelix.at";
export const appRegisterUrl = `${appUrl}/register`;
export const appLoginUrl = `${appUrl}/login`;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
