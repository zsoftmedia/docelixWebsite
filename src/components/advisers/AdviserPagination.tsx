import Link from "next/link";
import { getAdviserCopy } from "@/lib/adviserCopy";
import { advisersHref } from "@/lib/advisers";
import type { AdviserQuery } from "@/lib/marketingApi";
import type { Locale } from "@/lib/site";

const BOX = "box-border inline-flex h-10 min-w-10 items-center justify-center rounded-[9px] border border-solid px-3 text-sm font-semibold no-underline";
const LINK = `${BOX} border-[var(--line)] bg-white text-[var(--navy)] hover:border-[var(--blue)] hover:text-[var(--blue)]`;
const CURRENT = `${BOX} border-[var(--navy)] bg-[var(--navy)] text-white`;

/** Page links for the directory; shows first, last and the pages next to the current one. */
export function AdviserPagination({ locale, query, page, pages }: { locale: Locale; query: Omit<AdviserQuery, "limit">; page: number; pages: number }) {
  if (pages <= 1) return null;
  const t = getAdviserCopy(locale).pagination;
  const hrefFor = (n: number) => advisersHref(locale, { ...query, page: n });
  const numbers = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);

  return <nav aria-label={t.label} className="mt-8 flex flex-wrap items-center justify-center gap-2">
    {page > 1 ? <Link className={LINK} rel="prev" href={hrefFor(page - 1)}>{t.previous}</Link> : null}
    {numbers.map((n, i) => <span key={n} className="contents">
      {i > 0 && n - numbers[i - 1] > 1 ? <span aria-hidden className="px-1 text-[var(--muted)]">…</span> : null}
      {n === page
        ? <span aria-current="page" aria-label={t.page(n)} className={CURRENT}>{n}</span>
        : <Link className={LINK} aria-label={t.page(n)} href={hrefFor(n)}>{n}</Link>}
    </span>)}
    {page < pages ? <Link className={LINK} rel="next" href={hrefFor(page + 1)}>{t.next}</Link> : null}
  </nav>;
}
