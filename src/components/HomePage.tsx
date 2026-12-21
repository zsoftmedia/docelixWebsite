import {
  twAudienceGrid,
  twBenefitNumber,
  twBenefitStrip,
  twBusinessShowcase,
  twBusinessShowcasePartActions,
  twBusinessShowcasePartContent,
  twBusinessShowcasePartImage,
  twHero,
  twHeroActions,
  twHeroAssurance,
  twHeroCopy,
  twHeroOffer,
  twHomeHero,
  twOperationIcon,
  twOperationsGrid,
  twOperationsSection,
  twReviewNote,
  twSpotlightCopy,
  twSpotlightGrid,
  twSpotlightSection,
  twSpotlightVisual,
  twWorkflowSection,
  twWorkflowSteps,
} from "@/styles/HomePage";
import {
  twAudienceSymbol,
  twButton,
  twButtonVariantSecondary,
  twEyebrow,
  twFaq,
  twSectionBlock,
  twSectionHeading,
  twSectionHeadingVariantSplit,
  twSectionShell,
  twTextArrow,
} from "@/styles/shared";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import { copy, operationalFeatures } from "@/lib/content";
import { activeFreeStartupOffer, offerLastDay } from "@/lib/freeStartupOffer";
import { appRegisterUrl, siteUrl, type Locale } from "@/lib/site";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { FinalCTA } from "./FinalCTA";
import { Icon } from "./Icon";
import { IntegrationPreview } from "./IntegrationsPage";
import { VatCalculator } from "./VatCalculator";
import { InvoicePaymentSection } from "./InvoicePaymentSection";
import { ToolkitSection } from "./ToolkitSection";
import { HeroDashboardVisual } from "./HeroDashboardVisual";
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
          "Die Beta umfasst PDF, ZUGFeRD PDF und XML, Standard UBL XML sowie B2G PEPPOL UBL als Download. Eine direkte Übertragung ist nicht allgemein bestätigt.",
        ],
        [
          "Kann Docelix Bankdaten importieren und abstimmen?",
          "Bankauszugsimport, Transaktionsprüfung und Ledger-Zuordnung sind als Beta gekennzeichnet. Konkrete Banken, Formate und Kontotypen müssen vor Aktivierung bestätigt werden.",
        ],
        [
          "Unterstützt Docelix doppelte Buchführung?",
          "Docelix enthält Ledger- und Journalfunktionen für doppelte Buchführung. Die Beta erfordert eine passende Einrichtung und fachliche Prüfung.",
        ],
        [
          "Kann ich Rechnungen freigeben und Zahlungserinnerungen versenden?",
          "Zahlungserinnerungen und Überfällig-Status sind verfügbar. Ein- und Ausgangsfreigaben sind als Beta ausgewiesen und hängen von Rollen und Konfiguration ab.",
        ],
        [
          "Reicht Docelix Steuererklärungen automatisch ein?",
          "Nein. Docelix unterstützt die Vorbereitung und Prüfung von USt.- und Körperschaftsteuerinformationen. Eine direkte Einreichung ist nicht als allgemein verfügbar bestätigt.",
        ],
        [
          "Gibt es Docelix für Android und iOS?",
          "Mobile Apps sind angekündigt, aber noch nicht allgemein verfügbar. Funktionsumfang und Startdatum werden erst nach Produktfreigabe veröffentlicht.",
        ],
      ]
    : [
        [
          "Which e-invoice formats does Docelix support?",
          "The beta covers PDF, ZUGFeRD PDF and XML, standard UBL XML, and B2G PEPPOL UBL downloads. Direct transmission is not confirmed as generally available.",
        ],
        [
          "Can Docelix import and reconcile bank data?",
          "Bank-statement import, transaction review, and ledger assignment are labelled Beta. Specific banks, formats, and account types must be confirmed before activation.",
        ],
        [
          "Does Docelix support double-entry bookkeeping?",
          "Docelix includes ledger and journal workflows for double-entry bookkeeping. The beta requires appropriate setup and professional review.",
        ],
        [
          "Can I approve invoices and send payment reminders?",
          "Payment reminders and overdue status are available. Incoming and outgoing approvals are labelled Beta and depend on roles and configuration.",
        ],
        [
          "Does Docelix automatically file tax returns?",
          "No. Docelix supports preparation and review of VAT and corporate-tax information. Direct filing is not confirmed as generally available.",
        ],
        [
          "Is Docelix available for Android and iOS?",
          "Mobile applications are announced but not generally available. Scope and release timing will be published after product approval.",
        ],
      ];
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
    <main>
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
            <h1>{c.hero.title}</h1>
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
            <div className={twHeroAssurance}>
              <span>
                <Icon name="shield" size={17} />
                {locale === "de"
                  ? "Kontrollierte Zugriffe"
                  : "Controlled access"}
              </span>
              <span>
                <Icon name="clock" size={17} />
                {locale === "de"
                  ? "Persönliche Einführung"
                  : "Personal onboarding"}
              </span>
            </div>
          </div>
          <HeroDashboardVisual locale={locale} />
        </div>
      </section>

      <ToolkitSection locale={locale} />

      <section
        className={twBusinessShowcase}
        aria-labelledby="business-showcase-title"
      >
        <div className={twBusinessShowcasePartImage}>
          <Image
            src="/images/home/docelix-office-workspace.png"
            alt={
              de
                ? "Unternehmerin arbeitet mit Docelix auf einem Tablet in einem modernen Büro"
                : "Business owner working with Docelix on a tablet in a modern office"
            }
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className={twBusinessShowcasePartContent}>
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

      <InvoicePaymentSection locale={locale} />

      <VatCalculator locale={locale} />

      <section
        className={`${twBenefitStrip} ${twSectionShell}`}
        aria-label={locale === "de" ? "Vorteile" : "Benefits"}
      >
        {c.benefits.map(([title, text], index) => (
          <div key={title}>
            <span className={twBenefitNumber}>0{index + 1}</span>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className={`${twWorkflowSection} ${twSectionBlock}`} id="how-it-works">
        <div className={twSectionShell}>
          <div className={`${twSectionHeading} ${twSectionHeadingVariantSplit}`}>
            <div>
              <span className={twEyebrow}>{c.workflow.eyebrow}</span>
              <h2>{c.workflow.title}</h2>
            </div>
            <p>{c.workflow.text}</p>
          </div>
          <ol className={twWorkflowSteps}>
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

      <section className={`${twSpotlightSection} ${twSectionBlock}`}>
        <div className={`${twSectionShell} ${twSpotlightGrid}`}>
          <div className={twSpotlightCopy}>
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
              href={`/${locale}/features/incoming-invoices`}
            >
              {c.features.link}
              <Icon name="arrow" size={18} />
            </Link>
          </div>
          <div className={twSpotlightVisual}>
            <InvoiceReviewMockup locale={locale} />
          </div>
        </div>
      </section>

      <section className={`${twOperationsSection} ${twSectionBlock} ${twSectionShell}`}>
        <div className={`${twSectionHeading} ${twSectionHeadingVariantSplit}`}>
          <div>
            <span className={twEyebrow}>
              {de ? "Operative Funktionen" : "Operational capabilities"}
            </span>
            <h2>
              {de
                ? "Kleine Schritte, die den Finanzalltag zusammenhalten."
                : "The practical steps that keep finance work moving."}
            </h2>
          </div>
          <p>
            {de
              ? "Jede Funktion verweist auf ihren Arbeitsbereich und zeigt transparent, ob sie verfügbar, in Beta oder in Entwicklung ist."
              : "Every capability links to its workspace and clearly shows whether it is available, in beta, or in development."}
          </p>
        </div>
        <div className={twOperationsGrid}>
          {operationalFeatures[locale].map(([slug, title, status], index) => (
            <Link key={`${slug}-${index}`} href={`/${locale}/features/${slug}`}>
              <span className={twOperationIcon}>
                <Icon
                  name={
                    [
                      "mail",
                      "code",
                      "check",
                      "scan",
                      "bell",
                      "clock",
                      "register",
                      "mobile",
                    ][index] as any
                  }
                  size={19}
                />
              </span>
              <strong>{title}</strong>
              <AvailabilityBadge locale={locale} status={status} />
              <Icon name="arrow" size={17} />
            </Link>
          ))}
        </div>
      </section>

      <IntegrationPreview locale={locale} />

      <section className={`${twSectionBlock} ${twSectionShell}`}>
        <div className={`${twSectionHeading} ${twSectionHeadingVariantSplit}`}>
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
        <div className={twAudienceGrid}>
          {c.audience.items.map(([slug, title, text], index) => (
            <Link href={`/${locale}/solutions/${slug}`} key={slug}>
              <span className={twAudienceSymbol}>
                {["↗", "⌁", "◉", "◎", "◇"][index]}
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
      <section className={`${twFaq} ${twSectionBlock} ${twSectionShell}`}>
        <div className={`${twSectionHeading} centered`}>
          <span className={twEyebrow}>{de ? "Produkt-FAQ" : "Product FAQ"}</span>
          <h2>
            {de
              ? "Klare Antworten zu wichtigen Finanzabläufen."
              : "Clear answers about essential finance workflows."}
          </h2>
        </div>
        <div>
          {homeFaq.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>
                {question}
                <span>+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <FinalCTA locale={locale} />
    </main>
  );
}
