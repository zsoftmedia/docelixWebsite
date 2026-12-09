import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLocale(params.lang)) return {};
  const de = params.lang === "de";
  return pageMetadata({ locale: params.lang, title: de ? "Rechnungssoftware für KMU in Österreich | Docelix" : "Invoicing software for Austrian SMEs | Docelix", description: de ? "Docelix hilft KMU und Selbstständigen in Österreich, Angebote und Rechnungen zu erstellen, Belege zu verarbeiten und Zahlungen im Blick zu behalten." : "Docelix helps Austrian SMEs and freelancers create quotes and invoices, process documents, and keep payments in view." });
}

export default function Page({ params }: { params: { lang: string } }) { if (!isLocale(params.lang)) return null; return <HomePage locale={params.lang}/>; }
