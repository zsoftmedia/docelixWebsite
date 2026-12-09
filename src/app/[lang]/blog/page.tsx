import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPosts } from "@/lib/marketingApi";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLocale(params.lang)) return {};
  const de = params.lang === "de";
  return pageMetadata({
    locale: params.lang,
    path: "/blog",
    title: de ? "Finanzwissen für KMU und Selbstständige" : "Finance insights for SMEs and freelancers",
    description: de ? "Praxisnahe Artikel zu Rechnungen, Buchhaltung und Finanzen für Unternehmen in Österreich." : "Practical articles about invoicing, accounting, and finance for businesses.",
  });
}

export default async function BlogIndexPage({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) notFound();
  const de = params.lang === "de";
  const posts = await getPublishedPosts(params.lang);
  return <main className="blog-page">
    <section className="blog-intro section-shell">
      <span className="eyebrow">{de ? "Der Docelix Blog" : "The Docelix blog"}</span>
      <h1>{de ? "Klarheit für Ihren Finanzalltag." : "Clarity for everyday finance."}</h1>
      <p>{de ? "Wissen, Ideen und praktische Anleitungen rund um Rechnungen, Buchhaltung und moderne Finanzabläufe." : "Ideas and practical guidance for invoicing, accounting, and modern finance workflows."}</p>
    </section>
    <section className="blog-grid section-shell" aria-label={de ? "Blogartikel" : "Blog articles"}>
      {posts.length ? posts.map((post) => <article className="blog-card" key={post.id}>
        <Link className="blog-card__link" href={`/${params.lang}/blog/${post.slug}`}>
          {post.cover_image_url ? <div className="blog-card__image"><img src={post.cover_image_url} alt="" loading="lazy"/></div> : <div className="blog-card__image blog-card__image--placeholder"><span>Docelix Journal</span></div>}
          <div className="blog-card__body">
            <span className="blog-card__date">{post.published_at ? new Intl.DateTimeFormat(de ? "de-AT" : "en-AT", { dateStyle: "long" }).format(new Date(post.published_at)) : ""}</span>
            <h2>{post.title}</h2><p>{post.excerpt}</p>
            <span className="blog-card__read">{de ? "Artikel lesen" : "Read article"} <span aria-hidden="true">→</span></span>
          </div>
        </Link>
      </article>) : <div className="blog-empty"><span className="eyebrow">{de ? "Demnächst" : "Coming soon"}</span><h2>{de ? "Neue Beiträge sind in Vorbereitung." : "New articles are on the way."}</h2><p>{de ? "Schauen Sie bald wieder vorbei." : "Please check back soon."}</p></div>}
    </section>
    <section className="blog-cta section-shell"><div><span className="eyebrow">{de ? "Docelix kennenlernen" : "Discover Docelix"}</span><h2>{de ? "Weniger Aufwand. Mehr Überblick." : "Less admin. More clarity."}</h2></div><Link className="button" href={`/${params.lang}/demo`}>{de ? "Persönliche Demo anfragen" : "Request a personal demo"} <span aria-hidden="true">→</span></Link></section>
  </main>;
}
