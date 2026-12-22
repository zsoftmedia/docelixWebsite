import { twEyebrow, twSectionShell } from "@/styles/shared";
import { twFormCard, twFormIntro, twFormLayout, twFormPage } from "@/styles/demo";
import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Icon } from "@/components/Icon";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> { const params = await props.params; if (!isLocale(params.lang)) return {}; const de=params.lang==="de"; return pageMetadata({ locale: params.lang, path: "/demo", title: de?"Persönliche Docelix Demo anfragen":"Request a personal Docelix demo", description: de?"Docelix in einer persönlichen Demo anhand Ihrer Rechnungs- und Finanzabläufe kennenlernen.":"Explore Docelix in a personal demo focused on your invoicing and finance workflows." }); }

export default async function Page(props: { params: Promise<{ lang: string }> }) { const params = await props.params;
  if (!isLocale(params.lang)) return null; const locale = params.lang, de = locale === "de";
  return <main className={twFormPage}><section className={`${twFormLayout} ${twSectionShell}`}><div className={twFormIntro}><span className={twEyebrow}>{de ? "Persönliche Demo" : "Personal demo"}</span><h1>{de ? "Lassen Sie uns über Ihre Abläufe sprechen." : "Let’s talk about the way you work."}</h1><p>{de ? "In 30 Minuten zeigen wir Ihnen die relevanten Docelix-Bereiche anhand eines sicheren Demo-Workspaces." : "In 30 minutes, we’ll show you the relevant parts of Docelix in a secure demo workspace."}</p><ul>{(de ? ["Auf Ihre Prozesse zugeschnitten", "Keine echten Kundendaten notwendig", "Klare Antworten zu Paket und Einrichtung"] : ["Focused on your workflows", "No real customer data needed", "Clear answers on plan and setup"]).map(x => <li key={x}><span><Icon name="check" size={17}/></span>{x}</li>)}</ul><blockquote><p>“{de ? "Ein gutes System automatisiert nicht blind. Es macht die richtigen Entscheidungen leichter." : "A good system doesn’t automate blindly. It makes the right decisions easier."}”</p><small>Docelix product principle</small></blockquote></div><div className={twFormCard}><div><span>{de ? "DEMO ANFRAGEN" : "REQUEST A DEMO"}</span><h2>{de ? "Erzählen Sie uns kurz von Ihrem Team." : "Tell us briefly about your team."}</h2></div><LeadForm locale={locale}/></div></section></main>;
}
