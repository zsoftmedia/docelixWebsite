export type PlanId = 'founder' | 'starter' | 'business' | 'professional' | 'accountant' | 'kassa';
export type BillingInterval = 'monthly' | 'yearly';

export type BillingPlan = {
  id: PlanId;
  name: string;
  kind: 'core' | 'promo' | 'partner';
  priceStatus: 'awaiting_approval' | 'approved';
  checkoutEnabled: boolean;
  monthlyPriceNet: number | null;
  yearlyPriceNet: number | null;
  currency: string;
  features: string[];
  limits: { seats: number | null; aiDocumentsPerMonth: number | null; registers: number };
  availableIntervals: BillingInterval[];
};
