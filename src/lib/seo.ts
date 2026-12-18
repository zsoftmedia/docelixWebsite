import type { Metadata } from "next";

import { siteUrl, type Locale } from "@/lib/site";

const socialImage = {
  url: "/images/product/docelix-finance-dashboard.png",
  width: 1672,
  height: 941,
  alt: "Docelix finance workspace",
};

type PageMetadataInput = {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  /**
   * Path of this page in each language it exists in. Defaults to the same path in every language; content written per
   * language (blog articles) passes only the versions that exist, each with its own slug.
   */
  alternates?: Partial<Record<Locale, string>>;
};

/** Creates consistent canonical, language, and social metadata for public pages. */
const normalise = (path: string) => (path ? (path.startsWith("/") ? path : `/${path}`) : "");

export function pageMetadata({ locale, path = "", title, description, alternates }: PageMetadataInput): Metadata {
  const normalizedPath = normalise(path);
  const canonical = `/${locale}${normalizedPath}`;
  const paths: Partial<Record<Locale, string>> = alternates
    ? { ...Object.fromEntries(Object.entries(alternates).map(([lang, p]) => [lang, normalise(p ?? "")])), [locale]: normalizedPath }
    : { de: normalizedPath, en: normalizedPath };
  const languages = Object.keys(paths) as Locale[];
  const xDefault: Locale = paths.en !== undefined ? "en" : locale;
  const other: Locale = locale === "de" ? "en" : "de";
  const alternateLocale = paths[other] !== undefined ? (other === "en" ? "en_US" : "de_AT") : undefined;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: Object.fromEntries([
        ...languages.map((lang) => [lang, `/${lang}${paths[lang]}`]),
        ["x-default", `/${xDefault}${paths[xDefault]}`],
      ]),
    },
    openGraph: {
      type: "website",
      url: `${siteUrl}${canonical}`,
      siteName: "Docelix",
      title,
      description,
      locale: locale === "de" ? "de_AT" : "en_US",
      alternateLocale,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage.url],
    },
  };
}
