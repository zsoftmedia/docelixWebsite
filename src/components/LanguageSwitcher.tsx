"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useTransition, type MouseEvent } from "react";
import type { Locale } from "@/lib/site";

const otherLocale = (locale: Locale): Locale => (locale === "de" ? "en" : "de");
const localisedPath = (pathname: string, locale: Locale) => pathname.replace(/^\/(de|en)(?=\/|$)/, `/${locale}`);
// The accessible name starts with the visible text ("EN"), so voice control and screen readers agree with the screen.
const label = (locale: Locale) => (locale === "de" ? "EN – Switch to English" : "DE – Zu Deutsch wechseln");

/** Path-only link: rendered on the server and while the query string is not yet known. */
function PlainSwitch({ locale }: { locale: Locale }) {
  const other = otherLocale(locale);
  return <Link className="language" href={localisedPath(usePathname(), other)} hrefLang={other} prefetch={false} aria-label={label(locale)}>{other.toUpperCase()}</Link>;
}

/**
 * Keeps the query string (directory filters, page) when switching language, and marks the page as loading until the
 * other language has rendered; server-rendered pages such as the adviser directory can take a moment to fetch.
 * Not prefetched: few visitors switch language, and prefetching would load the other language on every page view.
 */
function QuerySwitch({ locale }: { locale: Locale }) {
  const other = otherLocale(locale);
  const router = useRouter();
  const query = useSearchParams().toString();
  const href = `${localisedPath(usePathname(), other)}${query ? `?${query}` : ""}`;
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    if (!pending) return;
    document.documentElement.dataset.navigating = "true";
    return () => { delete document.documentElement.dataset.navigating; };
  }, [pending]);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // New tab, new window and download clicks keep the browser's own behaviour.
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    startTransition(() => router.push(href));
  };

  return <Link className="language" href={href} hrefLang={other} prefetch={false} onClick={onClick} aria-label={label(locale)} aria-busy={pending || undefined} data-pending={pending || undefined}>
    {other.toUpperCase()}
  </Link>;
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  // useSearchParams needs a Suspense boundary so statically rendered pages keep rendering on the server.
  return <Suspense fallback={<PlainSwitch locale={locale}/>}><QuerySwitch locale={locale}/></Suspense>;
}
