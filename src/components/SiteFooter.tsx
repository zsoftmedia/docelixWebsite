import { formatDate } from "@/lib/dates";
import {
  twFooterBadge,
  twFooterBottom,
  twFooterBrand,
  twFooterGrid,
  twSiteFooter,
} from "@/styles/SiteFooter";
import Link from "next/link";
import { copy, getFeatures } from "@/lib/content";
import type { Locale } from "@/lib/site";
import { CookieSettingsButton } from "./CookieConsent";
import { Logo } from "./Logo";

export function SiteFooter({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return <footer className={twSiteFooter}>
    <div className={twFooterGrid}>
      <div className={twFooterBrand}><Logo locale={locale}/><p>{c.footer.text}</p><span className={twFooterBadge}><i/> {c.footer.badge}</span></div>
      <div><h3>{c.footer.product}</h3>{getFeatures(locale).slice(0,4).map((item) => <Link key={item.slug} href={`/${locale}/features/${item.slug}`}>{item.title}</Link>)}<Link href={`/${locale}/integrations`}>{c.nav.integrations}</Link></div>
      <div><h3>{c.footer.company}</h3><Link href={`/${locale}/guide`}>{c.nav.guide}</Link><Link href={`/${locale}/blog`}>{c.nav.blog}</Link><Link href={`/${locale}/pricing`}>{c.nav.pricing}</Link><Link href={`/${locale}/demo`}>{c.nav.demo}</Link><Link href={`/${locale}/contact`}>{c.footer.contact}</Link></div>
      <div><h3>{c.footer.legal}</h3><Link href={`/${locale}/legal/privacy`}>{c.footer.privacy}</Link><Link href={`/${locale}/legal/imprint`}>{c.footer.imprint}</Link><Link href={`/${locale}/legal/cookies`}>{c.footer.cookies}</Link><CookieSettingsButton locale={locale}/></div>
    </div>
    <div className={twFooterBottom}><span>© {formatDate(new Date(), locale, "year")} Docelix. {c.footer.rights}</span><span>Deutsch · English</span></div>
  </footer>;
}
