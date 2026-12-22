import {
  twAudienceSymbol,
  twEyebrow,
  twSectionBlock,
  twSectionShell,
  twSolutionValue,
} from "@/styles/shared";
import {
  twSolutionShowcaseCard,
  twSolutionShowcaseCopy,
  twSolutionShowcaseImage,
  twSolutionsShowcase,
} from "@/styles/solutions";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCTA } from "@/components/FinalCTA";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageTemplates";
import { solutionData } from "@/lib/content";
import { solutionVisuals } from "@/lib/solutionVisuals";
import { ProductVisual } from "@/components/ProductVisual";
import { isLocale, locales, type Locale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { solutionIcon } from "@/lib/solutionIcons";

const solutionSlugs = ["quotations", "freelancers", "business-owners", "saas-online-sales", "austrian-invoicing", "tax-adviser-collaboration", "finance-teams"] as const;

export function generateStaticParams() { return locales.map((lang) => ({ lang })); }

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> { const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const de = params.lang === "de";
  return pageMetadata({ locale: params.lang, path: "/solutions", title: de ? "Lösungen für Freelancer:innen und KMU" : "Solutions for freelancers and SMEs", description: de ? "Entdecken Sie Docelix-Abläufe für Rechnungen, Zahlungserinnerungen, Stripe-Import, österreichische Rechnungen und Zusammenarbeit mit der Steuerberatung." : "Explore Docelix workflows for invoices, payment reminders, Stripe import, Austrian invoicing, and tax-adviser collaboration." });
}

export default async function SolutionsPage(props: { params: Promise<{ lang: string }> }) { const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  const locale: Locale = params.lang;
  const de = locale === "de";

  return <main>
    <PageHero locale={locale} eyebrow={de ? "Lösungen" : "Solutions"} title={de ? "Finanzabläufe, die Zeit für Ihr Geschäft schaffen." : "Finance workflows that make more time for your business."} text={de ? "Für Freelancer:innen, wachsende Unternehmen und Finanzteams: vom Angebot über Zahlungserinnerungen bis zur Zusammenarbeit mit der Steuerberatung." : "For freelancers, growing businesses, and finance teams: from the first quote and payment reminders to collaboration with a tax adviser."}/>
    <section className={`${twSolutionValue} ${twSectionShell} ${twSectionBlock}`}>
      <div><span className={twEyebrow}>{de ? "Passend zu Ihrem Geschäft" : "Built around your business"}</span><h2>{de ? "Wählen Sie den Ablauf, der heute am meisten Arbeit spart." : "Choose the workflow that saves you the most work today."}</h2></div>
      <div className={twSolutionsShowcase}>{solutionSlugs.map((slug, index) => {
        const [eyebrow, title, text] = solutionData[locale][slug];
        return <Link className={twSolutionShowcaseCard} href={`/${locale}/solutions/${slug}`} key={slug}><div className={twSolutionShowcaseImage} aria-hidden="true"><div className="solution-peek"><ProductVisual slug={solutionVisuals[slug].slug} coded={solutionVisuals[slug].coded} locale={locale} priority={index < 2}/></div><span className={twAudienceSymbol}><Icon name={solutionIcon(slug)} size={21}/></span></div><div className={twSolutionShowcaseCopy}><small className={twEyebrow}>{eyebrow}</small><h3>{title}</h3><p>{text}</p><span>{de ? "Lösung ansehen" : "Explore solution"}<Icon name="arrow" size={16}/></span></div></Link>;
      })}</div>
    </section>
    <FinalCTA locale={locale}/>
  </main>;
}
