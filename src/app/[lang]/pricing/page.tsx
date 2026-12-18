import type { Metadata } from 'next';

import s from '@/components/PricingPage.module.css';
import { SubscriptionPlans } from '@/components/SubscriptionPlans';
import { pageMetadata } from '@/lib/seo';
import { isLocale } from '@/lib/site';

// Rendered per request like every page, so its scripts carry the CSP nonce (src/middleware.ts). Do not force-static:
// a cached page keeps an old nonce (or none) and the browser blocks all of its scripts.

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLocale(params.lang)) return {};
  const de = params.lang === 'de';
  return pageMetadata({
    locale: params.lang,
    path: '/pricing',
    title: de ? 'Preise und Funktionsvergleich' : 'Pricing and capability comparison',
    description: de
      ? 'Docelix Pakete, Limits, Abhängigkeiten und Verfügbarkeitsstatus transparent vergleichen.'
      : 'Compare Docelix plans, limits, dependencies, and availability status transparently.',
  });
}

export default function Page({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) return null;
  return <main className={s.subscriptionPage}><SubscriptionPlans locale={params.lang} /></main>;
}
