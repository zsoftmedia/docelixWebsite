import {
  twEyebrow,
  twIntegrationStatusNote,
  twSectionBlock,
  twSectionHeading,
  twSectionHeadingVariantSplit,
  twSectionShell,
  twTextArrow,
} from "@/styles/shared";
import {
  twIntegrationCard,
  twIntegrationCardGrid,
  twIntegrationCardTop,
  twIntegrationCategory,
  twIntegrationHeadingCopy,
  twIntegrationMark,
  twIntegrationMiniCard,
  twIntegrationPreview,
  twIntegrationPreviewGrid,
  twIntegrationSecurity,
  twIntegrationTrademarkNote,
  twIntegrationsSection,
} from "@/styles/IntegrationsPage";
import Link from "next/link";

import type { Availability } from "@/lib/content";
import type { Locale } from "@/lib/site";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { FinalCTA } from "./FinalCTA";
import { Icon, type IconName } from "./Icon";
import { PageHero } from "./PageTemplates";

type Integration = {
  name: string;
  icon: IconName;
  status: Availability;
  category: string;
  description: string;
  capabilities: string[];
  accent: string;
  solutionHref?: string;
  availabilityNote?: string;
};

const integrations: Record<Locale, Integration[]> = {
  de: [
    {
      name: "Stripe",
      icon: "card",
      status: "beta",
      category: "Zahlungen & Abrechnung",
      description: "Stripe-Rechnungen synchronisieren, vor der Übernahme prüfen und ihren Status in Docelix weiterverarbeiten.",
      capabilities: ["Manuelle Rechnungssynchronisierung", "Prüfung vor Übernahme", "Import- und Synchronisationsstatus"],
      accent: "stripe",
      solutionHref: "/solutions/saas-online-sales",
      availabilityNote: "Der Stripe-Rechnungsimport ist Beta. Importierte Datensätze werden erst nach Prüfung in Docelix übernommen.",
    },
    {
      name: "Google Gmail",
      icon: "mail",
      status: "beta",
      category: "E-Mail",
      description: "Geschäftliche E-Mails und Rechnungsanhänge kontrolliert in Docelix verarbeiten.",
      capabilities: ["Rechnungsimport", "Anhänge", "E-Mail-Versand"],
      accent: "google",
    },
    {
      name: "Microsoft 365",
      icon: "mail",
      status: "beta",
      category: "E-Mail",
      description: "Outlook verbinden, Nachrichten importieren sowie E-Mails senden und beantworten.",
      capabilities: ["Outlook-Import", "Senden & Antworten", "Anhänge"],
      accent: "microsoft",
    },
    {
      name: "Eigene Firmen-E-Mail",
      icon: "mail",
      status: "beta",
      category: "E-Mail",
      description: "Eine konfigurierte Absenderadresse für dokumentierte Geschäftskommunikation verwenden.",
      capabilities: ["Eigene Absenderadresse", "Dokumentenversand", "Konfigurierbarer Zugang"],
      accent: "email",
    },
    {
      name: "fiskaly & FinanzOnline",
      icon: "register",
      status: "available",
      category: "Registrierkasse & RKSV",
      description: "Signatur- und Fiskalabläufe für die österreichische Docelix-Registrierkasse.",
      capabilities: ["RKSV-Signatur", "Kassenstatus", "FinanzOnline-Abläufe"],
      accent: "fiskaly",
    },
    {
      name: "QuickBooks Online",
      icon: "bank",
      status: "available",
      category: "Finanzsysteme",
      description: "Eine kontrollierte Verbindung für den Austausch ausgewählter Finanzdaten ist in Entwicklung.",
      capabilities: ["Autorisierung", "Kontrollierter Import", "Synchronisationsstatus"],
      accent: "quickbooks",
    },
    {
      name: "Xero",
      icon: "chart",
      status: "in-development",
      category: "Finanzsysteme",
      description: "Eine optionale Verbindung für strukturierte Finanzabläufe wird vorbereitet.",
      capabilities: ["Autorisierung", "Datenaustausch", "Prüfbarer Status"],
      accent: "xero",
    },
    {
      name: "Shopify",
      icon: "box",
      status: "in-development",
      category: "Commerce",
      description: "Verkaufs- und Zahlungsdaten künftig in kontrollierte Docelix-Abläufe übernehmen.",
      capabilities: ["Shop-Verbindung", "Verkaufsdaten", "Abstimmungsablauf"],
      accent: "shopify",
    },
  ],
  en: [
    {
      name: "Stripe",
      icon: "card",
      status: "beta",
      category: "Payments & billing",
      description: "Synchronise Stripe invoices, review them before acceptance, and process their status in Docelix.",
      capabilities: ["Manual invoice synchronization", "Review before acceptance", "Import and synchronization status"],
      accent: "stripe",
      solutionHref: "/solutions/saas-online-sales",
      availabilityNote: "Stripe invoice import is in Beta. Imported records enter Docelix only after review.",
    },
    {
      name: "Google Gmail",
      icon: "mail",
      status: "beta",
      category: "Email",
      description: "Process business email and invoice attachments through controlled Docelix workflows.",
      capabilities: ["Invoice import", "Attachments", "Email delivery"],
      accent: "google",
    },
    {
      name: "Microsoft 365",
      icon: "mail",
      status: "beta",
      category: "Email",
      description: "Connect Outlook to import messages and send or reply to business email.",
      capabilities: ["Outlook import", "Send & reply", "Attachments"],
      accent: "microsoft",
    },
    {
      name: "Custom business email",
      icon: "mail",
      status: "beta",
      category: "Email",
      description: "Use a configured sender address for documented business communications.",
      capabilities: ["Custom sender", "Document delivery", "Configurable access"],
      accent: "email",
    },
    {
      name: "fiskaly & FinanzOnline",
      icon: "register",
      status: "available",
      category: "Cash register & RKSV",
      description: "Signing and fiscal workflows for the Austrian Docelix cash register.",
      capabilities: ["RKSV signing", "Register status", "FinanzOnline workflows"],
      accent: "fiskaly",
    },
    {
      name: "QuickBooks Online",
      icon: "bank",
      status: "in-development",
      category: "Financial systems",
      description: "A controlled connection for exchanging selected financial data is in development.",
      capabilities: ["Authorisation", "Controlled import", "Sync status"],
      accent: "quickbooks",
    },
    {
      name: "Xero",
      icon: "chart",
      status: "in-development",
      category: "Financial systems",
      description: "An optional connection for structured finance workflows is being prepared.",
      capabilities: ["Authorisation", "Data exchange", "Reviewable status"],
      accent: "xero",
    },
    {
      name: "Shopify",
      icon: "box",
      status: "in-development",
      category: "Commerce",
      description: "Bring sales and payment data into controlled Docelix workflows in the future.",
      capabilities: ["Store connection", "Sales data", "Reconciliation workflow"],
      accent: "shopify",
    },
  ],
};

