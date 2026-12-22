"use client";

import { twLanguageSwitch, twLanguageSwitchPartItem } from "@/styles/LanguageSwitcher";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useTransition, type MouseEvent } from "react";
import { locales, type Locale } from "@/lib/site";

/** Each language in its own spelling, as visitors look for it. */
const languageNames: Record<Locale, string> = { de: "Deutsch", en: "English" };
const groupLabel: Record<Locale, string> = { de: "Sprache", en: "Language" };

const localisedPath = (pathname: string, locale: Locale) => pathname.replace(/^\/(de|en)(?=\/|$)/, `/${locale}`);

type SwitchProps = { locale: Locale; query?: string; pending?: boolean; onSelect?: (event: MouseEvent<HTMLAnchorElement>, href: string) => void };

/**
 * Shows every language with the current one highlighted, so the header always matches the URL (/en → EN active).
 * Showing only the other language ("DE" on an English page) read as the current language.
 */
function LanguageOptions({ locale, query = "", pending = false, onSelect }: SwitchProps) {
  const pathname = usePathname();
  return <div className={twLanguageSwitch} role="group" aria-label={groupLabel[locale]} aria-busy={pending || undefined} data-pending={pending || undefined}>
    {locales.map((lang) => {
      const code = lang.toUpperCase();
      if (lang === locale) {
        return <span key={lang} className={`${twLanguageSwitchPartItem} is-active`} aria-current="true" lang={lang} title={languageNames[lang]}>{code}</span>;
      }
      const href = `${localisedPath(pathname, lang)}${query ? `?${query}` : ""}`;
      // The accessible name starts with the visible code, so voice control ("click EN") and screen readers agree.
      return <Link key={lang} className={twLanguageSwitchPartItem} href={href} hrefLang={lang} lang={lang} title={languageNames[lang]} aria-label={`${languageNames[lang]} (${code})`}
        // Not prefetched: few visitors switch language, and prefetching would load the other language on every page view.
        prefetch={false} onClick={onSelect ? (event) => onSelect(event, href) : undefined}>{code}</Link>;
    })}
  </div>;
}

/**
 * Keeps the query string (directory filters, page) when switching language, and marks the page as loading until the
 * other language has rendered; server-rendered pages such as the adviser directory can take a moment to fetch.
 */
function QueryAwareOptions({ locale }: { locale: Locale }) {
  const router = useRouter();
  const query = useSearchParams().toString();
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!pending) return;
    document.documentElement.dataset.navigating = "true";
    return () => { delete document.documentElement.dataset.navigating; };
  }, [pending]);

  const onSelect = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    // New tab, new window and download clicks keep the browser's own behaviour.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    startTransition(() => router.push(href));
  };

  return <LanguageOptions locale={locale} query={query} pending={pending} onSelect={onSelect}/>;
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  // useSearchParams needs a Suspense boundary so statically rendered pages keep rendering on the server;
  // the fallback is the same control with path-only links.
  return <Suspense fallback={<LanguageOptions locale={locale}/>}><QueryAwareOptions locale={locale}/></Suspense>;
}
