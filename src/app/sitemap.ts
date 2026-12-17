import type { MetadataRoute } from "next";
import { getFeatures } from "@/lib/content";
import { getPublicAdvisers, getPublishedPosts } from "@/lib/marketingApi";
import { locales, siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ["", "/features", "/integrations", "/pricing", "/guide", "/tax-advisors", "/blog", "/demo", "/contact", "/legal/imprint", "/legal/privacy", "/legal/cookies", "/solutions", "/solutions/business-owners", "/solutions/finance-teams", "/solutions/quotations", "/solutions/freelancers", "/solutions/saas-online-sales", "/solutions/austrian-invoicing", "/solutions/tax-adviser-collaboration", "/solutions/accountants", "/solutions/consultants"];
  const [postsByLocale, advisers] = await Promise.all([Promise.all(locales.map((locale) => getPublishedPosts(locale))), getPublicAdvisers()]);

  return locales.flatMap((locale) => [
    ...staticPaths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/legal/") ? 0.3 : 0.7,
    })),
    ...getFeatures(locale).map((feature) => ({
      url: `${siteUrl}/${locale}/features/${feature.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...postsByLocale[locale === "de" ? 0 : 1].map((post) => ({
      url: `${siteUrl}/${locale}/blog/${post.slug}`,
      lastModified: post.published_at ? new Date(post.published_at) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...(advisers?.data ?? []).map((adviser) => ({
      url: `${siteUrl}/${locale}/tax-advisors/${adviser.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
  ]);
}
