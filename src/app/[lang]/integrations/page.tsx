import type { Metadata } from "next";

import { IntegrationsPage } from "@/components/IntegrationsPage";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> { const params = await props.params;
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

export default async function Page(props: { params: Promise<{ lang: string }> }) { const params = await props.params;
  if (!isLocale(params.lang)) return null;
  return <IntegrationsPage locale={params.lang}/>;
}
