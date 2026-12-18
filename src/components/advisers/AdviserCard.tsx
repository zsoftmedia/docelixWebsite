import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { getAdviserCopy } from "@/lib/adviserCopy";
import { adviserHref } from "@/lib/advisers";
import type { PublicAdviser } from "@/lib/marketingApi";
import type { Locale } from "@/lib/site";
import { AdviserFacts, AdviserLogo, AdviserRole, CARD, Tag } from "./AdviserUi";

/** Services shown on a card; the practice page lists all of them. */
const CARD_SERVICES = 3;

/** Summary card in the directory grid; the whole card links to the practice page. */
export function AdviserCard({ locale, adviser }: { locale: Locale; adviser: PublicAdviser }) {
  const t = getAdviserCopy(locale).card;
  const services = adviser.services.slice(0, CARD_SERVICES);
  const hidden = adviser.services.length - services.length;

  return <li className="list-none">
    <Link
      href={adviserHref(locale, adviser)}
      className={`${CARD} group flex h-full flex-col p-6 text-inherit no-underline transition duration-200 hover:border-[var(--blue-soft)] hover:shadow-[0_14px_34px_rgba(22,52,80,.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)] motion-safe:hover:-translate-y-0.5`}
    >
      <div className="flex items-start gap-4">
        <AdviserLogo adviser={adviser}/>
        <div className="min-w-0 flex-1">
          <AdviserRole locale={locale} role={adviser.role}/>
          <h2 className="m-0 mt-1 line-clamp-2 break-words text-lg leading-snug text-[var(--navy)] group-hover:text-[var(--blue)]">{adviser.practice_name}</h2>
          {adviser.contact_name ? <p className="m-0 mt-0.5 truncate text-sm">{adviser.contact_name}</p> : null}
        </div>
      </div>

      <AdviserFacts locale={locale} adviser={adviser} stacked className="mt-4"/>

      {adviser.description ? <p className="mb-0 mt-4 line-clamp-3 text-sm leading-relaxed">{adviser.description}</p> : null}

      {services.length ? <div className="mt-4">
        <ul aria-label={t.services} className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {services.map((s) => <Tag key={s}>{s}</Tag>)}
        </ul>
        {hidden > 0 ? <p className="m-0 mt-2 text-xs text-[var(--muted)]">{t.moreServices(hidden)}</p> : null}
      </div> : null}

      <div aria-hidden className="min-h-5 flex-1"/>
      <span className="flex items-center justify-between border-0 border-t border-solid border-[var(--line)] pt-4 text-sm font-semibold text-[var(--blue)]">
        {t.cta}
        <LuArrowRight aria-hidden size={16} className="transition-transform duration-200 motion-safe:group-hover:translate-x-1"/>
      </span>
    </Link>
  </li>;
}
