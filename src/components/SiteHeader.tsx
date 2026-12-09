"use client";

import Link from "next/link";
import { useState } from "react";
import { copy, getFeatures } from "@/lib/content";
import type { Locale } from "@/lib/site";
import { Icon } from "./Icon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

export function SiteHeader({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const c = copy[locale];
  const features = getFeatures(locale);
  const groupNames = locale === "de" ? {
    invoicing: "Verkauf & Zahlungen", "cash-register": "Registrierkasse", "e-invoicing": "E-Rechnungen", "banking-accounting": "Banking & Buchhaltung", "incoming-documents": "Einkauf & Eingangsbelege", "tax-reporting": "Steuern & Berichte", "automation-control": "Freigaben & Kontrolle", mobile: "Mobile"
  } : {
    invoicing: "Sales & payments", "cash-register": "Cash register", "e-invoicing": "E-invoicing", "banking-accounting": "Banking & accounting", "incoming-documents": "Purchases & incoming documents", "tax-reporting": "Tax & reporting", "automation-control": "Approvals & control", mobile: "Mobile"
  };
  const menuColumns = [
    ["invoicing", "cash-register", "incoming-documents"],
    ["e-invoicing", "banking-accounting", "mobile"],
    ["tax-reporting", "automation-control"]
  ];
  return <header className="site-header">
    <div className="header-inner">
      <Logo locale={locale} />
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-dropdown">
          <Link href={`/${locale}/features`}>{c.nav.features}<Icon className="nav-chevron" name="chevron" size={16}/></Link>
          <div className="mega-menu">
            <div className="mega-intro"><span className="eyebrow">{c.features.eyebrow}</span><strong>{c.features.title}</strong><Link href={`/${locale}/features`}>{c.features.link} <Icon name="arrow" size={16}/></Link></div>
            <div className="mega-links">{menuColumns.map((groups, columnIndex) => <div className="mega-column" key={columnIndex}>{groups.map((group) => <div className="mega-group" key={group}><span>{groupNames[group as keyof typeof groupNames]}</span>{features.filter((feature) => feature.group === group).map((feature) => <Link href={`/${locale}/features/${feature.slug}`} key={feature.slug}><span className="icon-box"><Icon name={feature.icon as any}/></span><strong>{feature.title}</strong></Link>)}</div>)}</div>)}</div>
          </div>
        </div>
        <Link href={`/${locale}/solutions`}>{c.nav.solutions}</Link>
        <Link href={`/${locale}/pricing`}>{c.nav.pricing}</Link>
        <Link href={`/${locale}/blog`}>{c.nav.blog}</Link>
      </nav>
      <div className="header-actions">
        <LanguageSwitcher locale={locale}/>
        <a className="text-link desktop-only" href="https://main.docelix.at">{c.nav.signIn}</a>
        <Link className="button button--small desktop-only" href={`/${locale}/demo`}>{c.nav.demo}</Link>
        <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"}><Icon name={open ? "close" : "menu"}/></button>
      </div>
    </div>
    {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
      <Link href={`/${locale}/features`} onClick={() => setOpen(false)}>{c.nav.features}</Link>
      {features.map((feature) => <Link href={`/${locale}/features/${feature.slug}`} key={feature.slug} onClick={() => setOpen(false)}>{feature.title}</Link>)}
      <Link href={`/${locale}/solutions`} onClick={() => setOpen(false)}>{c.nav.solutions}</Link>
      <Link href={`/${locale}/pricing`} onClick={() => setOpen(false)}>{c.nav.pricing}</Link>
      <Link href={`/${locale}/blog`} onClick={() => setOpen(false)}>{c.nav.blog}</Link>
      <div className="mobile-nav-actions"><a href="https://main.docelix.at">{c.nav.signIn}</a><Link className="button" href={`/${locale}/demo`}>{c.nav.demo}</Link></div>
    </nav>}
  </header>;
}
