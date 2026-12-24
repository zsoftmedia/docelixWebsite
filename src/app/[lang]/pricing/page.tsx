import type { Metadata } from 'next';

import s from '@/components/PricingPage.styles';
import { SubscriptionPlans } from '@/components/SubscriptionPlans';
import { pageMetadata } from '@/lib/seo';
import { isLocale } from '@/lib/site';

// Rendered per request like every page, so its scripts carry the CSP nonce (src/proxy.ts). Do not force-static:
// a cached page keeps an old nonce (or none) and the browser blocks all of its scripts.

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> { const params = await props.params;
  if (!isLocale(params.lang)) return {};
  const de = params.lang === 'de';
  return pageMetadata({
    locale: params.lang,
    path: '/pricing',
    title: de ? 'Preise und Funktionsvergleich' : 'Pricing and capability comparison',
    description: de
      ? 'Docelix Pakete, Preise, Limits und Funktionen transparent vergleichen: monatlich oder jährlich, mit den Funktionen jedes Pakets im Überblick.'
      : 'Compare Docelix plans, prices, limits, and features transparently: monthly or yearly billing, with the features of each plan side by side.',
  });
}

export default async function Page(props: { params: Promise<{ lang: string }> }) { const params = await props.params;
  if (!isLocale(params.lang)) return null;
  return <main className={s.subscriptionPage}><SubscriptionPlans locale={params.lang} /></main>;
}
