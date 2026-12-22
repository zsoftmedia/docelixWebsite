import {
  twAudienceGrid,
  twBusinessShowcase,
  twBusinessShowcasePartActions,
  twBusinessShowcasePartContent,
  twHero,
  twHeroActions,
  twHeroCopy,
  twHeroOffer,
  twHomeFaq,
  twHomeMain,
  twHomeHero,
  twReviewNote,
  twSpotlightCopy,
  twSpotlightGrid,
  twSpotlightSection,
  twSpotlightVisual,
  twTrustStrip,
  twWorkflowSection,
  twWorkflowSteps,
} from "@/styles/HomePage";
import {
  twAudienceSymbol,
  twButton,
  twButtonVariantSecondary,
  twEyebrow,
  twSectionBlock,
  twSectionHeading,
  twSectionHeadingVariantSplit,
  twSectionShell,
  twTextArrow,
} from "@/styles/shared";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { copy } from "@/lib/content";
import { activeFreeStartupOffer, offerLastDay } from "@/lib/freeStartupOffer";
import { appRegisterUrl, siteUrl, type Locale } from "@/lib/site";
import { solutionIcon } from "@/lib/solutionIcons";
import { FaqAccordion } from "./FaqAccordion";
import { FinalCTA } from "./FinalCTA";
import { Icon, type IconName } from "./Icon";
import { IntegrationPreview } from "./IntegrationsPage";
import { VatCalculator } from "./VatCalculator";
import { InvoicePaymentSection } from "./InvoicePaymentSection";
import { ToolkitSection } from "./ToolkitSection";
import { HeroProductFilm } from "./HeroProductFilm";
import { CashRegisterShowcaseVisual } from "./CashRegisterShowcaseVisual";
import { ScrollReveal } from "./ScrollReveal";
import { InvoiceReviewMockup } from "./ProductMockups";

