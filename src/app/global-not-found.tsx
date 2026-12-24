import "./globals.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getNonce } from "@/lib/nonce";
import { documentClasses } from "@/styles/document";
import { twButton, twButtonVariantSecondary, twEyebrow, twSectionShell } from "@/styles/shared";

export const metadata: Metadata = {
  title: "Seite nicht gefunden · Docelix",
  robots: { index: false },
};

/**
 * 404 for URLs that match no route (old WordPress links, typos). The site has two root layouts, so without this file
 * Next serves its prebuilt default page: no nonce on its scripts, so the CSP blocks them. Reading the nonce renders
 * this page per request, and its links are ordinary <a> elements, so it stays usable even without JavaScript.
 */
export default async function GlobalNotFound() {
  await getNonce();
  return <html className={documentClasses} lang="de" suppressHydrationWarning>
    <body className="m-0 bg-white text-brand-ink antialiased" suppressHydrationWarning>
      <main className={`${twSectionShell} pb-[var(--space-page-end)] pt-[var(--space-page-top)] text-center`}>
        <Link href="/de" aria-label="Docelix" className="mx-auto mb-10 inline-block w-[150px]">
          <Image src="/images/brand/docelix-logo.png" alt="Docelix" width={1879} height={462} sizes="150px" priority className="block h-auto w-full" />
        </Link>
        <span className={twEyebrow}>Fehler 404</span>
        <h1 className="mx-auto mb-3 mt-3 max-w-2xl text-[clamp(1.8rem,3.5vw,2.8rem)] leading-tight text-brand-navy">Diese Seite gibt es nicht.</h1>
        <p className="mx-auto mb-2 mt-0 max-w-xl text-lg">Vielleicht wurde sie verschoben, oder der Link ist nicht mehr aktuell.</p>
        <p className="mx-auto mb-8 mt-0 max-w-xl text-base" lang="en">This page does not exist. It may have moved, or the link is out of date.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link className={twButton} href="/de">Zur Startseite</Link>
          <Link className={`${twButton} ${twButtonVariantSecondary}`} href="/de/blog">Zum Blog</Link>
          <Link className={`${twButton} ${twButtonVariantSecondary}`} href="/en">English</Link>
        </div>
      </main>
    </body>
  </html>;
}
