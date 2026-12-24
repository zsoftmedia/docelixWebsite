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
  twDetailProcess,
  twDetailVisual,
  twEvidenceNote,
  twFeatureKicker,
  twFeatureStories,
  twFeatureStory,
  twFeatureStoryContent,
  twFeatureStoryImage,
  twStoryIndex,
  twFeatureStoryInner,
  twFeatureStoryVariantReverse,
  twHumanNote,
  twPageHero,
  twPageHeroActions,
  twPageHeroKicker,
  twRelatedFeatures,
} from "@/styles/PageTemplates";
import Link from "next/link";
import type { Locale } from "@/lib/site";
import { copy, getFeatures } from "@/lib/content";
import { FinalCTA } from "./FinalCTA";
import { ProductVisual } from "./ProductVisual";
import { Icon } from "./Icon";
import { FeatureVisual } from "./ProductMockups";
import { FaqAccordion } from "./FaqAccordion";
import { GuideList, LandingSections } from "./LandingSections";
import type { Landing } from "@/lib/landingContent";
import type { BlogPost } from "@/lib/marketingApi";

export function PageHero({
  eyebrow,
  title,
  text,
  locale,
  actions = true,
}: {
  eyebrow: string;
  title: string;
  text: string;
  locale: Locale;
  actions?: boolean;
}) {
  return (
    <section className={`${twPageHero} ${twSectionShell}`}>
      <div className={twPageHeroKicker}>
        <span className={twEyebrow}>{eyebrow}</span>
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
            ? "Entdecken Sie, wie Docelix Verkauf, die Registrierkasse, Einkauf, Inventar, Buchhaltung, Steuern und Automation verbindet."
            : "Explore how Docelix connects sales, the cash register, purchases, inventory, accounting, tax, and automation."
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
                <ProductVisual slug={feature.slug} locale={locale} priority={index < 2} />
              </div>
              <div className={twFeatureStoryContent}>
                <div className={twFeatureKicker}>
                  <span className={twStoryIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span className={twEyebrow}>{feature.eyebrow}</span>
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
  landing,
  guides = [],
}: {
  locale: Locale;
  feature: ReturnType<typeof getFeatures>[number];
  /** Search-intent content for the page's target query (lib/landingContent). */
  landing?: Landing;
  /** Published articles about this feature. */
  guides?: BlogPost[];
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
    feature.slug === "purchase-invoices"
      ? ["mail", "scan", "shield", "mobile"]
      : feature.slug === "mobile"
        ? ["scan", "check", "bell", "shield"]
        : ["file", "spark", "chart", "shield"];
  // Evidence is internal review metadata; only the unreleased mobile apps show it, as a note about launch.
  const launchNote = feature.slug === "mobile";
  return (
    <main>
      <PageHero
        locale={locale}
        eyebrow={feature.eyebrow}
        title={landing?.h1 ?? feature.headline}
        text={landing?.intro ?? feature.description}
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
              <h3>{item}</h3>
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
        {launchNote && (
          <div className={twEvidenceNote}>
            <span className={twEyebrow}>{de ? "Bis zum Start" : "Until launch"}</span>
            <p>{feature.evidence}</p>
          </div>
        )}
      </section>
      {landing ? <LandingSections landing={landing} locale={locale} guides={guides} /> : <GuideList locale={locale} guides={guides} />}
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
              <Icon name="arrow" size={17} />
            </Link>
          ))}
        </div>
      </section>
      <FaqSection locale={locale} items={landing?.faq ?? genericFaq(locale)} />
      <FinalCTA locale={locale} />
    </main>
  );
}

/** The questions every feature page shares; pages with search-intent content bring their own. */
function genericFaq(locale: Locale): ReadonlyArray<ReadonlyArray<string>> {
  const de = locale === "de";
  return de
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
}

export function FaqSection({ locale, items }: { locale: Locale; items: ReadonlyArray<ReadonlyArray<string>> }) {
  const de = locale === "de";
  return (
    <section className={`${twFaq} ${twSectionBlock} ${twSectionShell}`}>
      <div className={`${twSectionHeading} centered`}>
        <span className={twEyebrow}>FAQ</span>
        <h2>{de ? "Häufige Fragen" : "Common questions"}</h2>
      </div>
      <FaqAccordion items={items} />
    </section>
  );
}

