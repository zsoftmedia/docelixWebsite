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
  /** Social sharing image (absolute HTTPS URL); defaults to the product screenshot. */
  image?: string | null;
};

/** Titles longer than this lose the " · Docelix" suffix (layout title template) instead of being cut off in results. */
const TITLE_BUDGET = 60;
const SUFFIX = " · Docelix";
/** Search results show about 155 to 160 characters of a description. */
const DESCRIPTION_BUDGET = 160;

/** The page title, with the brand suffix only when it still fits. */
export function seoTitle(title: string): Metadata["title"] {
  return title.length + SUFFIX.length > TITLE_BUDGET || title.includes("Docelix") ? { absolute: title } : title;
}

/** Description clipped at a word boundary, for meta tags only (the page keeps the full text). */
export function seoDescription(text: string, budget = DESCRIPTION_BUDGET): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= budget) return clean;
  const cut = clean.slice(0, budget - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > budget * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.]+$/, "")}…`;
}

/** Creates consistent canonical, language, and social metadata for public pages. */
const normalise = (path: string) => (path ? (path.startsWith("/") ? path : `/${path}`) : "");

export function pageMetadata({ locale, path = "", title, description, alternates, image }: PageMetadataInput): Metadata {
  const normalizedPath = normalise(path);
  const canonical = `/${locale}${normalizedPath}`;
  const paths: Partial<Record<Locale, string>> = alternates
    ? { ...Object.fromEntries(Object.entries(alternates).map(([lang, p]) => [lang, normalise(p ?? "")])), [locale]: normalizedPath }
    : { de: normalizedPath, en: normalizedPath };
  const languages = Object.keys(paths) as Locale[];
  const xDefault: Locale = paths.en !== undefined ? "en" : locale;
  const other: Locale = locale === "de" ? "en" : "de";
  const alternateLocale = paths[other] !== undefined ? (other === "en" ? "en_US" : "de_AT") : undefined;

  const metaDescription = seoDescription(description);

  return {
    title: seoTitle(title),
    description: metaDescription,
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
      description: metaDescription,
      locale: locale === "de" ? "de_AT" : "en_US",
      alternateLocale,
      images: [image ? { url: image, alt: title } : socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: metaDescription,
      images: [image || socialImage.url],
    },
  };
}
