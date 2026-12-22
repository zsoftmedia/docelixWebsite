import type { Metadata } from "next";
import { FeatureOverview } from "@/components/PageTemplates";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> { const params = await props.params; if (!isLocale(params.lang)) return {}; const de=params.lang==="de"; return pageMetadata({ locale: params.lang, path: "/features", title: de?"Funktionen für Rechnungen, Banking und Steuern":"Invoicing, banking, and tax features", description: de?"Alle Docelix Funktionen mit transparentem Status für E-Invoicing, Banking, Buchhaltung, Belege, Zahlungen, Steuern und Mobile.":"All Docelix capabilities with transparent status for e-invoicing, banking, bookkeeping, documents, payments, tax, and mobile." }); }
export default async function Page(props: { params: Promise<{ lang: string }> }) { const params = await props.params; if (!isLocale(params.lang)) return null; return <FeatureOverview locale={params.lang}/>; }
