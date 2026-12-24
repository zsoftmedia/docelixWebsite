import Link from "next/link";
import { twButton, twButtonVariantSecondary, twEyebrow, twSectionBlock, twSectionShell } from "@/styles/shared";
import {
  twLandingGuides,
  twLandingLegal,
  twLandingLimits,
  twLandingProse,
  twLandingSignup,
  twLandingSignupActions,
  twLandingSources,
} from "@/styles/landing";
import type { Landing } from "@/lib/landingContent";
import type { BlogPost } from "@/lib/marketingApi";
import { getPublishedPosts } from "@/lib/marketingApi";
import { appRegisterUrl, type Locale } from "@/lib/site";
import { Icon } from "./Icon";

/** Published articles for the given slugs, in that order. Unpublished or unreachable posts drop out. */
export async function publishedGuides(locale: Locale, slugs: string[]): Promise<BlogPost[]> {
  if (!slugs.length) return [];
  const posts = await getPublishedPosts(locale);
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  return slugs.map((slug) => bySlug.get(slug)).filter((post): post is BlogPost => Boolean(post));
}

/**
 * The search-intent content of a feature or solution page: explanation, legal frame with official sources, limits,
 * related articles, and a sign-up call to action. A server component, so every link is in the initial HTML.
 */
export function LandingSections({ landing, locale, guides }: { landing: Landing; locale: Locale; guides: BlogPost[] }) {
  const de = locale === "de";
  return (
    <>
      <section className={`${twSectionShell} ${twSectionBlock}`}>
        <div className={twLandingProse}>
          {landing.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
              {section.bullets && (
                <ul>
                  {section.bullets.map((item) => <li key={item}><Icon name="check" size={17} />{item}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {landing.legal && (
        <section className={twSectionShell} aria-labelledby="landing-legal">
          <div className={twLandingLegal}>
            <span className={twEyebrow}>{de ? "Rechtlicher Rahmen" : "Legal frame"}</span>
            <h2 id="landing-legal">{landing.legal.heading}</h2>
            <p>{landing.legal.intro}</p>
            <ol>{landing.legal.items.map((item) => <li key={item}>{item}</li>)}</ol>
            {landing.sources && landing.sources.length > 0 && (
              <div className={twLandingSources}>
                <h3>{de ? "Quellen" : "Sources"}</h3>
                <ul>
                  {landing.sources.map((source) => (
                    <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a></li>
                  ))}
                </ul>
              </div>
            )}
            <small>{landing.legal.note}</small>
          </div>
        </section>
      )}

      <section className={`${twSectionShell} ${twSectionBlock}`}>
        <div className={twLandingLimits}>
          <Icon name="shield" size={24} />
          <div>
            <strong>{landing.limits.heading}</strong>
            <ul>{landing.limits.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className={twSectionShell}>
        <div className={twLandingSignup}>
          <div>
            <h2>{de ? "Mit Ihren eigenen Daten ausprobieren" : "Try it with your own data"}</h2>
            <p>{de ? "Legen Sie ein Konto an oder lassen Sie sich Docelix in einer persönlichen Demo zeigen." : "Create an account or see Docelix in a personal demo."}</p>
          </div>
          <div className={twLandingSignupActions}>
            <a className={twButton} href={appRegisterUrl}>{de ? "Kostenlos registrieren" : "Sign up for free"}<Icon name="arrow" size={18} /></a>
            <Link className={`${twButton} ${twButtonVariantSecondary}`} href={`/${locale}/demo`}>{de ? "Demo anfragen" : "Request a demo"}</Link>
          </div>
        </div>
      </section>

      <GuideList locale={locale} guides={guides} />
    </>
  );
}

/** Articles that explain the work of a product page; renders nothing when none is published. */
export function GuideList({ locale, guides }: { locale: Locale; guides: BlogPost[] }) {
  if (!guides.length) return null;
  const de = locale === "de";
  return (
    <section className={`${twSectionShell} ${twSectionBlock} ${twLandingGuides}`} aria-labelledby="landing-guides">
      <span className={twEyebrow}>{de ? "Ratgeber" : "Guides"}</span>
      <h2 id="landing-guides">{de ? "Hintergrundwissen zum Thema" : "Background reading"}</h2>
      <div>
        {guides.map((post) => (
          <Link key={post.slug} href={`/${locale}/blog/${post.slug}`}>
            <strong>{post.title}</strong>
            <span>{post.excerpt}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
