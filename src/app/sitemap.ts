import type { MetadataRoute } from "next";
import { getFeatures } from "@/lib/content";
import { getPublicAdvisers, getPublishedPosts, type BlogPost } from "@/lib/marketingApi";
import { locales, siteUrl, type Locale } from "@/lib/site";

/**
 * Language versions of a page that exists under the same path in every locale, in the form Google reads as hreflang
 * links inside the sitemap. Mirrors the alternates each page declares in its HTML (see pageMetadata): x-default is the
 * English version.
 */
const sharedAlternates = (path: string) => ({
  languages: {
    ...Object.fromEntries(locales.map((lang) => [lang, `${siteUrl}/${lang}${path}`])),
    "x-default": `${siteUrl}/en${path}`,
  },
});

/** Last real change of an article; undefined when unknown, because a guessed date makes Google distrust lastmod. */
const postModified = (post: BlogPost) => {
  const value = post.updated_at || post.published_at;
  return value ? new Date(value) : undefined;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ["", "/features", "/integrations", "/pricing", "/guide", "/tax-advisors", "/blog", "/demo", "/contact", "/legal/imprint", "/legal/privacy", "/legal/cookies", "/solutions", "/solutions/business-owners", "/solutions/finance-teams", "/solutions/quotations", "/solutions/freelancers", "/solutions/saas-online-sales", "/solutions/austrian-invoicing", "/solutions/tax-adviser-collaboration", "/solutions/accountants", "/solutions/consultants"];
  const [postsByLocale, advisers] = await Promise.all([Promise.all(locales.map((locale) => getPublishedPosts(locale))), getPublicAdvisers()]);
  const posts = (locale: Locale) => postsByLocale[locales.indexOf(locale)] ?? [];

  // The blog index changes whenever an article is published or edited in that language.
  const latestPost = (locale: Locale) =>
    posts(locale)
      .map(postModified)
      .filter((date): date is Date => !!date)
      .sort((a, b) => b.getTime() - a.getTime())[0];

  return locales.flatMap((locale) => [
    ...staticPaths.map((path) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: path === "/blog" ? latestPost(locale) : undefined,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/legal/") ? 0.3 : 0.7,
      alternates: sharedAlternates(path),
    })),
    ...getFeatures(locale).map((feature) => ({
      url: `${siteUrl}/${locale}/features/${feature.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: sharedAlternates(`/features/${feature.slug}`),
    })),
    // Articles are written per language with their own slugs; each article page declares its translations in its HTML.
    ...posts(locale).map((post) => ({
      url: `${siteUrl}/${locale}/blog/${post.slug}`,
      lastModified: postModified(post),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...(advisers?.data ?? []).map((adviser) => ({
      url: `${siteUrl}/${locale}/tax-advisors/${adviser.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
      alternates: sharedAlternates(`/tax-advisors/${adviser.id}`),
    })),
  ]);
}
