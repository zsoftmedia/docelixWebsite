import {
  twButton,
  twButtonVariantSecondary,
  twEyebrow,
  twFaq,
  twSectionBlock,
  twSectionHeading,
  twSectionShell,
  twTextArrow,
} from "@/styles/shared";
import {
  twCapabilityGrid,
  twCapabilitySection,
  twContentReview,
  twDetailProcess,
  twDetailVisual,
  twEvidenceNote,
  twFeatureKicker,
  twFeatureStories,
  twFeatureStory,
  twFeatureStoryContent,
  twFeatureStoryImage,
  twFeatureStoryInner,
  twFeatureStoryVariantReverse,
  twHumanNote,
  twPageHero,
  twPageHeroActions,
  twPageHeroKicker,
  twRelatedFeatures,
} from "@/styles/PageTemplates";
import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/site";
import { copy, getFeatures, type Availability } from "@/lib/content";
import { FinalCTA } from "./FinalCTA";
import { featureUseCaseImages } from "@/lib/featureUseCaseImages";
import { Icon } from "./Icon";
import { FeatureVisual } from "./ProductMockups";
import { AvailabilityBadge } from "./AvailabilityBadge";

export function PageHero({
  eyebrow,
  title,
  text,
  locale,
  actions = true,
  status,
}: {
  eyebrow: string;
  title: string;
  text: string;
  locale: Locale;
  actions?: boolean;
  status?: Availability;
}) {
  return (
    <section className={`${twPageHero} ${twSectionShell}`}>
      <div className={twPageHeroKicker}>
        <span className={twEyebrow}>{eyebrow}</span>
        {status && <AvailabilityBadge locale={locale} status={status} />}
      </div>
      <h1>{title}</h1>
      <p>{text}</p>
      {actions && (
        <div className={twPageHeroActions}>
          <Link className={twButton} href={`/${locale}/demo`}>
            {copy[locale].nav.demo}
            <Icon name="arrow" size={18} />
          </Link>
          <Link className={`${twButton} ${twButtonVariantSecondary}`} href={`/${locale}/guide`}>
            {copy[locale].nav.guide}
          </Link>
        </div>
      )}
    </section>
  );
}

