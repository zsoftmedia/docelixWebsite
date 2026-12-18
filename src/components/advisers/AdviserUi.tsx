import type { ReactNode } from "react";
import { LuBadgeCheck, LuMapPin } from "react-icons/lu";
import { bodyLabel, placeOf, roleLabel } from "@/lib/advisers";
import type { PublicAdviser } from "@/lib/marketingApi";
import type { Locale } from "@/lib/site";

/** Shared surface of directory cards, the practice page and its contact box. */
export const CARD = "rounded-[var(--radius)] border border-solid border-[var(--line)] bg-white shadow-[0_8px_24px_rgba(22,52,80,.06)]";

export function AdviserLogo({ adviser, size = "md" }: { adviser: Pick<PublicAdviser, "logo_url" | "practice_name">; size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-20 w-20 text-2xl" : "h-14 w-14 text-lg";
  return adviser.logo_url
    // Logos are on each practice's own host; next/image would need every host allow-listed.
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={adviser.logo_url} alt="" referrerPolicy="no-referrer" loading="lazy" className={`${box} shrink-0 rounded-xl border border-solid border-[var(--line)] bg-white object-contain p-1`}/>
    : <span aria-hidden className={`${box} flex shrink-0 items-center justify-center rounded-xl bg-[var(--blue-soft)] font-extrabold text-[var(--blue)]`}>{adviser.practice_name.slice(0, 1).toUpperCase()}</span>;
}

/** Profession shown as a quiet label above the practice name rather than as another tag. */
export function AdviserRole({ locale, role }: { locale: Locale; role: PublicAdviser["role"] }) {
  return <p className="m-0 text-xs font-bold uppercase tracking-[0.06em] text-[var(--blue)]">{roleLabel(locale, role)}</p>;
}

/** Location and, when given, membership of a professional body. Stacked keeps every card in a grid aligned. */
export function AdviserFacts({ locale, adviser, stacked = false, className = "" }: { locale: Locale; adviser: Pick<PublicAdviser, "postal_code" | "city" | "country" | "professional_body">; stacked?: boolean; className?: string }) {
  const body = bodyLabel(locale, adviser.professional_body);
  const layout = stacked ? "flex-col items-start gap-1.5" : "flex-wrap items-center gap-x-4 gap-y-1.5";
  return <div className={`flex text-sm ${layout} ${className}`}>
    <span className="inline-flex items-center gap-1.5"><LuMapPin aria-hidden size={15} className="shrink-0 text-[var(--muted)]"/>{placeOf(locale, adviser)}</span>
    {body ? <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--green)]"><LuBadgeCheck aria-hidden size={15} className="shrink-0"/>{body}</span> : null}
  </div>;
}

/** Neutral chip for services. */
export function Tag({ children, size = "sm" }: { children: ReactNode; size?: "sm" | "md" }) {
  const scale = size === "md" ? "rounded-lg px-3 py-1 text-sm" : "rounded-md px-2 py-0.5 text-xs";
  return <li className={`border border-solid border-[var(--line)] bg-[var(--warm)] text-[var(--ink)] ${scale}`}>{children}</li>;
}

/** Status box for empty, unavailable and no-result states. */
export function DirectoryNotice({ title, text, as: Heading = "h2" }: { title: string; text: string; as?: "h1" | "h2" }) {
  return <div role="status" className="rounded-[var(--radius)] border border-solid border-[var(--line)] bg-[var(--warm)] p-8 text-center">
    <Heading className="m-0 text-xl text-[var(--navy)]">{title}</Heading>
    <p className="mx-auto mb-0 mt-2 max-w-xl">{text}</p>
  </div>;
}
