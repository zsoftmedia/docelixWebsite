import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPost } from "@/lib/marketingApi";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { renderMarkdown } from "@/lib/renderMarkdown";

type PageParams = { params: { lang: string; slug: string } };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  if (!isLocale(params.lang)) return {};
  const post = await getPublishedPost(params.lang, params.slug);
  if (!post) return { title: params.lang === "de" ? "Artikel nicht gefunden" : "Article not found", robots: { index: false, follow: false } };
  return pageMetadata({
    locale: params.lang,
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.excerpt,
  });
}

export default async function BlogArticlePage({ params }: PageParams) {
  if (!isLocale(params.lang)) notFound();
  const post = await getPublishedPost(params.lang, params.slug);
  if (!post) notFound();
  const de = params.lang === "de";
  return <main className="blog-article-page">
    <article className="blog-article section-shell">
      <Link className="blog-back" href={`/${params.lang}/blog`}>← {de ? "Alle Beiträge" : "All articles"}</Link>
      <header className="blog-article__header">
        <span className="eyebrow">{de ? "Finanzen & Unternehmertum" : "Finance & business"}</span>
        <h1>{post.title}</h1>
        <p className="blog-article__excerpt">{post.excerpt}</p>
        <div className="blog-article__byline"><span>{post.author_name || "Docelix"}</span>{post.published_at && <><span aria-hidden="true">·</span><time dateTime={post.published_at}>{new Intl.DateTimeFormat(de ? "de-AT" : "en-AT", { dateStyle: "long" }).format(new Date(post.published_at))}</time></>}</div>
      </header>
      {post.cover_image_url && <img className="blog-article__cover" src={post.cover_image_url} alt="" fetchPriority="high"/>}
      <div className="blog-article__content">{renderMarkdown(post.content || "")}</div>
      <footer className="blog-article__footer"><p>{de ? "Möchten Sie Docelix in Ihren eigenen Abläufen sehen?" : "Want to see Docelix in your own workflows?"}</p><Link className="button" href={`/${params.lang}/demo`}>{de ? "Demo anfragen" : "Request a demo"} <span aria-hidden="true">→</span></Link></footer>
    </article>
  </main>;
}
