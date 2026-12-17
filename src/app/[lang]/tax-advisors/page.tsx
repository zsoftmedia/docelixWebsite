import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdviserCard } from "@/components/advisers/AdviserCard";
import { AdviserFilters } from "@/components/advisers/AdviserFilters";
import { ADVISERS_PAGE_SIZE, advisersHref, advisersQueryFromSearch } from "@/lib/advisers";
import { getPublicAdvisers } from "@/lib/marketingApi";
import { pageMetadata } from "@/lib/seo";
import { isLocale, type Locale } from "@/lib/site";

type PageProps = { params: { lang: string }; searchParams: Record<string, string | string[] | undefined> };

export function generateMetadata({ params, searchParams }: PageProps): Metadata {
  if (!isLocale(params.lang)) return {};
  const de = params.lang === "de";
  const meta = pageMetadata({
    locale: params.lang,
    path: "/tax-advisors",
    title: de ? "Steuerberater und Buchhalter, die mit Docelix arbeiten" : "Tax advisers and accountants who work with Docelix",
    description: de
      ? "Finden Sie eine Steuerberatung oder Buchhaltung, die Docelix kennt: Belege, Buchhaltung und UVA in einem gemeinsamen Arbeitsbereich."
      : "Find a tax adviser or accountant who knows Docelix: documents, bookkeeping and VAT returns in one shared workspace.",
  });
  // Filtered and paged views point to the main directory as canonical and are not indexed separately.
  const filtered = ["role", "city", "q", "page"].some((key) => searchParams[key]);
  return filtered ? { ...meta, robots: { index: false, follow: true } } : meta;
}

function Notice({ title, text }: { title: string; text: string }) {
  return <div role="status" className="rounded-[var(--radius)] border border-solid border-[var(--line)] bg-[var(--warm)] p-8 text-center">
    <h2 className="m-0 text-xl text-[var(--navy)]">{title}</h2>
    <p className="mx-auto mb-0 mt-2 max-w-xl">{text}</p>
  </div>;
}

function Pagination({ locale, query, page, pages }: { locale: Locale; query: ReturnType<typeof advisersQueryFromSearch>; page: number; pages: number }) {
  if (pages <= 1) return null;
  const de = locale === "de";
  const box = "box-border inline-flex h-10 min-w-10 items-center justify-center rounded-[9px] border border-solid px-3 text-sm font-semibold no-underline";
  const link = `${box} border-[var(--line)] bg-white text-[var(--navy)] hover:border-[var(--blue)] hover:text-[var(--blue)]`;
  const current = `${box} border-[var(--navy)] bg-[var(--navy)] text-white`;
  const numbers = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  return <nav aria-label={de ? "Seiten" : "Pages"} className="mt-8 flex flex-wrap items-center justify-center gap-2">
    {page > 1 ? <Link className={link} rel="prev" href={advisersHref(locale, { ...query, page: page - 1 })}>{de ? "Zurück" : "Previous"}</Link> : null}
    {numbers.map((n, i) => <span key={n} className="contents">
      {i > 0 && n - numbers[i - 1] > 1 ? <span aria-hidden className="px-1 text-[var(--muted)]">…</span> : null}
      {n === page
        ? <span aria-current="page" className={current}>{n}</span>
        : <Link className={link} href={advisersHref(locale, { ...query, page: n })}>{n}</Link>}
    </span>)}
    {page < pages ? <Link className={link} rel="next" href={advisersHref(locale, { ...query, page: page + 1 })}>{de ? "Weiter" : "Next"}</Link> : null}
  </nav>;
}

