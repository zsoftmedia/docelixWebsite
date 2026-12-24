import {
  twEyebrow,
  twIntegrationStatusNote,
  twSectionBlock,
  twSectionShell,
  twSolutionValue,
  twTextArrow,
} from "@/styles/shared";
import { twSolutionDetailImage, twSolutionDetailVisual, twValueCards } from "@/styles/solutions";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCTA } from "@/components/FinalCTA";
import { Icon } from "@/components/Icon";
import { FaqSection, PageHero } from "@/components/PageTemplates";
import { GuideList, LandingSections, publishedGuides } from "@/components/LandingSections";
import { getLanding, guidesForPath } from "@/lib/landingContent";
import { solutionData } from "@/lib/content";
import { solutionVisuals } from "@/lib/solutionVisuals";
import { ProductVisual } from "@/components/ProductVisual";
import { isLocale, locales, type Locale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, faqPage, graph } from "@/lib/structuredData";

const solutionSlugs = ["business-owners", "finance-teams", "quotations", "freelancers", "saas-online-sales", "austrian-invoicing", "tax-adviser-collaboration", "accountants", "consultants"] as const;

type Detail = { heading: string; cards: Array<{ title: string; text: string }>; note?: { title: string; text: string; href: string; link: string } };

const solutionDetails: Record<Locale, Record<string, Detail>> = {
  de: {
    quotations: { heading: "Ein Angebot, das von der ersten Position bis zur unterschriebenen Annahme nachvollziehbar bleibt.", cards: [
      { title: "Angebot erstellen", text: "Kund:in auswählen, Leistungen und Preise als Positionen ergänzen, Umsatzsteuer aktivieren und den Gültigkeitszeitraum festlegen." },
      { title: "Layout als Vorlage speichern", text: "Einleitung, Schlusstext und Dokumentenlayout an Ihren Stil anpassen und als Vorlage für künftige Angebote sichern." },
      { title: "Mit PDF an Kund:innen senden", text: "Das Angebot prüfen, als PDF erzeugen und über die eingerichtete Firmen-E-Mail mit persönlicher Nachricht senden." },
      { title: "Annahme digital bestätigen lassen", text: "Kund:innen öffnen einen sicheren Angebotslink, prüfen das Dokument und bestätigen es mit einer digitalen Unterschrift." },
      { title: "Status & Auftrag im Blick", text: "Entwurf, versendet, angenommen, abgelehnt, abgelaufen oder umgewandelt klar sehen. Annahmezeitpunkt und Unterschrift bleiben beim Angebot dokumentiert." },
    ], note: { title: "Vom Angebot zum nächsten Schritt", text: "Nach der digitalen Annahme wird der bestätigte Status mit Zeitpunkt und Kundensignatur dokumentiert. Prüfen Sie Angebot, Preise und Bedingungen vor dem Versand; der konkrete Versand hängt von Ihrer E-Mail-Verbindung und Berechtigung ab.", href: "/features/documents", link: "Angebote & Rechnungen ansehen" } },
    freelancers: { heading: "Der einfache Ablauf für Ihre bezahlte Arbeit.", cards: [
      { title: "Angebot erstellen", text: "Leistungen, Preise und Kundendaten wiederverwenden und Angebote professionell versenden." },
      { title: "Rechnung versenden", text: "Rechnungen als PDF erstellen und über die verbundene Firmen-E-Mail zustellen." },
      { title: "Fälligkeiten sehen", text: "Offene, bezahlte und überfällige Rechnungen nachhalten." },
      { title: "Erinnerung senden", text: "Eine Zahlungserinnerung mit Empfänger, Text und Rechnung prüfen und versenden." },
    ], note: { title: "Keine offene Rechnung übersehen", text: "Zahlungserinnerungen und der Überfällig-Status sind verfügbar. Der E-Mail-Versand setzt eine eingerichtete Absenderadresse voraus.", href: "/features/payment-management", link: "Zahlungserinnerungen ansehen" } },
    "saas-online-sales": { heading: "Verkäufe aus Stripe nachvollziehbar weiterverarbeiten.", cards: [
      { title: "Stripe verbinden", text: "Stripe für den Rechnungsimport verbinden und den Synchronisationsstatus sehen." },
      { title: "Rechnungen synchronisieren", text: "Stripe-Rechnungen manuell synchronisieren und importierte, aktualisierte oder übersprungene Datensätze prüfen." },
      { title: "Vor Übernahme prüfen", text: "Importierte Rechnungen bleiben zur Prüfung bereit, bevor sie in Rechnungsübersicht oder Hauptbuch übernommen werden." },
      { title: "Zahlungsstatus verfolgen", text: "Offene, bezahlte und überfällige Rechnungen sehen und bei Bedarf erinnern." },
    ], note: { title: "Stripe-Import mit Kontrollpunkt", text: "Importierte Stripe-Rechnungen werden erst nach Ihrer Prüfung übernommen. Der genaue Umfang hängt von der verbundenen Stripe-Konfiguration ab.", href: "/integrations", link: "Stripe-Integration ansehen" } },
    "austrian-invoicing": { heading: "Österreichische Rechnungen mit den richtigen Prüfpunkten vorbereiten.", cards: [
      { title: "Umsatzsteuer einordnen", text: "Mit österreichischen Umsatzsteuer-Sätzen und Hinweisen für die Kleinunternehmerregelung arbeiten." },
      { title: "Pflichtdaten prüfen", text: "Kundendaten, Positionen, Steuerbetrag und Rechnungsnummer vor dem Versand kontrollieren." },
      { title: "E-Rechnung erzeugen", text: "PDF, ZUGFeRD und UBL direkt aus der Rechnung erzeugen." },
      { title: "Beratung vorbereiten", text: "Geprüfte Rechnungs- und Umsatzsteuerinformationen für die Steuerberatung zusammenstellen." },
    ], note: { title: "Fachliche Prüfung bleibt Teil des Ablaufs", text: "Docelix unterstützt die strukturierte Rechnungserstellung und Vorbereitung. Steuerliche Einordnung, Einreichung und eine vollständige Compliance-Bestätigung erfolgen durch Ihr Unternehmen und Ihre Steuerberatung.", href: "/features/e-invoicing", link: "E-Rechnungen ansehen" } },
    "tax-adviser-collaboration": { heading: "Mit Ihrer Steuerberatung arbeiten, ohne Dateien hin und her zu schicken.", cards: [
      { title: "Steuerberatung einladen", text: "Steuerberater:innen oder Buchhalter:innen mit einer passenden Rolle in den Workspace einladen." },
      { title: "Zugriff steuern", text: "Berechtigungen und Arbeitsbereiche passend zur Aufgabe kontrollieren." },
      { title: "Unterlagen gemeinsam prüfen", text: "Rechnungen, Belege und vorbereitete Steuerdaten im selben Kontext bearbeiten." },
      { title: "Arbeit nachvollziehen", text: "Aktivitäten und Änderungen im Workspace zur Prüfung sichtbar halten." },
    ], note: { title: "Direkte Zusammenarbeit mit klaren Grenzen", text: "Die Zusammenarbeit erfolgt über autorisierte Zugriffe im Workspace. Rollen, Berechtigungen und der konkrete Funktionsumfang müssen für Ihr Konto eingerichtet werden.", href: "/features/teams-integrations", link: "Teams & Zugriffe ansehen" } },
  },
  en: {
    quotations: { heading: "A quotation that stays traceable from the first line item to signed acceptance.", cards: [
      { title: "Create the quotation", text: "Choose the customer, add services and prices as line items, enable VAT, and set the validity period." },
      { title: "Save the layout as a template", text: "Adapt the introduction, closing text, and document layout to your style, then save it for future quotations." },
      { title: "Send it with a PDF", text: "Review the quotation, generate a PDF, and send it through configured company email with a personal message." },
      { title: "Receive digital acceptance", text: "Customers open a secure quotation link, review the document, and confirm it with a digital signature." },
      { title: "Track status and engagement", text: "See draft, sent, accepted, rejected, expired, or converted clearly. The acceptance time and signature remain documented with the quotation." },
    ], note: { title: "From quotation to the next step", text: "After digital acceptance, the confirmed status, timestamp, and customer signature are documented with the quotation. Review the quotation, prices, and terms before delivery; sending depends on your email connection and permissions.", href: "/features/documents", link: "Explore quotes & invoices" } },
    freelancers: { heading: "A simple flow for work that gets paid.", cards: [
      { title: "Create a quote", text: "Reuse services, prices, and customer details to send professional quotes." },
      { title: "Send an invoice", text: "Create PDF invoices and deliver them through connected company email." },
      { title: "See due dates", text: "Keep open, paid, and overdue invoices in view." },
      { title: "Send a reminder", text: "Review and send a payment reminder with its recipient, message, and invoice." },
    ], note: { title: "Do not lose track of an open invoice", text: "Payment reminders and overdue status are available. Email delivery requires a configured sender address.", href: "/features/payment-management", link: "Explore payment reminders" } },
    "saas-online-sales": { heading: "Process Stripe sales with an accountable review step.", cards: [
      { title: "Connect Stripe", text: "Connect Stripe for invoice import and see the synchronization status." },
      { title: "Synchronise invoices", text: "Synchronise Stripe invoices manually and review imported, updated, or skipped records." },
      { title: "Review before accepting", text: "Imported invoices remain ready for review before they enter the invoice overview or ledger." },
      { title: "Track payment status", text: "See open, paid, and overdue invoices, then send a reminder when needed." },
    ], note: { title: "Stripe import includes a review point", text: "Imported Stripe invoices are accepted only after your review. The exact scope depends on the connected Stripe configuration.", href: "/integrations", link: "Explore the Stripe integration" } },
    "austrian-invoicing": { heading: "Prepare Austrian invoices with the right review points.", cards: [
      { title: "Classify VAT", text: "Work with Austrian VAT rates and small-business-exemption notices." },
      { title: "Review required data", text: "Check customer details, line items, VAT amount, and invoice number before delivery." },
      { title: "Generate an e-invoice", text: "Generate PDF, ZUGFeRD, and UBL directly from the invoice." },
      { title: "Prepare adviser review", text: "Bring reviewed invoice and VAT information together for your tax adviser." },
    ], note: { title: "Professional review remains part of the workflow", text: "Docelix supports structured invoice creation and preparation. Tax treatment, filing, and full compliance confirmation remain with your business and tax adviser.", href: "/features/e-invoicing", link: "Explore e-invoicing" } },
    "tax-adviser-collaboration": { heading: "Work with your tax adviser without sending files back and forth.", cards: [
      { title: "Invite your tax adviser", text: "Invite tax advisers or accountants to the workspace with an appropriate role." },
      { title: "Control access", text: "Manage permissions and workspaces according to the task." },
      { title: "Review documents together", text: "Work on invoices, documents, and prepared tax data in the same context." },
      { title: "Keep work traceable", text: "Keep workspace activities and changes visible for review." },
    ], note: { title: "Direct collaboration with clear boundaries", text: "Collaboration uses authorised workspace access. Roles, permissions, and the exact available scope must be configured for your account.", href: "/features/teams-integrations", link: "Explore teams & access" } },
  },
};

