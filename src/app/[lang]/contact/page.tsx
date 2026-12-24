import { twSectionShell } from "@/styles/shared";
import { twContactForm } from "@/styles/contact";
import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageTemplates";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> { const params = await props.params; if (!isLocale(params.lang)) return {}; const de=params.lang==="de"; return pageMetadata({ locale: params.lang, path: "/contact", title: de?"Docelix kontaktieren":"Contact Docelix", description: de?"Kontakt zu Docelix für Produktfragen, Einführung und Zusammenarbeit: Schreiben Sie uns, wir melden uns mit einer persönlichen Antwort.":"Contact Docelix about the product, onboarding, and collaboration: send us a message and we reply personally." }); }
export default async function Page(props: { params: Promise<{ lang: string }> }) { const params = await props.params; if (!isLocale(params.lang)) return null; const de=params.lang==="de"; return <main><PageHero locale={params.lang} actions={false} eyebrow={de?"Kontakt":"Contact"} title={de?"Wie können wir helfen?":"How can we help?"} text={de?"Schreiben Sie uns zu Produkt, Einführung oder Zusammenarbeit.":"Write to us about the product, onboarding, or collaboration."}/><section className={`${twContactForm} ${twSectionShell}`}><LeadForm locale={params.lang} compact/></section></main>; }
