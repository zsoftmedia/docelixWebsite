import { twButton, twButtonVariantSecondary, twEyebrow, twSectionShell } from "@/styles/shared";
import {
  twBlogArticle,
  twBlogArticlePage,
  twBlogArticlePartByline,
  twBlogArticlePartContent,
  twBlogArticlePartCover,
  twBlogArticlePartExcerpt,
  twBlogArticlePartFooter,
  twBlogArticlePartHeader,
  twBlogArticlePartReview,
  twBlogArticlePartSources,
  twBlogBack,
} from "@/styles/blog";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getPublishedPost, type BlogPost } from "@/lib/marketingApi";
import { isLocale, type Locale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { renderMarkdown } from "@/lib/renderMarkdown";
import { JsonLd } from "@/components/JsonLd";
import { blogPosting, breadcrumbs, graph, reviewedWebPage } from "@/lib/structuredData";
import { getBlogTopic } from "@/lib/landingContent";
import { publishedGuides } from "@/components/LandingSections";
import { twReadNext } from "@/styles/landing";

type PageParams = { params: Promise<{ lang: string; slug: string }> };

const copy = {
  de: {
    notFound: "Artikel nicht gefunden",
    allArticles: "Alle Beiträge",
    updated: "Aktualisiert",
    reviewed: (name: string, date: string) => `Fachlich geprüft von ${name} am ${date}`,
    sources: "Quellen",
    readNext: "Weiterlesen",
    inDocelix: "In Docelix",
    eyebrow: "Finanzen & Unternehmertum",
    cta: "Möchten Sie Docelix in Ihren eigenen Abläufen sehen?",
    demo: "Demo anfragen",
    onlyInTitle: "Dieser Artikel ist nur auf Englisch verfügbar.",
    onlyInText: "Eine deutsche Fassung gibt es noch nicht. Sie können den Artikel auf Englisch lesen oder die deutschen Beiträge ansehen.",
    readOriginal: "Auf Englisch lesen",
    browse: "Deutsche Beiträge ansehen",
  },
  en: {
    notFound: "Article not found",
    allArticles: "All articles",
    updated: "Updated",
    reviewed: (name: string, date: string) => `Fact-checked by ${name} on ${date}`,
    sources: "Sources",
    readNext: "Read next",
    inDocelix: "In Docelix",
    eyebrow: "Finance & business",
    cta: "Want to see Docelix in your own workflows?",
    demo: "Request a demo",
    onlyInTitle: "This article is only available in German.",
    onlyInText: "There is no English version yet. You can read the article in German or browse the English articles.",
    readOriginal: "Read in German",
    browse: "Browse English articles",
  },
} as const;

const otherLocale = (locale: Locale): Locale => (locale === "de" ? "en" : "de");

/** The last edit, when it came at least a day after publication (same-day fixes are not "updates" to a reader). */
function updatedAfterPublishing(post: BlogPost): string | null {
  if (!post.updated_at || !post.published_at) return null;
  return new Date(post.updated_at).getTime() - new Date(post.published_at).getTime() >= 86_400_000 ? post.updated_at : null;
}

/**
 * The post in the requested language. Posts are written per language with their own slug, so the language switch lands
 * on the other language's slug: that is redirected to the linked translation, or, with none, gets a pointer page.
 */
async function findPost(locale: Locale, slug: string): Promise<{ post: BlogPost; translated: boolean } | null> {
  const post = await getPublishedPost(locale, slug);
  if (post) return { post, translated: true };
  const original = await getPublishedPost(otherLocale(locale), slug);
  if (!original) return null;
  const translation = original.translations?.find((item) => item.locale === locale);
  if (translation) redirect(`/${locale}/blog/${translation.slug}`);
  return { post: original, translated: false };
}

/** Blog paths of the article in every language it is published in. */
const articleAlternates = (post: BlogPost) =>
  Object.fromEntries([...(post.translations ?? []), post].map((item) => [item.locale, `/blog/${item.slug}`])) as Partial<Record<Locale, string>>;

export async function generateMetadata(props: PageParams): Promise<Metadata> {
  const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const t = copy[params.lang];
  const found = await findPost(params.lang, params.slug);
  if (!found) return { title: t.notFound, robots: { index: false, follow: false } };
  if (!found.translated) return { title: t.onlyInTitle, robots: { index: false, follow: true } };
  return pageMetadata({
    locale: params.lang,
    path: `/blog/${found.post.slug}`,
    // The SEO fields override the visible heading and excerpt in search results only.
    title: found.post.seo_title || found.post.title,
    description: found.post.meta_description || found.post.excerpt,
    image: found.post.og_image_url || found.post.cover_image_url,
    // Only announce translations that exist, each under its own slug.
    alternates: articleAlternates(found.post),
  });
}

export default async function BlogArticlePage(props: PageParams) {
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const locale = params.lang;
  const t = copy[locale];
  const found = await findPost(locale, params.slug);
  if (!found) notFound();
  const { post, translated } = found;

  if (!translated) {
    return <main className={twBlogArticlePage}>
      <section className={`${twBlogArticle} ${twSectionShell}`}>
        <Link className={twBlogBack} href={`/${locale}/blog`}>← {t.allArticles}</Link>
        <div role="status" className="mt-6 rounded-[var(--radius)] border border-solid border-brand-line bg-brand-warm p-8 text-center">
          <h1 className="m-0 text-[clamp(1.4rem,2.5vw,1.9rem)] text-brand-navy">{t.onlyInTitle}</h1>
          <p className="mx-auto mb-6 mt-3 max-w-xl">{t.onlyInText}</p>
          <p className="m-0 mb-6 font-semibold text-brand-navy" lang={post.locale}>{post.title}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link className={twButton} href={`/${post.locale}/blog/${post.slug}`} hrefLang={post.locale}>{t.readOriginal}</Link>
            <Link className={`${twButton} ${twButtonVariantSecondary}`} href={`/${locale}/blog`}>{t.browse}</Link>
          </div>
        </div>
      </section>
    </main>;
  }

  const updatedAt = updatedAfterPublishing(post);
  const formatDate = (value: string) => new Intl.DateTimeFormat(locale === "de" ? "de-AT" : "en-AT", { dateStyle: "long" }).format(new Date(value));
  const articlePath = `/blog/${post.slug}`;
  const sources = post.sources ?? [];
  const review = post.reviewed_by && post.reviewed_at ? { name: post.reviewed_by, date: post.reviewed_at } : null;
  // "Read next": the product page that does this work (unless the article already links it) and related articles.
  const topic = getBlogTopic(locale, post.slug);
  const productPath = topic && `/${locale}${topic.product.path}`;
  const showProduct = Boolean(productPath && !(post.content || "").includes(productPath));
  const related = topic ? await publishedGuides(locale, topic.related) : [];
  const structuredData = graph(
    blogPosting({ locale, path: articlePath, headline: post.title, description: post.excerpt, authorName: post.author_name, publishedAt: post.published_at, modifiedAt: updatedAt ?? post.published_at, image: post.og_image_url || post.cover_image_url, sources }),
    review && reviewedWebPage({ locale, path: articlePath, reviewedBy: review.name, reviewedAt: review.date }),
    breadcrumbs(locale, [{ name: "Blog", path: "/blog" }, { name: post.title, path: articlePath }]),
  );

  return <main className={twBlogArticlePage}>
    <JsonLd data={structuredData}/>
    <article className={`${twBlogArticle} ${twSectionShell}`}>
      <Link className={twBlogBack} href={`/${locale}/blog`}>← {t.allArticles}</Link>
      <header className={twBlogArticlePartHeader}>
        <span className={twEyebrow}>{t.eyebrow}</span>
        <h1>{post.title}</h1>
        <p className={twBlogArticlePartExcerpt}>{post.excerpt}</p>
        <div className={twBlogArticlePartByline}><span>{post.author_name || "Docelix"}</span>{post.published_at && <><span aria-hidden="true">·</span><time dateTime={post.published_at}>{formatDate(post.published_at)}</time></>}{updatedAt && <><span aria-hidden="true">·</span><span>{t.updated} <time dateTime={updatedAt}>{formatDate(updatedAt)}</time></span></>}</div>
        {review && <p className={twBlogArticlePartReview}>{t.reviewed(review.name, formatDate(review.date))}</p>}
      </header>
      {/* eslint-disable-next-line @next/next/no-img-element -- cover images are on arbitrary hosts */}
      {post.cover_image_url && <img className={twBlogArticlePartCover} src={post.cover_image_url} alt="" fetchPriority="high"/>}
      <div className={twBlogArticlePartContent}>{renderMarkdown(post.content || "")}</div>
      {sources.length > 0 && <section className={twBlogArticlePartSources} aria-labelledby="article-sources"><h2 id="article-sources">{t.sources}</h2><ol>{sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ol></section>}
      {(showProduct || related.length > 0) && <nav className={twReadNext} aria-labelledby="article-read-next"><h2 id="article-read-next">{t.readNext}</h2><ul>
        {topic && showProduct && <li><Link href={`/${locale}${topic.product.path}`}>{topic.product.label}</Link><small>{t.inDocelix}</small></li>}
        {related.map((item) => <li key={item.slug}><Link href={`/${locale}/blog/${item.slug}`}>{item.title}</Link><small>{item.excerpt}</small></li>)}
      </ul></nav>}
      <footer className={twBlogArticlePartFooter}><p>{t.cta}</p><Link className={twButton} href={`/${locale}/demo`}>{t.demo} <span aria-hidden="true">→</span></Link></footer>
    </article>
  </main>;
}
