'use client';

import { useEffect, useMemo, useState } from 'react';

import { EXTRA_USER_MONTHLY_CENTS } from '@/lib/pricing';
import { PUBLISHED_PRICING, getPublishedPricing } from '@/lib/publishedPricing';
import { appRegisterUrl, type Locale } from '@/lib/site';

import { SubscriptionPlansView } from './subscriptionPlans/SubscriptionPlansView';
import type { BillingInterval } from './subscriptionPlans/billingPlanTypes';
import deTranslations from './subscriptionPlans/i18n/de.json';
import en from './subscriptionPlans/i18n/en.json';

function translator(locale: Locale) {
  const resource = locale === 'de' ? deTranslations : en;
  return (key: string, options?: string | Record<string, unknown>): string => {
    const values = typeof options === 'object' ? options : {};
    const lookup = (path: string): unknown =>
      path.split('.').reduce<unknown>((node, part) => (node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined), resource);
    const plural = typeof values.count === 'number' ? lookup(`${key}_${values.count === 1 ? 'one' : 'other'}`) : undefined;
    const value = plural ?? lookup(key);
    const fallback = typeof options === 'string' ? options : values.defaultValue;
    const text = typeof value === 'string' ? value : typeof fallback === 'string' ? fallback : key;
    return text.replace(/{{\s*(\w+)\s*}}/g, (_, name: string) => String(values[name] ?? ''));
  };
}

export function SubscriptionPlans({ locale }: { locale: Locale }) {
  const t = useMemo(() => translator(locale), [locale]);
  const [interval, setInterval] = useState<BillingInterval>('yearly');
  const [catalogue, setCatalogue] = useState(PUBLISHED_PRICING);
  useEffect(() => {
    // Prices are already rendered. Only the promotion's expiry needs a clock.
    let timer: number | undefined;
    const refreshPromotion = () => {
      setCatalogue(getPublishedPricing());
      const endsAt = PUBLISHED_PRICING.freeStartup?.endsAt;
      const remaining = endsAt ? Date.parse(endsAt) - Date.now() : 0;
      if (remaining > 0) timer = window.setTimeout(refreshPromotion, Math.min(remaining, 2147483647));
    };
    refreshPromotion();
    return () => window.clearTimeout(timer);
  }, []);
  // New visitors pick a plan to sign up, so the plan buttons open the sign-up form, not sign-in.
  const planHref = () => appRegisterUrl;
  return (
    <SubscriptionPlansView
      catalogue={catalogue}
      interval={interval}
      onIntervalChange={setInterval}
      locale={locale === 'de' ? 'de-AT' : 'en-GB'}
      t={t}
      planHref={planHref}
      contactHref={`/${locale}/contact`}
      extraUserMonthlyCents={EXTRA_USER_MONTHLY_CENTS}
    />
  );
}