export function IntegrationPreview({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const featured = integrations[locale].slice(0, 5);

  return <section className={`${twIntegrationPreview} ${twSectionBlock}`}>
    <div className={twSectionShell}>
      <div className={`${twSectionHeading} ${twSectionHeadingVariantSplit}`}>
        <div>
          <span className={twEyebrow}>{de ? "Integrationen" : "Integrations"}</span>
          <h2>{de ? "Verbinden Sie Docelix mit Ihren bestehenden Tools." : "Connect Docelix with the tools you already use."}</h2>
        </div>
        <div className={twIntegrationHeadingCopy}>
          <p>{de ? "Bringen Sie Zahlungen, E-Mails, Rechnungen und Finanzabläufe in einem strukturierten Workspace zusammen." : "Bring payments, email, invoices, and finance workflows together in one structured workspace."}</p>
          <Link className={twTextArrow} href={`/${locale}/integrations`}>{de ? "Alle Integrationen ansehen" : "Explore all integrations"}<Icon name="arrow" size={18}/></Link>
        </div>
      </div>
      <div className={twIntegrationPreviewGrid}>
        {featured.map((integration) => <article className={twIntegrationMiniCard} key={integration.name}>
          <span className={`${twIntegrationMark} integration-mark--${integration.accent}`}><Icon name={integration.icon} size={21}/></span>
          <div><strong>{integration.name}</strong><small>{integration.category}</small></div>
          <AvailabilityBadge locale={locale} status={integration.status}/>
        </article>)}
      </div>
    </div>
  </section>;
}

export function IntegrationsPage({ locale }: { locale: Locale }) {
  const de = locale === "de";

  return <main>
    <PageHero
      locale={locale}
      eyebrow={de ? "Integrationen" : "Integrations"}
      title={de ? "Ihre Tools. Ein verbundener Finanzablauf." : "Your tools. One connected finance workflow."}
      text={de ? "Verbinden Sie Docelix mit Zahlungs-, E-Mail-, Finanz- und Fiskalsystemen. Der Status jeder Verbindung zeigt transparent, was verfügbar, in Beta oder noch in Entwicklung ist." : "Connect Docelix with payment, email, financial, and fiscal systems. Each connection has a clear status showing what is available, in beta, or still in development."}
    />

    <section className={`${twIntegrationsSection} ${twSectionShell} ${twSectionBlock}`}>
      <div className={twIntegrationStatusNote}>
        <Icon name="shield" size={24}/>
        <div>
          <strong>{de ? "Transparente Verfügbarkeit" : "Transparent availability"}</strong>
          <p>{de ? "Integrationen können von Paket, Anbieterfreigabe, Berechtigungen und individueller Einrichtung abhängen. Geplante Verbindungen werden erst nach technischer und fachlicher Prüfung als verfügbar markiert." : "Integrations may depend on plan, provider approval, permissions, and individual setup. Planned connections are marked available only after technical and professional review."}</p>
        </div>
      </div>

      <div className={twIntegrationCardGrid}>
        {integrations[locale].map((integration) => <article className={twIntegrationCard} key={integration.name}>
          <div className={twIntegrationCardTop}>
            <span className={`${twIntegrationMark} integration-mark--${integration.accent}`}><Icon name={integration.icon} size={24}/></span>
            <AvailabilityBadge locale={locale} status={integration.status}/>
          </div>
          <span className={twIntegrationCategory}>{integration.category}</span>
          <h2>{integration.name}</h2>
          <p>{integration.description}</p>
          <ul>{integration.capabilities.map((capability) => <li key={capability}><Icon name="check" size={15}/>{capability}</li>)}</ul>
          {integration.availabilityNote && <p className={twIntegrationTrademarkNote}>{integration.availabilityNote}</p>}
          {integration.solutionHref && <Link className={twTextArrow} href={`/${locale}${integration.solutionHref}`}>{de ? "SaaS & Online-Verkauf ansehen" : "Explore SaaS & online sales"}<Icon name="arrow" size={18}/></Link>}
        </article>)}
      </div>

      <div className={twIntegrationSecurity}>
        <div><span className={twEyebrow}>{de ? "Kontrollierte Verbindungen" : "Controlled connections"}</span><h2>{de ? "Sie entscheiden, was verbunden wird." : "You decide what gets connected."}</h2></div>
        <div>
          <p>{de ? "Optionale Anbieter werden erst nach Ihrer Autorisierung verbunden. Berechtigungen können vom jeweiligen Anbieter abhängen und Verbindungen können wieder getrennt werden." : "Optional providers connect only after your authorisation. Permissions may depend on the provider, and connections can be disconnected again."}</p>
          <Link className={twTextArrow} href={`/${locale}/legal/privacy`}>{de ? "Mehr zum Datenschutz" : "Read about privacy"}<Icon name="arrow" size={18}/></Link>
        </div>
      </div>

      <p className={twIntegrationTrademarkNote}>{de ? "Die genannten Produkt- und Unternehmensnamen sind Marken ihrer jeweiligen Inhaber. Ihre Nennung beschreibt ausschließlich eine technische Kompatibilität oder geplante Verbindung und bedeutet keine Partnerschaft oder Empfehlung, sofern nicht ausdrücklich angegeben." : "The product and company names shown are trademarks of their respective owners. Their use describes technical compatibility or a planned connection only and does not imply a partnership or endorsement unless expressly stated."}</p>
    </section>
    <FinalCTA locale={locale}/>
  </main>;
}
