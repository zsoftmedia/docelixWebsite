"use client";

import { twButton, twButtonVariantSmall, twEyebrow } from "@/styles/shared";
import {
  twDesktopNav,
  twDesktopOnly,
  twHeaderActions,
  twHeaderInner,
  twMegaAside,
  twMegaColumns,
  twMegaFooter,
  twMegaGroup,
  twMegaItem,
  twMegaMenu,
  twMobileMenuButton,
  twMobileNav,
  twMobileNavActions,
  twNavChevron,
  twNavDropdown,
  twSiteHeader,
  twSiteHeaderVariantPill,
  twTextLink,
} from "@/styles/SiteHeader";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { copy, getFeatures } from "@/lib/content";
import { appLoginUrl, type Locale } from "@/lib/site";
import { Icon } from "./Icon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

export function SiteHeader({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [menuDismissed, setMenuDismissed] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const de = locale === "de";
  const current = pathname === `/${locale}` ? "features" : pathname.split("/")[2];
  const navClass = (page: string) => current === page ? "nav-item is-active" : "nav-item";
  const whoFor = de ? "Für wen" : "Who it’s for";
  const howItWorks = de ? "So funktioniert’s" : "How it works";
  const bookDemo = de ? "Demo buchen" : "Book a demo";
  const c = copy[locale];
  const features = getFeatures(locale);
  // Three task-based groups; each link carries a one-line summary so visitors can choose before clicking.
  const menuGroups: Array<[string, string[]]> = de
    ? [["Verkaufen", ["documents", "e-invoicing", "payment-management", "cash-register"]], ["Einkauf & Buchhaltung", ["purchase-invoices", "banking-accounting", "assets"]], ["Steuern & Zusammenarbeit", ["tax", "finance", "teams-integrations", "mobile"]]]
    : [["Sell", ["documents", "e-invoicing", "payment-management", "cash-register"]], ["Purchasing & accounting", ["purchase-invoices", "banking-accounting", "assets"]], ["Tax & collaboration", ["tax", "finance", "teams-integrations", "mobile"]]];
  const summaries: Record<string, [string, string]> = {
    documents: ["Erstellen und als PDF senden", "Create and send as PDF"],
    "e-invoicing": ["ZUGFeRD, UBL und PEPPOL", "ZUGFeRD, UBL, and PEPPOL"],
    "payment-management": ["Fälligkeiten und Erinnerungen", "Due dates and reminders"],
    "cash-register": ["RKSV-signierte Belege", "RKSV-signed receipts"],
    "purchase-invoices": ["Per E-Mail oder Upload", "By email or upload"],
    "banking-accounting": ["Abgleichen und buchen", "Reconcile and post"],
    assets: ["Anlagen und Abschreibung", "Assets and depreciation"],
    tax: ["UVA und Jahressteuern", "VAT returns and annual taxes"],
    finance: ["Cashflow, GuV, offene Posten", "Cash flow, P&L, open items"],
    "teams-integrations": ["Rollen, Freigaben und E-Mail", "Roles, approvals, and email"],
    mobile: ["Docelix für unterwegs", "Docelix on the go"],
  };
  const featureBySlug = new Map(features.map((feature) => [feature.slug, feature]));
  return <header className={`${twSiteHeader} ${twSiteHeaderVariantPill}`} onKeyDown={(event) => {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    menuButtonRef.current?.focus();
  }}>
    <div className={twHeaderInner}>
      <Logo locale={locale} />
      <nav className={twDesktopNav} aria-label={de ? "Hauptnavigation" : "Main navigation"}>
        <div className={twNavDropdown} data-dismissed={menuDismissed} onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setMenuDismissed(true);
        }} onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          // Focus the top link first: focusing it reopens the menu, dismissing afterwards wins.
          event.currentTarget.querySelector("a")?.focus();
          setMenuDismissed(true);
        }}>
          <Link onMouseEnter={() => setMenuDismissed(false)} onFocus={() => setMenuDismissed(false)} className={navClass("features")} aria-current={current === "features" && pathname !== `/${locale}` ? "page" : undefined} href={`/${locale}/features`}>{c.nav.features}<Icon className={twNavChevron} name="chevron" size={16}/></Link>
          <div className={twMegaMenu}>
            <div className={twMegaColumns}>
              {menuGroups.map(([label, slugs]) => <div className={twMegaGroup} key={label}>
                <span>{label}</span>
                {slugs.map((slug) => featureBySlug.get(slug)).filter((feature) => feature !== undefined).map((feature) => <Link className={twMegaItem} href={`/${locale}/features/${feature.slug}`} key={feature.slug}>
                  <span className="icon-box group-hover/item:!bg-[#084068] group-hover/item:!border-[#084068] group-hover/item:!text-white"><Icon name={feature.icon as any} size={19}/></span>
                  <span><strong>{feature.title}</strong><small>{summaries[feature.slug]?.[de ? 0 : 1]}</small></span>
                  <Icon className="item-arrow group-hover/item:!opacity-100 group-hover/item:![transform:translateX(0)] group-focus-visible/item:!opacity-100" name="arrow" size={16}/>
                </Link>)}
              </div>)}
            </div>
            <div className={twMegaAside}>
              <span className={twEyebrow}>{de ? "Persönliche Demo" : "Personal demo"}</span>
              <strong>{de ? "Docelix mit Ihren eigenen Abläufen sehen." : "See Docelix with your own workflows."}</strong>
              <p>{de ? "Wir zeigen Ihnen die Bereiche, die für Ihr Unternehmen wirklich relevant sind." : "We show you the areas that matter to your business."}</p>
              <ul>
                <li><Icon name="check" size={15}/>{de ? "Für Österreich entwickelt" : "Built for Austria"}</li>
                <li><Icon name="check" size={15}/>{de ? "Persönliche Einführung" : "Personal onboarding"}</li>
              </ul>
              <Link className={`${twButton} ${twButtonVariantSmall} mt-auto justify-center w-full min-h-[46px] !bg-[#c84712] hover:!bg-[#a93b0e] !shadow-none`} href={`/${locale}/demo`}>{bookDemo}<Icon name="arrow" size={16}/></Link>
            </div>
            <div className={twMegaFooter}>
              <span>{de ? "Alle Werkzeuge in einem Workspace, vom Angebot bis zur UVA." : "Every tool in one workspace, from the first quote to the VAT return."}</span>
              <nav aria-label={de ? "Weitere Links" : "More links"}>
                <Link href={`/${locale}/features`}>{de ? "Alle Funktionen" : "All features"}<Icon name="arrow" size={14}/></Link>
                <Link href={`/${locale}/pricing`}>{de ? "Preise vergleichen" : "Compare pricing"}<Icon name="arrow" size={14}/></Link>
              </nav>
            </div>
          </div>
        </div>
        <Link className={navClass("solutions")} aria-current={current === "solutions" ? "page" : undefined} href={`/${locale}/solutions`}>{whoFor}</Link>
        <Link className="nav-item" href={`/${locale}#how-it-works`}>{howItWorks}</Link>
        <Link className={navClass("pricing")} aria-current={current === "pricing" ? "page" : undefined} href={`/${locale}/pricing`}>{c.nav.pricing}</Link>
        <Link className={navClass("tax-advisors")} aria-current={current === "tax-advisors" ? "page" : undefined} href={`/${locale}/tax-advisors`}>{c.nav.taxAdvisors}</Link>
      </nav>
      <div className={twHeaderActions}>
        <LanguageSwitcher locale={locale}/>
        <a className={`${twTextLink} ${twDesktopOnly}`} href={appLoginUrl}>{c.nav.signIn}</a>
        <Link className={`${twButton} ${twButtonVariantSmall} header-demo ${twDesktopOnly}`} href={`/${locale}/demo`}>{bookDemo}<Icon name="arrow" size={18}/></Link>
        <button ref={menuButtonRef} type="button" className={twMobileMenuButton} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? (de ? "Menü schließen" : "Close menu") : (de ? "Menü öffnen" : "Open menu")}><Icon name={open ? "close" : "menu"}/></button>
      </div>
    </div>
    {open && <nav id="mobile-nav" className={twMobileNav} aria-label={de ? "Mobile Navigation" : "Mobile navigation"}>
      <Link href={`/${locale}/features`} onClick={() => setOpen(false)}>{c.nav.features}</Link>
      {features.map((feature) => <Link href={`/${locale}/features/${feature.slug}`} key={feature.slug} onClick={() => setOpen(false)}>{feature.title}</Link>)}
      <Link href={`/${locale}/solutions`} onClick={() => setOpen(false)}>{whoFor}</Link>
      <Link href={`/${locale}#how-it-works`} onClick={() => setOpen(false)}>{howItWorks}</Link>
      <Link href={`/${locale}/pricing`} onClick={() => setOpen(false)}>{c.nav.pricing}</Link>
      <Link href={`/${locale}/tax-advisors`} onClick={() => setOpen(false)}>{c.nav.taxAdvisors}</Link>
      <div className={twMobileNavActions}><a href={appLoginUrl}>{c.nav.signIn}</a><Link className={`${twButton} header-demo`} href={`/${locale}/demo`}>{bookDemo}<Icon name="arrow" size={18}/></Link></div>
    </nav>}
  </header>;
}
