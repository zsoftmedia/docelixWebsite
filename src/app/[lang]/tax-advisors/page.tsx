import {
  twButton,
  twButtonVariantSecondary,
  twEyebrow,
  twSectionShell,
} from "@/styles/shared";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdviserCard } from "@/components/advisers/AdviserCard";
import { AdviserFilters } from "@/components/advisers/AdviserFilters";
import { AdviserPagination } from "@/components/advisers/AdviserPagination";
import { DirectoryNotice } from "@/components/advisers/AdviserUi";
import { getAdviserCopy } from "@/lib/adviserCopy";
import {
  ADVISERS_PAGE_SIZE,
  advisersHref,
  advisersQueryFromSearch,
} from "@/lib/advisers";
import { getPublicAdvisers } from "@/lib/marketingApi";
import { pageMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

type PageProps = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const params = await props.params;
  const searchParams = await props.searchParams;
  if (!isLocale(params.lang)) return {};
  const t = getAdviserCopy(params.lang).meta;
  const meta = pageMetadata({
    locale: params.lang,
    path: "/tax-advisors",
    title: t.title,
    description: t.description,
  });
  // Filtered and paged views point to the main directory as canonical and are not indexed separately.
  const filtered = ["role", "city", "q", "page"].some(
    (key) => searchParams[key],
  );
  return filtered ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function TaxAdvisorsPage(props: PageProps) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  if (!isLocale(params.lang)) notFound();
  const locale = params.lang;
  const t = getAdviserCopy(locale);
  const query = advisersQueryFromSearch(searchParams);
  const filtered = Boolean(query.role || query.city || query.q);

  // The page asks the API for exactly what is shown; the unfiltered call (cached) only feeds the city list.
  const [results, everyone] = await Promise.all([
    getPublicAdvisers({
      role: query.role,
      city: query.city,
      q: query.q,
      page: query.page,
      limit: ADVISERS_PAGE_SIZE,
    }),
    getPublicAdvisers(),
  ]);
  const cities = Array.from(
    new Set((everyone?.data ?? []).map((a) => a.city)),
  ).sort((a, b) => a.localeCompare(b, locale));
  const pages = results
    ? Math.max(1, Math.ceil(results.total / ADVISERS_PAGE_SIZE))
    : 1;

  return (
    <main>
      <section className={`${twSectionShell} pb-8 pt-[var(--space-page-top)]`}>
        <span className={twEyebrow}>{t.hero.eyebrow}</span>
        <h1 className="mb-4 mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] text-brand-navy">
          {t.hero.title}
        </h1>
        <p className="m-0 max-w-2xl text-lg">{t.hero.lead}</p>
      </section>

      <section className={`${twSectionShell} pb-16`} aria-label={t.directory.label}>
        {!results ? (
          <DirectoryNotice
            title={t.directory.unavailableTitle}
            text={t.directory.retry}
          />
        ) : !filtered && results.total === 0 ? (
          <DirectoryNotice
            title={t.directory.emptyTitle}
            text={t.directory.emptyText}
          />
        ) : (
          <>
            <AdviserFilters
              locale={locale}
              cities={cities}
              initial={{ role: query.role, city: query.city, q: query.q }}
            />
            <p className="mb-5 mt-4 text-sm" aria-live="polite">
              {t.directory.count(results.total)}
              {pages > 1 ? ` · ${t.directory.pageOf(query.page, pages)}` : null}
              {filtered ? (
                <>
                  {" "}
                  ·{" "}
                  <Link
                    className="font-semibold text-brand-blue hover:underline"
                    href={advisersHref(locale, {})}
                    scroll={false}
                  >
                    {t.directory.clearFilters}
                  </Link>
                </>
              ) : null}
            </p>
            {results.data.length ? (
              <ul className="m-0 grid gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
                {results.data.map((a) => (
                  <AdviserCard key={a.id} locale={locale} adviser={a} />
                ))}
              </ul>
            ) : (
              <DirectoryNotice
                title={t.directory.noMatchTitle}
                text={t.directory.noMatchText}
              />
            )}
            <AdviserPagination
              locale={locale}
              query={query}
              page={query.page}
              pages={pages}
            />
          </>
        )}
      </section>

      <section className={`${twSectionShell} pb-[var(--space-page-end)]`}>
        <div className="grid gap-6 rounded-[var(--radius)] border border-solid border-[#f1ddd2] bg-[linear-gradient(135deg,#fff1e9_0%,#fff8f4_45%,#f3f7ff_100%)] p-8 md:grid-cols-[1fr_auto] md:items-center md:p-16">
          <div>
            <span className={twEyebrow}>{t.join.eyebrow}</span>
            <h2 className="mb-3 mt-3 text-[clamp(1.5rem,2.5vw,2.1rem)] text-brand-navy">
              {t.join.title}
            </h2>
            <p className="m-0 max-w-2xl text-[#4d6275]">{t.join.text}</p>
          </div>
          <div className="flex flex-col gap-2.5">
            <Link
              className={twButton}
              href={`/${locale}/solutions/tax-adviser-collaboration`}
            >
              {t.join.forPractices}
            </Link>
            <Link
              className={`${twButton} ${twButtonVariantSecondary}`}
              href={`/${locale}/demo`}
            >
              {t.join.demo}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
