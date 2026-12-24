import { siteUrl, type Locale } from "@/lib/site";

/**
 * Schema.org JSON-LD builders for the marketing site. Every fact here must be visible on the site: company data comes
 * from the imprint (src/app/[lang]/legal/[slug]/page.tsx), so change both together. Never add ratings, review counts,
 * customer numbers or awards that the site does not show and cannot prove.
 */

type Node = Record<string, unknown>;

export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;
const logoUrl = `${siteUrl}/images/brand/docelix-logo.png`;
const schemaLanguage = (locale: Locale) => (locale === "de" ? "de-AT" : "en");

/** Docelix is a product of Berrinex FlexKapG (imprint); the legal facts below are the ones the imprint publishes. */
export function organization(): Node {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: "Docelix",
    legalName: "Berrinex FlexKapG",
    url: siteUrl,
    logo: { "@type": "ImageObject", url: logoUrl },
    email: "office@berrinex.com",
    telephone: "+43 677 61991832",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Wienerstraße 11, Stiege 2, Top 1",
      postalCode: "2482",
      addressLocality: "Münchendorf",
      addressCountry: "AT",
    },
    identifier: { "@type": "PropertyValue", propertyID: "Firmenbuchnummer", value: "FN 677337i" },
  };
}

export function website(): Node {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: "Docelix",
    publisher: { "@id": organizationId },
    inLanguage: ["de-AT", "en"],
  };
}

/** Short reference to the organisation for nodes on pages that do not carry the full Organization node. */
export const publisherRef = (): Node => ({ "@type": "Organization", "@id": organizationId, name: "Docelix", logo: { "@type": "ImageObject", url: logoUrl } });

export function softwareApplication(input: { locale: Locale; description: string; offer?: { name: string; price: string; validUntil?: string } }): Node {
  return {
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/#software`,
    name: "Docelix",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: input.locale === "de" ? "Rechnungs- und Buchhaltungssoftware" : "Invoicing and accounting software",
    operatingSystem: "Web",
    inLanguage: ["de-AT", "en"],
    description: input.description,
    url: `${siteUrl}/${input.locale}/features`,
    publisher: { "@id": organizationId },
    ...(input.offer && {
      offers: {
        "@type": "Offer",
        name: input.offer.name,
        price: input.offer.price,
        priceCurrency: "EUR",
        ...(input.offer.validUntil && { priceValidUntil: input.offer.validUntil }),
        url: `${siteUrl}/${input.locale}/pricing`,
      },
    }),
  };
}

/** FAQ data must be the exact questions and answers the page shows. */
export function faqPage(items: ReadonlyArray<ReadonlyArray<string>>): Node {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };
}

/** Trail from the language home page to the current page; paths are without the language prefix ("" is home). */
export function breadcrumbs(locale: Locale, trail: ReadonlyArray<{ name: string; path: string }>): Node {
  const home = { name: locale === "de" ? "Startseite" : "Home", path: "" };
  return {
    "@type": "BreadcrumbList",
    itemListElement: [home, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}/${locale}${item.path}`,
    })),
  };
}

export function blogPosting(input: {
  locale: Locale;
  path: string;
  headline: string;
  description: string;
  authorName: string | null;
  publishedAt: string | null;
  modifiedAt?: string | null;
  image?: string | null;
  /** Cited sources, shown under the article. */
  sources?: ReadonlyArray<{ title: string; url: string }>;
}): Node {
  const url = `${siteUrl}/${input.locale}${input.path}`;
  const author = input.authorName && input.authorName !== "Docelix" ? { "@type": "Person", name: input.authorName } : { "@type": "Organization", "@id": organizationId, name: "Docelix", url: siteUrl };
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: input.headline.slice(0, 110),
    description: input.description,
    inLanguage: schemaLanguage(input.locale),
    author,
    publisher: publisherRef(),
    isPartOf: { "@id": websiteId },
    ...(input.publishedAt && { datePublished: input.publishedAt }),
    ...((input.modifiedAt || input.publishedAt) && { dateModified: input.modifiedAt || input.publishedAt }),
    ...(input.image && { image: input.image }),
    ...(input.sources?.length && { citation: input.sources.map((source) => ({ "@type": "CreativeWork", name: source.title, url: source.url })) }),
  };
}

/** The article's page with its factual review; only when a reviewer and date are shown on the page. */
export function reviewedWebPage(input: { locale: Locale; path: string; reviewedBy: string; reviewedAt: string }): Node {
  const url = `${siteUrl}/${input.locale}${input.path}`;
  return {
    "@type": "WebPage",
    "@id": url,
    url,
    inLanguage: schemaLanguage(input.locale),
    isPartOf: { "@id": websiteId },
    reviewedBy: { "@type": "Person", name: input.reviewedBy },
    lastReviewed: input.reviewedAt,
  };
}

/** One JSON-LD document holding several nodes. */
export const graph = (...nodes: Array<Node | null | undefined | false>) => ({ "@context": "https://schema.org", "@graph": nodes.filter(Boolean) });
