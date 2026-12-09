import type { Metadata } from "next";

import { IntegrationsPage } from "@/components/IntegrationsPage";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const de = params.lang === "de";
  if (!isLocale(params.lang)) return {};
  return pageMetadata({
    locale: params.lang,
    path: "/integrations",
    title: de ? "Integrationen für Zahlungen, E-Mail und Finanzen" : "Payment, email, and finance integrations",
    description: de
      ? "Verbinden Sie Docelix mit Stripe, Gmail, Microsoft 365 und weiteren Zahlungs-, E-Mail-, Finanz- und Fiskalsystemen."
      : "Connect Docelix with Stripe, Gmail, Microsoft 365, and additional payment, email, financial, and fiscal systems.",
  });
}

export default function Page({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) return null;
  return <IntegrationsPage locale={params.lang}/>;
}
