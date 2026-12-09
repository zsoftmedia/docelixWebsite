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
};

/** Creates consistent canonical, language, and social metadata for public pages. */
export function pageMetadata({ locale, path = "", title, description }: PageMetadataInput): Metadata {
  const normalizedPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  const canonical = `/${locale}${normalizedPath}`;
  const alternateLocale = locale === "de" ? "en_US" : "de_AT";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        de: `/de${normalizedPath}`,
        en: `/en${normalizedPath}`,
        "x-default": `/en${normalizedPath}`,
      },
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