export default async function TaxAdvisorsPage({ params, searchParams }: PageProps) {
  if (!isLocale(params.lang)) notFound();
  const locale = params.lang;
  const de = locale === "de";
  const query = advisersQueryFromSearch(searchParams);
  const filtered = Boolean(query.role || query.city || query.q);

  // The page asks the API for exactly what is shown; the unfiltered call (cached) only feeds the city list.
  const [results, everyone] = await Promise.all([
    getPublicAdvisers({ role: query.role, city: query.city, q: query.q, page: query.page, limit: ADVISERS_PAGE_SIZE }),
    getPublicAdvisers(),
  ]);
  const cities = Array.from(new Set((everyone?.data ?? []).map((a) => a.city))).sort((a, b) => a.localeCompare(b, "de"));
  const pages = results ? Math.max(1, Math.ceil(results.total / ADVISERS_PAGE_SIZE)) : 1;

  return <main>
    <section className="section-shell pb-8 pt-16 md:pt-24">
      <span className="eyebrow">{de ? "Für Steuerberater" : "For tax advisors"}</span>
      <h1 className="mb-4 mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] text-[var(--navy)]">
        {de ? "Steuerberatung und Buchhaltung, die Docelix kennen." : "Tax advisers and accountants who know Docelix."}
      </h1>
      <p className="m-0 max-w-2xl text-lg">
        {de
          ? "Diese Kanzleien arbeiten mit Docelix. Sie sehen Ihre Belege, Buchungen und UVA-Daten direkt im gemeinsamen Arbeitsbereich, ganz ohne Ordner voller Ausdrucke."
          : "These practices work with Docelix. They see your documents, bookings and VAT data directly in a shared workspace, with no folders of printouts."}
      </p>
    </section>

    <section className="section-shell pb-16" aria-label={de ? "Beraterverzeichnis" : "Adviser directory"}>
      {!results ? <Notice title={de ? "Das Verzeichnis ist gerade nicht erreichbar." : "The directory is not available right now."} text={de ? "Bitte versuchen Sie es in ein paar Minuten erneut." : "Please try again in a few minutes."}/>
        : !filtered && results.total === 0 ? <Notice title={de ? "Die ersten Kanzleien werden gerade eingetragen." : "The first practices are being added."} text={de ? "Schauen Sie bald wieder vorbei, oder fragen Sie uns nach einer Empfehlung." : "Check back soon, or ask us for a recommendation."}/>
        : <>
          <AdviserFilters locale={locale} cities={cities} initial={{ role: query.role, city: query.city, q: query.q }}/>
          <p className="mb-5 mt-4 text-sm" aria-live="polite">
            {de ? `${results.total} ${results.total === 1 ? "Kanzlei" : "Kanzleien"}` : `${results.total} ${results.total === 1 ? "practice" : "practices"}`}
            {pages > 1 ? (de ? ` · Seite ${query.page} von ${pages}` : ` · page ${query.page} of ${pages}`) : null}
            {filtered ? <> · <Link className="font-semibold text-[var(--blue)] hover:underline" href={advisersHref(locale, {})} scroll={false}>{de ? "Filter zurücksetzen" : "Clear filters"}</Link></> : null}
          </p>
          {results.data.length
            ? <ul className="m-0 grid gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">{results.data.map((a) => <AdviserCard key={a.id} locale={locale} adviser={a}/>)}</ul>
            : <Notice title={de ? "Keine Kanzlei passt zu Ihrer Suche." : "No practice matches your search."} text={de ? "Versuchen Sie einen anderen Ort oder Begriff." : "Try another city or term."}/>}
          <Pagination locale={locale} query={query} page={query.page} pages={pages}/>
        </>}
    </section>

    <section className="section-shell pb-24">
      <div className="grid gap-6 rounded-[var(--radius)] bg-[var(--navy)] p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
        <div>
          <span className="eyebrow eyebrow--light">{de ? "Sie sind Steuerberater:in oder Buchhalter:in?" : "Are you a tax adviser or accountant?"}</span>
          <h2 className="mb-3 mt-3 text-[clamp(1.5rem,2.5vw,2.1rem)] text-white">{de ? "Lassen Sie Ihre Kanzlei hier eintragen." : "Get your practice listed here."}</h2>
          <p className="m-0 max-w-2xl text-[#c3d0da]">
            {de
              ? "Kostenlos für Kanzleien mit Docelix-Konto: Unter Profil › Verzeichniseintrag schalten Sie Ihren Eintrag ein, und Sie entscheiden, welche Kanzleidaten sichtbar sind."
              : "Free for practices with a Docelix account: switch it on under Profile › Directory listing, and you decide which practice details are shown."}
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          <Link className="button button--light" href={`/${locale}/solutions/tax-adviser-collaboration`}>{de ? "Docelix für Kanzleien" : "Docelix for practices"}</Link>
          <Link className="button button--ghost-light" href={`/${locale}/demo`}>{de ? "Demo buchen" : "Book a demo"}</Link>
        </div>
      </div>
    </section>
  </main>;
}