export function generateStaticParams() { return locales.flatMap((lang) => solutionSlugs.map((slug) => ({ lang, slug }))); }

export async function generateMetadata(props: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> { const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const data = solutionData[params.lang][params.slug as keyof typeof solutionData.de];
  if (!data) return {};
  const landing = getLanding(params.lang, `solutions/${params.slug}`);
  return pageMetadata({ locale: params.lang, path: `/solutions/${params.slug}`, title: landing?.metaTitle ?? data[0], description: landing?.metaDescription ?? data[2] });
}

export default async function Page(props: { params: Promise<{ lang: string; slug: string }> }) { const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const locale: Locale = params.lang;
  const data = solutionData[locale][params.slug as keyof typeof solutionData.de];
  if (!data) notFound();
  const de = locale === "de";
  const detail = solutionDetails[locale][params.slug];
  const fallbackCards = de
    ? [{ title: "Überblick", text: "Relevante Aufgaben und Zahlen an einem Ort." }, { title: "Verantwortung", text: "Klare Rollen für Vorbereitung, Prüfung und Freigabe." }, { title: "Zusammenarbeit", text: "Informationen im richtigen Kontext weitergeben." }]
    : [{ title: "Visibility", text: "Relevant tasks and numbers in one place." }, { title: "Ownership", text: "Clear roles for preparation, review, and approval." }, { title: "Collaboration", text: "Share information with the context intact." }];
  const cards = detail?.cards ?? fallbackCards;
  const visual = solutionVisuals[params.slug];
  const landing = getLanding(locale, `solutions/${params.slug}`);
  const guides = await publishedGuides(locale, landing?.guides ?? guidesForPath(locale, `/solutions/${params.slug}`));

  const trail = [{ name: de ? "Lösungen" : "Solutions", path: "/solutions" }, { name: data[0], path: `/solutions/${params.slug}` }];

  return <main>
    <JsonLd data={graph(breadcrumbs(locale, trail), landing && faqPage(landing.faq))}/>
    <PageHero locale={locale} eyebrow={data[0]} title={landing?.h1 ?? data[1]} text={landing?.intro ?? data[2]}/>
    {visual && <section className={`${twSolutionDetailVisual} ${twSectionShell}`}><div className={twSolutionDetailImage}><ProductVisual slug={visual.slug} coded={visual.coded} locale={locale} priority/></div></section>}
    {/* The generic fallback cards repeat across pages; a page with its own search-intent content skips them. */}
    {(detail || !landing) && <section className={`${twSolutionValue} ${twSectionShell} ${twSectionBlock}`}>
      <div><span className={twEyebrow}>{de ? "Im Alltag" : "In daily work"}</span><h2>{detail?.heading ?? (de ? "Weniger Reibung zwischen Aufgabe, Daten und Entscheidung." : "Less friction between the task, the data, and the decision.")}</h2></div>
      <div className={twValueCards}>{cards.map((card, index) => <article key={card.title}><span>0{index + 1}</span><h3>{card.title}</h3><p>{card.text}</p><Icon name="arrow"/></article>)}</div>
    </section>}
    {detail?.note && <section className={`${twSolutionValue} ${twSectionShell} ${twSectionBlock}`}><div className={twIntegrationStatusNote}><Icon name="shield" size={24}/><div><strong>{detail.note.title}</strong><p>{detail.note.text}</p><Link className={twTextArrow} href={`/${locale}${detail.note.href}`}>{detail.note.link}<Icon name="arrow" size={18}/></Link></div></div></section>}
    {landing ? <><LandingSections landing={landing} locale={locale} guides={guides}/><FaqSection locale={locale} items={landing.faq}/></> : <GuideList locale={locale} guides={guides}/>}
    <FinalCTA locale={locale}/>
  </main>;
}