export function HomePage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const de = locale === "de";
  // While the free start plan runs, the hero leads with it; afterwards it falls back to the demo.
  const offer = activeFreeStartupOffer();
  const homeFaq = de
    ? [
        [
          "Welche E-Rechnungsformate unterstützt Docelix?",
          "Docelix erzeugt Rechnungen als PDF, ZUGFeRD (PDF und XML), Standard-UBL-XML sowie PEPPOL UBL für öffentliche Auftraggeber (B2G).",
        ],
        [
          "Kann ich Kontoauszüge importieren und abgleichen?",
          "Ja. Sie importieren Kontoauszüge, ordnen Transaktionen Rechnungen und Konten zu und prüfen jede Buchung, bevor sie ins Hauptbuch übernommen wird.",
        ],
        [
          "Unterstützt Docelix doppelte Buchführung?",
          "Ja. Docelix führt Hauptbuch und Journal nach den Regeln der doppelten Buchführung, mit einem Kontenplan für österreichische Unternehmen. Ihre Steuerberatung kann direkt im selben Workspace mitarbeiten.",
        ],
        [
          "Kann ich Rechnungen freigeben und Zahlungserinnerungen versenden?",
          "Ja. Ausgangs- und Eingangsrechnungen lassen sich je nach Rolle vor dem Versand bzw. der Verarbeitung freigeben. Überfällige Rechnungen sehen Sie sofort, und Zahlungserinnerungen versenden Sie mit wenigen Klicks.",
        ],
        [
          "Wie unterstützt Docelix bei der Umsatzsteuer?",
          "Docelix rechnet mit den österreichischen Steuersätzen, berücksichtigt die Kleinunternehmerregelung und bereitet die Werte der Umsatzsteuervoranmeldung (UVA) direkt aus Ihren Buchungen vor, damit Sie oder Ihre Steuerberatung die Werte prüfen können.",
        ],
        [
          "Wie funktioniert die Registrierkasse nach RKSV?",
          "Die Docelix-Registrierkasse signiert jeden Beleg über fiskaly SIGN AT. Das Setup führt Sie durch die Einrichtung der Kasse und die nötigen Schritte in FinanzOnline.",
        ],
      ]
    : [
        [
          "Which e-invoice formats does Docelix support?",
          "Docelix generates invoices as PDF, ZUGFeRD (PDF and XML), standard UBL XML, and PEPPOL UBL for public-sector buyers (B2G).",
        ],
        [
          "Can I import and reconcile bank statements?",
          "Yes. Import your bank statements, match transactions to invoices and accounts, and review every posting before it reaches the ledger.",
        ],
        [
          "Does Docelix support double-entry bookkeeping?",
          "Yes. Docelix keeps a general ledger and journal under double-entry rules, with a chart of accounts for Austrian businesses. Your tax adviser can work in the same workspace.",
        ],
        [
          "Can I approve invoices and send payment reminders?",
          "Yes. Sales and purchase invoices can be approved by role before they are sent or processed. Overdue invoices are visible at a glance, and reminders go out in a few clicks.",
        ],
        [
          "How does Docelix help with VAT?",
          "Docelix applies Austrian VAT rates, handles the small-business exemption, and prepares your VAT return (UVA) figures directly from your postings, ready for you or your tax adviser to review.",
        ],
        [
          "How does the RKSV cash register work?",
          "The Docelix cash register signs every receipt through fiskaly SIGN AT. Setup guides you through configuring the register and the required FinanzOnline steps.",
        ],
      ];
  // What makes Docelix specific to Austria, shown right under the hero.
  const trust: Array<[IconName, string, string]> = de
    ? [
        ["register", "Registrierkasse nach RKSV", "Belege werden über fiskaly SIGN AT signiert."],
        ["code", "E-Rechnung", "ZUGFeRD, UBL und PEPPOL für Unternehmen und öffentliche Auftraggeber."],
        ["percent", "Österreichische Umsatzsteuer", "Steuersätze, Kleinunternehmerregelung und UVA-Vorbereitung."],
        ["users", "Mit Ihrer Steuerberatung", "Kontrollierter Zugriff statt Belege per E-Mail."],
      ]
    : [
        ["register", "RKSV cash register", "Receipts are signed through fiskaly SIGN AT."],
        ["code", "E-invoicing", "ZUGFeRD, UBL, and PEPPOL for businesses and public-sector buyers."],
        ["percent", "Austrian VAT", "Tax rates, small-business exemption, and VAT return preparation."],
        ["users", "With your tax adviser", "Controlled access instead of documents by email."],
      ];
  // Six solutions keep the grid even; finance teams stay on the solutions page.
  const audience = c.audience.items.filter(([slug]) => slug !== "finance-teams");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Docelix",
        url: siteUrl,
        logo: `${siteUrl}/images/brand/docelix-logo.png`,
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Docelix",
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: locale,
      },
      {
        "@type": "SoftwareApplication",
        name: "Docelix",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: c.hero.text,
        url: `${siteUrl}/${locale}/features`,
        ...(offer && {
          offers: {
            "@type": "Offer",
            name: "Free Startup 2026",
            price: "0",
            priceCurrency: "EUR",
            priceValidUntil: offer.lastDayIso,
            url: `${siteUrl}/${locale}/pricing`,
          },
        }),
      },
      {
        "@type": "FAQPage",
        mainEntity: homeFaq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
  return (
    <main className={twHomeMain}>
      <JsonLd data={structuredData} />
      <section className={twHomeHero}>
        <div className={`${twHero} ${twSectionShell}`}>
          <div className={twHeroCopy}>
            {offer && (
              <Link className={twHeroOffer} href={`/${locale}/pricing`}>
                <Icon name="check" size={16} />
                {c.hero.offer.badge.replace(
                  "{date}",
                  offerLastDay(offer.endsAt, de ? "de-AT" : "en-GB"),
                )}
              </Link>
            )}
            <h1>
              {c.hero.title}{" "}
              <span className="block text-[#087665]">{c.hero.highlight}</span>
            </h1>
            <p>{c.hero.text}</p>
            {offer ? (
              <>
                <div className={twHeroActions}>
                  <a className={twButton} href={appRegisterUrl}>
                    {c.hero.offer.cta}
                    <Icon name="arrow" size={18} />
                  </a>
                  <Link
                    className={`${twButton} ${twButtonVariantSecondary}`}
                    href={`/${locale}/demo`}
                  >
                    {c.hero.primary}
                  </Link>
                </div>
                <p className="hero-offer-note">{c.hero.offer.note}</p>
              </>
            ) : (
              <div className={twHeroActions}>
                <Link className={twButton} href={`/${locale}/demo`}>
                  {c.hero.primary}
                  <Icon name="arrow" size={18} />
                </Link>
                <Link
                  className={`${twButton} ${twButtonVariantSecondary}`}
                  href={`/${locale}/features`}
                >
                  {c.hero.secondary}
                </Link>
              </div>
            )}
          </div>
          <HeroProductFilm locale={locale} />
        </div>
      </section>

      <section
        className={`${twTrustStrip} ${twSectionShell}`}
        aria-label={de ? "Für Österreich entwickelt" : "Built for Austria"}
        data-reveal-group
      >
        {trust.map(([icon, title, text]) => (
          <div key={title}>
            <span aria-hidden="true">
              <Icon name={icon} size={19} />
            </span>
            <h2 className="strip-title">{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <ToolkitSection locale={locale} />

      <InvoicePaymentSection locale={locale} />

      <section className={`${twSpotlightSection} ${twSectionBlock}`}>
        <div className={`${twSectionShell} ${twSpotlightGrid}`}>
          <div className={twSpotlightCopy} data-reveal>
            <span className={twEyebrow}>{c.spotlight.eyebrow}</span>
            <h2>{c.spotlight.title}</h2>
            <p>{c.spotlight.text}</p>
            <ol>
              {c.spotlight.steps.map((step, i) => (
                <li key={step}>
                  <span>{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <div className={twReviewNote}>
              <Icon name="shield" size={22} />
              <p>{c.spotlight.note}</p>
            </div>
            <Link
              className={twTextArrow}
              href={`/${locale}/features/purchase-invoices`}
            >
              {c.features.link}
              <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className={twSpotlightVisual} data-reveal>
            <InvoiceReviewMockup locale={locale} />
          </div>
        </div>
      </section>

      <section
        className={twBusinessShowcase}
        aria-labelledby="business-showcase-title"
      >
        <CashRegisterShowcaseVisual locale={locale} />
        <div className={twBusinessShowcasePartContent} data-reveal>
          <span className={twEyebrow}>{c.showcase.eyebrow}</span>
          <h2 id="business-showcase-title">{c.showcase.title}</h2>
          <p>{c.showcase.text}</p>
          <ul>
            {c.showcase.points.map((point) => (
              <li key={point}>
                <span>
                  <Icon name="check" size={17} />
                </span>
                <strong>{point}</strong>
              </li>
            ))}
          </ul>
          <div className={twBusinessShowcasePartActions}>
            <Link className={twButton} href={`/${locale}/features/cash-register`}>
              {c.showcase.primary}
              <Icon name="arrow" size={18} />
            </Link>
            <Link className={`${twButton} ${twButtonVariantSecondary}`} href={`/${locale}/demo`}>
              {c.showcase.secondary}
            </Link>
          </div>
        </div>
      </section>

      <section className={`${twWorkflowSection} ${twSectionBlock}`} id="how-it-works">
        <div className={twSectionShell}>
          <div className={`${twSectionHeading} ${twSectionHeadingVariantSplit}`} data-reveal>
            <div>
              <span className={twEyebrow}>{c.workflow.eyebrow}</span>
              <h2>{c.workflow.title}</h2>
            </div>
            <p>{c.workflow.text}</p>
          </div>
          <ol className={twWorkflowSteps} data-reveal-group>
            {c.workflow.steps.map((step, index) => (
              <li key={step}>
                <span>{index + 1}</span>
                <strong>{step}</strong>
                {index < c.workflow.steps.length - 1 && <i />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <IntegrationPreview locale={locale} />

      <section className={`${twSectionBlock} ${twSectionShell}`}>
        <div className={`${twSectionHeading} ${twSectionHeadingVariantSplit}`} data-reveal>
          <div>
            <span className={twEyebrow}>{c.audience.eyebrow}</span>
            <h2>{c.audience.title}</h2>
          </div>
          <p>
            {locale === "de"
              ? "Docelix passt Informationen und Zugriffe an die Aufgabe an, vom Tagesgeschäft bis zur fachlichen Prüfung."
              : "Docelix shapes information and access around the task, from daily operations to professional review."}
          </p>
        </div>
        <div className={twAudienceGrid} data-reveal>
          {audience.map(([slug, title, text]) => (
            <Link href={`/${locale}/solutions/${slug}`} key={slug}>
              <span className={twAudienceSymbol} aria-hidden="true">
                <Icon name={solutionIcon(slug)} size={21} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span>
                  {c.audience.link}
                  <Icon name="arrow" size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <VatCalculator locale={locale} />

      <section className={`${twHomeFaq} ${twSectionBlock} ${twSectionShell}`}>
        <div className={twSectionHeading} data-reveal>
          <span className={twEyebrow}>{de ? "Häufige Fragen" : "Frequently asked questions"}</span>
          <h2>
            {de
              ? "Was Unternehmen vor dem Start wissen wollen."
              : "What businesses ask before they start."}
          </h2>
          <p className="faq-contact">
            {de ? "Ihre Frage ist nicht dabei? " : "Didn't find your question? "}
            <Link href={`/${locale}/contact`}>{de ? "Schreiben Sie uns" : "Get in touch"}</Link>
          </p>
        </div>
        <FaqAccordion items={homeFaq} />
      </section>
      <FinalCTA locale={locale} />
      <ScrollReveal />
    </main>
  );
}
