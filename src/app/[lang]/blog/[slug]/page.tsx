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
  twBlogBack,
} from "@/styles/blog";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getPublishedPost, type BlogPost } from "@/lib/marketingApi";
import { isLocale, type Locale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { renderMarkdown } from "@/lib/renderMarkdown";

type PageParams = { params: Promise<{ lang: string; slug: string }> };

const copy = {
  de: {
    notFound: "Artikel nicht gefunden",
    allArticles: "Alle Beiträge",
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
    title: found.post.title,
    description: found.post.excerpt,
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

  return <main className={twBlogArticlePage}>
    <article className={`${twBlogArticle} ${twSectionShell}`}>
      <Link className={twBlogBack} href={`/${locale}/blog`}>← {t.allArticles}</Link>
      <header className={twBlogArticlePartHeader}>
        <span className={twEyebrow}>{t.eyebrow}</span>
        <h1>{post.title}</h1>
        <p className={twBlogArticlePartExcerpt}>{post.excerpt}</p>
        <div className={twBlogArticlePartByline}><span>{post.author_name || "Docelix"}</span>{post.published_at && <><span aria-hidden="true">·</span><time dateTime={post.published_at}>{new Intl.DateTimeFormat(locale === "de" ? "de-AT" : "en-AT", { dateStyle: "long" }).format(new Date(post.published_at))}</time></>}</div>
      </header>
      {/* eslint-disable-next-line @next/next/no-img-element -- cover images are on arbitrary hosts */}
      {post.cover_image_url && <img className={twBlogArticlePartCover} src={post.cover_image_url} alt="" fetchPriority="high"/>}
      <div className={twBlogArticlePartContent}>{renderMarkdown(post.content || "")}</div>
      <footer className={twBlogArticlePartFooter}><p>{t.cta}</p><Link className={twButton} href={`/${locale}/demo`}>{t.demo} <span aria-hidden="true">→</span></Link></footer>
    </article>
  </main>;
}
