/** Subscription pricing from the Docelix API plus the published extra-user rates, excluding VAT. */
export type BillingInterval = 'monthly' | 'yearly';
export type PricingPlanId = 'starter' | 'business' | 'professional' | 'kassa' | 'founder' | 'accountant';
export type CompanyPlanId = Exclude<PricingPlanId, 'accountant'>;
export const EXTRA_USER_MONTHLY_CENTS = 500;
export const EXTRA_USER_YEARLY_CENTS = 6000;
export type ApiPlan = {
  id: string;
  monthlyPriceNet: number | null;
  yearlyPriceNet: number | null;
  currency: string;
  limits?: { seats: number | null };
};
// Older public API versions omit seat limits. These approved allowances apply
// until that endpoint exposes limits.seats; API allowances take precedence.
const LEGACY_INCLUDED_USERS: Partial<Record<string, number>> = { starter: 1, business: 3, professional: 5, kassa: 1, founder: 1 };
/** Never substitute a marketing base price when the backend omits a rate. */
export function apiSubscriptionPrice(plan: ApiPlan | undefined, totalUsers: number, interval: BillingInterval) {
  if (!plan || plan.currency?.toUpperCase() !== 'EUR') return null;
  const amount = interval === 'yearly' ? plan.yearlyPriceNet : plan.monthlyPriceNet;
  const includedUsers = plan.limits ? plan.limits.seats : LEGACY_INCLUDED_USERS[plan.id];
  if (
    typeof amount !== 'number' ||
    !Number.isFinite(amount) ||
    amount < 0 ||
    typeof includedUsers !== 'number' ||
    !Number.isInteger(includedUsers) ||
    includedUsers < 1
  )
    return null;
  if (!Number.isInteger(totalUsers) || totalUsers < 1 || totalUsers > 100) return null;
  const users = Math.max(totalUsers, includedUsers);
  const extraUsers = users - includedUsers;
  const extraUserUnitCents = interval === 'yearly' ? EXTRA_USER_YEARLY_CENTS : EXTRA_USER_MONTHLY_CENTS;
  const baseCents = Math.round(amount * 100);
  return {
    users,
    includedUsers,
    extraUsers,
    extraUserUnitCents,
    baseCents,
    extraUserCents: extraUsers * extraUserUnitCents,
    totalCents: baseCents + extraUsers * extraUserUnitCents,
  };
}
