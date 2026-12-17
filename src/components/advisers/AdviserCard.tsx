import Link from "next/link";
import { LuArrowRight, LuBadgeCheck, LuMapPin } from "react-icons/lu";
import { adviserHref, bodyLabel, placeOf, roleLabel } from "@/lib/advisers";
import type { PublicAdviser } from "@/lib/marketingApi";
import type { Locale } from "@/lib/site";

export const CARD = "rounded-[var(--radius)] border border-solid border-[var(--line)] bg-white shadow-[0_8px_24px_rgba(22,52,80,.06)]";

export function AdviserLogo({ adviser, size = "md" }: { adviser: Pick<PublicAdviser, "logo_url" | "practice_name">; size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-20 w-20 text-2xl" : "h-14 w-14 text-lg";
  return adviser.logo_url
    // Logos are on each practice's own host; next/image would need every host allow-listed.
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={adviser.logo_url} alt="" referrerPolicy="no-referrer" loading="lazy" className={`${box} shrink-0 rounded-xl border border-solid border-[var(--line)] bg-white object-contain p-1`}/>
    : <span aria-hidden className={`${box} flex shrink-0 items-center justify-center rounded-xl bg-[var(--blue-soft)] font-extrabold text-[var(--blue)]`}>{adviser.practice_name.slice(0, 1).toUpperCase()}</span>;
}

export function AdviserBadges({ locale, adviser }: { locale: Locale; adviser: Pick<PublicAdviser, "role" | "professional_body"> }) {
  const body = bodyLabel(locale, adviser.professional_body);
  return <div className="flex flex-wrap gap-1.5">
    <span className="rounded-full bg-[var(--blue-soft)] px-2.5 py-1 text-xs font-bold text-[var(--blue)]">{roleLabel(locale, adviser.role)}</span>
    {body ? <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f5f1] px-2.5 py-1 text-xs font-bold text-[var(--green)]"><LuBadgeCheck aria-hidden size={14}/>{body}</span> : null}
  </div>;
}

/** Summary card in the directory grid; the whole card links to the practice page. */
export function AdviserCard({ locale, adviser }: { locale: Locale; adviser: PublicAdviser }) {
  const de = locale === "de";
  return <li className="list-none">
    <Link href={adviserHref(locale, adviser)} className={`${CARD} group flex h-full flex-col p-6 text-inherit no-underline transition-shadow hover:shadow-[0_14px_34px_rgba(22,52,80,.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--blue)]`}>
      <div className="flex items-start gap-4">
        <AdviserLogo adviser={adviser}/>
        <div className="min-w-0">
          <h2 className="m-0 text-lg leading-snug text-[var(--navy)] group-hover:text-[var(--blue)]">{adviser.practice_name}</h2>
          {adviser.contact_name ? <p className="m-0 text-sm">{adviser.contact_name}</p> : null}
          <p className="m-0 mt-1 flex items-center gap-1 text-sm"><LuMapPin aria-hidden size={15}/>{placeOf(adviser)}</p>
        </div>
      </div>
      <div className="mt-4"><AdviserBadges locale={locale} adviser={adviser}/></div>
      {adviser.description ? <p className="mb-0 mt-4 line-clamp-3 text-sm">{adviser.description}</p> : null}
      {adviser.services.length ? <ul aria-label={de ? "Leistungen" : "Services"} className="m-0 mt-4 flex list-none flex-wrap gap-1.5 p-0">
        {adviser.services.slice(0, 4).map((s) => <li key={s} className="rounded-md border border-solid border-[var(--line)] px-2 py-0.5 text-xs text-[var(--ink)]">{s}</li>)}
        {adviser.services.length > 4 ? <li className="px-1 py-0.5 text-xs text-[var(--muted)]">+{adviser.services.length - 4}</li> : null}
      </ul> : null}
      <div aria-hidden className="min-h-5 flex-1"/>
      <span className="inline-flex items-center gap-1.5 border-0 border-t border-solid border-[var(--line)] pt-4 text-sm font-semibold text-[var(--blue)]">
        {de ? "Profil und Kontakt" : "Profile and contact"}<LuArrowRight aria-hidden size={16}/>
      </span>
    </Link>
  </li>;
}
