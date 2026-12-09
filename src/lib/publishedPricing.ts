import type { SubscriptionCatalogue } from '../../../src/component/subscriptionPlans/SubscriptionPlansView';
import snapshot from './published-pricing.json';

/** Published app catalogue captured 2026-12-02. Update when app pricing changes. */
export const PUBLISHED_PRICING = snapshot as SubscriptionCatalogue;

export function getPublishedPricing(now = Date.now()): SubscriptionCatalogue {
  const promotion = PUBLISHED_PRICING.freeStartup;
  if (!promotion) return PUBLISHED_PRICING;
  const endsAt = promotion.endsAt ? Date.parse(promotion.endsAt) : null;
  return {
    ...PUBLISHED_PRICING,
    freeStartup: {
      ...promotion,
      active: promotion.active && (endsAt === null || (Number.isFinite(endsAt) && now < endsAt)),
    },
  };
}
