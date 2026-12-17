import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuGlobe, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { AdviserBadges, AdviserLogo, CARD } from "@/components/advisers/AdviserCard";
import { advisersHref, hostOf, placeOf, roleLabel, telHref } from "@/lib/advisers";
import { getPublicAdviser } from "@/lib/marketingApi";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

type PageProps = { params: { lang: string; id: string } };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  if (!isLocale(params.lang)) return {};
  const de = params.lang === "de";
  const adviser = await getPublicAdviser(params.id);
  if (!adviser || adviser === "not_found") return { title: de ? "Kanzlei nicht gefunden" : "Practice not found", robots: { index: false, follow: false } };
  return pageMetadata({
    locale: params.lang,
    path: `/tax-advisors/${adviser.id}`,
    title: `${adviser.practice_name} · ${roleLabel(params.lang, adviser.role)} in ${adviser.city}`,
    description: (adviser.description || (de ? `${adviser.practice_name} arbeitet mit Docelix.` : `${adviser.practice_name} works with Docelix.`)).slice(0, 160),
  });
}

export default async function AdviserPage({ params }: PageProps) {
  if (!isLocale(params.lang)) notFound();
  const locale = params.lang;
  const de = locale === "de";
  const adviser = await getPublicAdviser(params.id);
  if (adviser === "not_found") notFound();

  const back = <Link href={advisersHref(locale, {})} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--blue)] no-underline hover:underline">
    <LuArrowLeft aria-hidden size={16}/>{de ? "Alle Kanzleien" : "All practices"}
  </Link>;

  if (!adviser) {
    return <main className="section-shell pb-24 pt-16 md:pt-24">
      {back}
      <div role="status" className="mt-6 rounded-[var(--radius)] border border-solid border-[var(--line)] bg-[var(--warm)] p-8 text-center">
        <h1 className="m-0 text-xl text-[var(--navy)]">{de ? "Das Profil ist gerade nicht erreichbar." : "This profile is not available right now."}</h1>
        <p className="mb-0 mt-2">{de ? "Bitte versuchen Sie es in ein paar Minuten erneut." : "Please try again in a few minutes."}</p>
      </div>
    </main>;
  }

  const contacts = [
    adviser.website && { icon: <LuGlobe aria-hidden size={18}/>, label: hostOf(adviser.website), href: adviser.website, external: true },
    adviser.contact_email && { icon: <LuMail aria-hidden size={18}/>, label: adviser.contact_email, href: `mailto:${adviser.contact_email}` },
    adviser.phone && { icon: <LuPhone aria-hidden size={18}/>, label: adviser.phone, href: telHref(adviser.phone) },
  ].filter(Boolean) as { icon: ReactNode; label: string; href: string; external?: boolean }[];

  // Structured data so search engines can show the practice as a local business.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": adviser.role === "tax_adviser" ? "AccountingService" : "ProfessionalService",
    name: adviser.practice_name,
    description: adviser.description ?? undefined,
    url: adviser.website ?? undefined,
    email: adviser.contact_email ?? undefined,
    telephone: adviser.phone ?? undefined,
    logo: adviser.logo_url ?? undefined,
    address: { "@type": "PostalAddress", addressLocality: adviser.city, postalCode: adviser.postal_code ?? undefined, addressCountry: adviser.country ?? undefined },
  };

  return <main className="section-shell pb-24 pt-16 md:pt-24">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}/>
    {back}

    <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
      <article className={`${CARD} p-6 md:p-10`}>
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <AdviserLogo adviser={adviser} size="lg"/>
          <div className="min-w-0">
            <h1 className="m-0 text-[clamp(1.6rem,3vw,2.3rem)] leading-tight text-[var(--navy)]">{adviser.practice_name}</h1>
            {adviser.contact_name ? <p className="m-0 mt-1">{adviser.contact_name}</p> : null}
            <p className="m-0 mt-1 flex items-center gap-1.5 text-sm"><LuMapPin aria-hidden size={16}/>{placeOf(adviser)}</p>
          </div>
        </header>
        <div className="mt-5"><AdviserBadges locale={locale} adviser={adviser}/></div>

        {adviser.description ? <section className="mt-8">
          <h2 className="m-0 text-base text-[var(--navy)]">{de ? "Über die Kanzlei" : "About the practice"}</h2>
          <p className="mb-0 mt-2 whitespace-pre-line">{adviser.description}</p>
        </section> : null}

        {adviser.services.length ? <section className="mt-8">
          <h2 className="m-0 text-base text-[var(--navy)]">{de ? "Leistungen" : "Services"}</h2>
          <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
            {adviser.services.map((s) => <li key={s} className="rounded-lg border border-solid border-[var(--line)] px-3 py-1 text-sm text-[var(--ink)]">{s}</li>)}
          </ul>
        </section> : null}
      </article>

      <aside className={`${CARD} p-6`} aria-label={de ? "Kontakt" : "Contact"}>
        <h2 className="m-0 text-base text-[var(--navy)]">{de ? "Kontakt" : "Contact"}</h2>
        <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0">
          {contacts.map((c) => <li key={c.href}>
            <a className="inline-flex items-center gap-2.5 break-all text-[var(--ink)] no-underline hover:text-[var(--blue)]" href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer nofollow ugc" } : {})}>
              <span className="text-[var(--blue)]">{c.icon}</span>{c.label}
            </a>
          </li>)}
        </ul>
        <p className="mb-0 mt-6 border-0 border-t border-solid border-[var(--line)] pt-4 text-xs">
          {de
            ? "Angaben der Kanzlei. Docelix vermittelt keine Beratung und erhält keine Provision."
            : "Details provided by the practice. Docelix does not arrange advice or take a commission."}
        </p>
      </aside>
    </div>
  </main>;
}
