"use client";

import { twButton, twButtonVariantSecondary, twEyebrow, twSectionShell } from "@/styles/shared";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale } from "@/lib/site";

const copy = {
  de: { eyebrow: "Fehler 404", title: "Diese Seite gibt es nicht.", text: "Vielleicht wurde sie verschoben, oder der Link ist nicht mehr aktuell.", home: "Zur Startseite", blog: "Zum Blog" },
  en: { eyebrow: "Error 404", title: "This page does not exist.", text: "It may have moved, or the link is out of date.", home: "Go to the home page", blog: "Go to the blog" },
};

/**
 * Not-found page inside the language layout. Without it Next renders its default page outside <html>, which breaks
 * client-side navigation to a missing page (for example switching language on an article that has no translation).
 */
export default function LocaleNotFound() {
  const segment = usePathname().split("/")[1] ?? "";
  const locale = isLocale(segment) ? segment : "de";
  const t = copy[locale];
  return <main className={`${twSectionShell} pb-[var(--space-page-end)] pt-[var(--space-page-top)] text-center`}>
    <span className={twEyebrow}>{t.eyebrow}</span>
    <h1 className="mx-auto mb-3 mt-3 max-w-2xl text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-brand-navy">{t.title}</h1>
    <p className="mx-auto mb-8 mt-0 max-w-xl text-lg">{t.text}</p>
    <div className="flex flex-wrap justify-center gap-3">
      <Link className={twButton} href={`/${locale}`}>{t.home}</Link>
      <Link className={`${twButton} ${twButtonVariantSecondary}`} href={`/${locale}/blog`}>{t.blog}</Link>
    </div>
  </main>;
}
