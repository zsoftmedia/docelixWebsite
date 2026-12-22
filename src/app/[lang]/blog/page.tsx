import { twButton, twEyebrow, twSectionShell } from "@/styles/shared";
import {
  twBlogCard,
  twBlogCardPartBody,
  twBlogCardPartDate,
  twBlogCardPartImage,
  twBlogCardPartImageVariantPlaceholder,
  twBlogCardPartLink,
  twBlogCardPartRead,
  twBlogCta,
  twBlogEmpty,
  twBlogGrid,
  twBlogIntro,
  twBlogPage,
} from "@/styles/blog";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPosts } from "@/lib/marketingApi";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> { const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const de = params.lang === "de";
  return pageMetadata({
    locale: params.lang,
    path: "/blog",
    title: de ? "Finanzwissen für KMU und Selbstständige" : "Finance insights for SMEs and freelancers",
    description: de ? "Praxisnahe Artikel zu Rechnungen, Buchhaltung und Finanzen für Unternehmen in Österreich." : "Practical articles about invoicing, accounting, and finance for businesses.",
  });
}

export default async function BlogIndexPage(props: { params: Promise<{ lang: string }> }) { const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const de = params.lang === "de";
  const posts = await getPublishedPosts(params.lang);
  return <main className={twBlogPage}>
    <section className={`${twBlogIntro} ${twSectionShell}`}>
      <span className={twEyebrow}>{de ? "Der Docelix Blog" : "The Docelix blog"}</span>
      <h1>{de ? "Klarheit für Ihren Finanzalltag." : "Clarity for everyday finance."}</h1>
      <p>{de ? "Wissen, Ideen und praktische Anleitungen rund um Rechnungen, Buchhaltung und moderne Finanzabläufe." : "Ideas and practical guidance for invoicing, accounting, and modern finance workflows."}</p>
    </section>
    <section className={`${twBlogGrid} ${twSectionShell}`} aria-label={de ? "Blogartikel" : "Blog articles"}>
      {posts.length ? posts.map((post) => <article className={twBlogCard} key={post.id}>
        <Link className={twBlogCardPartLink} href={`/${params.lang}/blog/${post.slug}`}>
          {post.cover_image_url ? <div className={twBlogCardPartImage}>
            {/* eslint-disable-next-line @next/next/no-img-element -- cover images are on arbitrary hosts; next/image would need every host allowed */}
            <img src={post.cover_image_url} alt="" loading="lazy"/></div> : <div className={`${twBlogCardPartImage} ${twBlogCardPartImageVariantPlaceholder}`}><span>Docelix Journal</span></div>}
          <div className={twBlogCardPartBody}>
            <span className={twBlogCardPartDate}>{post.published_at ? new Intl.DateTimeFormat(de ? "de-AT" : "en-AT", { dateStyle: "long" }).format(new Date(post.published_at)) : ""}</span>
            <h2>{post.title}</h2><p>{post.excerpt}</p>
            <span className={twBlogCardPartRead}>{de ? "Artikel lesen" : "Read article"} <span aria-hidden="true">→</span></span>
          </div>
        </Link>
      </article>) : <div className={twBlogEmpty}><span className={twEyebrow}>{de ? "Neuigkeiten" : "Updates"}</span><h2>{de ? "Neue Beiträge sind in Vorbereitung." : "New articles are on the way."}</h2><p>{de ? "Schauen Sie bald wieder vorbei." : "Please check back soon."}</p></div>}
    </section>
    <section className={`${twBlogCta} ${twSectionShell}`}><div><span className={twEyebrow}>{de ? "Docelix kennenlernen" : "Discover Docelix"}</span><h2>{de ? "Weniger Aufwand. Mehr Überblick." : "Less admin. More clarity."}</h2></div><Link className={twButton} href={`/${params.lang}/demo`}>{de ? "Persönliche Demo anfragen" : "Request a personal demo"} <span aria-hidden="true">→</span></Link></section>
  </main>;
}