export function FeatureOverview({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const features = getFeatures(locale);
  const de = locale === "de";
  return (
    <main>
      <PageHero
        locale={locale}
        eyebrow={c.features.eyebrow}
        title={
          de
            ? "Alle wichtigen Abläufe. Ein strukturierter Workspace."
            : "Every essential workflow. One structured workspace."
        }
        text={
          de
            ? "Entdecken Sie, wie Docelix Verkauf, die geplante Registrierkasse, Einkauf, Inventar, Buchhaltung, Steuern und Automation verbindet."
            : "Explore how Docelix connects sales, the planned cash register, purchases, inventory, accounting, tax, and automation."
        }
      />
      <section className={twFeatureStories}>
        {features.map((feature, index) => (
          <article
            key={feature.slug}
            className={
              index % 2
                ? `${twFeatureStory} ${twFeatureStoryVariantReverse}`
                : twFeatureStory
            }
          >
            <div className={`${twSectionShell} ${twFeatureStoryInner}`}>
              <div className={twFeatureStoryImage}>
                <Image
                  src={featureUseCaseImages[feature.slug]}
                  alt={
                    de
                      ? `${feature.title}: Menschen im Arbeitsalltag`
                      : `${feature.title}: people at work`
                  }
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  priority={index < 2}
                />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className={twFeatureStoryContent}>
                <div className={twFeatureKicker}>
                  <span className={twEyebrow}>{feature.eyebrow}</span>
                  <AvailabilityBadge
                    locale={locale}
                    status={feature.availability}
                  />
                </div>
                <h2>{feature.headline}</h2>
                <p>{feature.description}</p>
                <ul>
                  {feature.capabilities.slice(0, 3).map((x) => (
                    <li key={x}>
                      <Icon name="check" size={17} />
                      {x}
                    </li>
                  ))}
                </ul>
                <Link
                  className={twTextArrow}
                  href={`/${locale}/features/${feature.slug}`}
                >
                  {c.features.link}
                  <Icon name="arrow" size={18} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>
      <FinalCTA locale={locale} />
    </main>
  );
}

export function FeatureDetail({
  locale,
  feature,
}: {
  locale: Locale;
  feature: ReturnType<typeof getFeatures>[number];
}) {
  const de = locale === "de";
  const related = getFeatures(locale)
    .filter(
      (item) =>
        item.slug !== feature.slug &&
        (item.group === feature.group ||
          ["documents", "finance", "teams-integrations"].includes(item.slug)),
    )
    .slice(0, 3);
  const capabilityIcons =
    feature.slug === "incoming-invoices"
      ? ["mail", "scan", "shield", "mobile"]
      : ["file", "spark", "chart", "shield"];
  return (
    <main>
      <PageHero
        locale={locale}
        eyebrow={feature.eyebrow}
        title={feature.headline}
        text={feature.description}
        status={feature.availability}
      />
      <section className={`${twDetailVisual} ${twSectionShell}`}>
        <FeatureVisual type={feature.slug} locale={locale} />
      </section>
      <section className={`${twDetailProcess} ${twSectionBlock}`}>
        <div className={twSectionShell}>
          <div className={`${twSectionHeading} centered`}>
            <span className={twEyebrow}>
              {de ? "So funktioniert es" : "How it works"}
            </span>
            <h2>
              {de
                ? "Ein klarer Ablauf, Schritt für Schritt."
                : "A clear flow, step by step."}
            </h2>
          </div>
          <ol>
            {feature.steps.map((step, i) => (
              <li key={step}>
                <span>0{i + 1}</span>
                <strong>{step}</strong>
                {feature.workflowDetails?.[i] && (
                  <p>{feature.workflowDetails[i]}</p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={`${twCapabilitySection} ${twSectionShell} ${twSectionBlock}`}>
        <div>
          <span className={twEyebrow}>
            {de ? "Im Arbeitsbereich" : "In the workspace"}
          </span>
          <h2>
            {de ? "Was Sie dabei unterstützt." : "What supports the work."}
          </h2>
        </div>
        <div className={twCapabilityGrid}>
          {feature.capabilities.map((item, i) => (
            <div key={item}>
              <span>
                <Icon name={capabilityIcons[i] as any} />
              </span>
              {feature.capabilityStatuses?.[i] && (
                <AvailabilityBadge
                  locale={locale}
                  status={feature.capabilityStatuses[i]}
                />
              )}
              <h3>{item}</h3>
              <p>
                {de
                  ? "Klar in den Ablauf integriert und für die tägliche Arbeit ausgelegt."
                  : "Integrated into the workflow and designed for day-to-day work."}
              </p>
            </div>
          ))}
        </div>
        <div className={twHumanNote}>
          <Icon name="shield" size={28} />
          <div>
            <strong>
              {de ? "Kontrolle bleibt wichtig" : "Review remains essential"}
            </strong>
            <p>{feature.note}</p>
          </div>
        </div>
        <div className={twEvidenceNote}>
          <span className={twEyebrow}>
            {de ? "Produktnachweis" : "Product evidence"}
          </span>
          <p>{feature.evidence}</p>
        </div>
      </section>
      <section className={`${twRelatedFeatures} ${twSectionShell}`}>
        <span className={twEyebrow}>
          {de ? "Verwandte Funktionen" : "Related capabilities"}
        </span>
        <div>
          {related.map((item) => (
            <Link href={`/${locale}/features/${item.slug}`} key={item.slug}>
              <span>
                <Icon name={item.icon as any} />
              </span>
              <strong>{item.title}</strong>
              <AvailabilityBadge locale={locale} status={item.availability} />
              <Icon name="arrow" size={17} />
            </Link>
          ))}
        </div>
      </section>
      <div className={`${twContentReview} ${twSectionShell}`}>
        <span>
          {de ? "Inhalt verantwortlich" : "Content owner"}: {feature.owner}
        </span>
        <span>
          {de ? "Fachlich geprüft durch" : "Reviewed by"}: {feature.reviewer}
        </span>
        <span>
          {de ? "Zuletzt geprüft" : "Last reviewed"}: {feature.lastReviewed}
        </span>
      </div>
      <FAQ locale={locale} />
      <FinalCTA locale={locale} />
    </main>
  );
}

function FAQ({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const items = de
    ? [
        [
          "Kann ich Docelix mit mehreren Unternehmen nutzen?",
          "Ja. Jedes Unternehmen hat einen eigenen Unternehmensbereich und ein eigenes Abonnement. Die Preise gelten jeweils für ein Unternehmen.",
        ],
        [
          "Ersetzt Docelix die fachliche Prüfung?",
          "Nein. Docelix strukturiert und unterstützt Arbeitsschritte; verantwortliche Personen prüfen und genehmigen sensible Finanz- und Steuerdaten.",
        ],
        [
          "Welche Integrationen sind verfügbar?",
          "Unterstützte E-Mail- und weitere Verbindungen hängen vom Anbieter, dem Paket und der individuellen Einrichtung ab.",
        ],
      ]
    : [
        [
          "Can I use Docelix with multiple companies?",
          "Yes. Each company has its own workspace and subscription. All plan prices are per company.",
        ],
        [
          "Does Docelix replace professional review?",
          "No. Docelix structures and assists workflows; responsible people review and approve sensitive finance and tax data.",
        ],
        [
          "Which integrations are available?",
          "Supported email and other connections depend on provider, plan, and individual setup.",
        ],
      ];
  return (
    <section className={`${twFaq} ${twSectionBlock} ${twSectionShell}`}>
      <div className={`${twSectionHeading} centered`}>
        <span className={twEyebrow}>FAQ</span>
        <h2>{de ? "Häufige Fragen" : "Common questions"}</h2>
      </div>
      <div>
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>
              {q}
              <span>+</span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
