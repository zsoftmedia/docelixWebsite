"use client";

import { twButton, twButtonVariantSmall } from "@/styles/shared";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { LuSearch } from "react-icons/lu";
import { getAdviserCopy } from "@/lib/adviserCopy";
import { ADVISER_ROLES, roleLabel } from "@/lib/advisers";
import type { AdviserRole } from "@/lib/marketingApi";
import type { Locale } from "@/lib/site";

const FIELD = "h-11 rounded-[9px] border border-solid border-brand-line bg-white px-3 text-[0.95rem] text-brand-ink outline outline-2 outline-offset-2 outline-transparent focus-visible:outline-brand-blue focus:border-brand-blue focus:shadow-[0_0_0_3px_theme(colors.brand.blue-soft)]";
const LABEL = "flex flex-col gap-1.5 text-sm font-semibold text-brand-navy";

type Filters = { role?: AdviserRole; city?: string; q?: string };

/**
 * Filter bar for the directory. The filters live in the URL and the server asks the API for that page, so results are
 * shareable and indexable. A plain GET form underneath keeps it working without JavaScript.
 */
export function AdviserFilters({ locale, cities, initial }: { locale: Locale; cities: string[]; initial: Filters }) {
  const t = getAdviserCopy(locale).filters;
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [q, setQ] = useState(initial.q ?? "");
  const [role, setRole] = useState<string>(initial.role ?? "");
  const [city, setCity] = useState(initial.city ?? "");
  const firstRender = useRef(true);
  const [searchFocused, setSearchFocused] = useState(false);

  // Follow the URL when it changes from outside (clear filters, back/forward), but never under someone's typing.
  // Adjusted during render rather than in an effect, so the form never shows the old filters for a frame.
  const urlFilters = `${initial.role ?? ""}|${initial.city ?? ""}|${initial.q ?? ""}`;
  const [syncedFilters, setSyncedFilters] = useState(urlFilters);
  if (urlFilters !== syncedFilters) {
    setSyncedFilters(urlFilters);
    setRole(initial.role ?? "");
    setCity(initial.city ?? "");
    if (!searchFocused) setQ(initial.q ?? "");
  }

  // A filter change always starts again at page 1.
  const apply = (next: { q: string; role: string; city: string }) => {
    const params = new URLSearchParams();
    if (next.role) params.set("role", next.role);
    if (next.city) params.set("city", next.city);
    if (next.q.trim()) params.set("q", next.q.trim());
    startTransition(() => router.replace(`${pathname}${params.size ? `?${params}` : ""}`, { scroll: false }));
  };

  // Typing searches after a short pause instead of on every key.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (q.trim() === (initial.q ?? "")) return;
    const timer = setTimeout(() => apply({ q, role, city }), 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  return <form
    action={pathname}
    method="get"
    role="search"
    aria-busy={pending}
    className="flex flex-col gap-3 md:flex-row md:items-end"
    onSubmit={(e) => { e.preventDefault(); apply({ q, role, city }); }}
  >
    <label className={`${LABEL} flex-1`}>
      {t.search}
      <span className="relative block">
        <LuSearch aria-hidden className="pointer-events-none absolute bottom-0 left-3 top-0 my-auto text-brand-muted" size={18}/>
        <input onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)} type="search" name="q" maxLength={100} className={`${FIELD} box-border w-full pl-10`} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchPlaceholder}/>
      </span>
    </label>
    <label className={`${LABEL} md:w-52`}>
      {t.role}
      <select name="role" className={FIELD} value={role} onChange={(e) => { setRole(e.target.value); apply({ q, role: e.target.value, city }); }}>
        <option value="">{t.allRoles}</option>
        {ADVISER_ROLES.map((r) => <option key={r} value={r}>{roleLabel(locale, r)}</option>)}
      </select>
    </label>
    <label className={`${LABEL} md:w-52`}>
      {t.city}
      <select name="city" className={FIELD} value={city} onChange={(e) => { setCity(e.target.value); apply({ q, role, city: e.target.value }); }}>
        <option value="">{t.allCities}</option>
        {cities.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </label>
    <noscript><button type="submit" className={`${twButton} ${twButtonVariantSmall}`}>{t.search}</button></noscript>
  </form>;
}
