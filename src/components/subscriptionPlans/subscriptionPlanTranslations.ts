import type { BillingPlan } from './billingPlanTypes';

export type PlanTranslate = {
  (key: string, options?: Record<string, unknown>): string;
  (key: string, defaultValue: string): string;
};
type TFunction = PlanTranslate;

export const ADVISER_SHARING_FEATURE = 'sharing.adviser';

export const PLAN_FEATURE_LABELS: Array<[feature: string, fallback: string]> = [
  [ADVISER_SHARING_FEATURE, 'Share all your data with your accountant or tax adviser in one click. No registration required for your adviser.'],
  ['sales.invoices', 'Unlimited sales invoices'],
  ['sales.quotations', 'Quotations and digital signing'],
  ['sales.payments', 'Manual payment recording'],
  ['sales.customers', 'Customers'],
  ['catalog.items', 'Product catalogue'],
  ['documents.templates.advanced', 'Advanced invoice templates'],
  ['purchases.manual', 'Purchases and suppliers'],
  ['purchases.ai_capture', 'AI purchase document processing'],
  ['inventory.stock', 'Stock management'],
  ['banking.statement_import', 'Bank statement import'],
  ['banking.reconciliation', 'Bank reconciliation'],
  ['accounting.journals', 'General ledger and journals'],
  ['accounting.reports', 'Financial statements'],
  ['assets.management', 'Fixed assets and depreciation'],
  ['vehicles.logbook', 'Vehicle logbook'],
  ['tax.vat', 'VAT preparation'],
  ['integrations.finapi', 'Automatic bank connection (when available)'],
  ['pos.rksv', 'RKSV cash register'],
  ['mail.inbox', 'Mail inbox'],
  ['audit.activity_log', 'Activity log'],
  ['team.users', 'Team members and roles'],
];

const LABEL = new Map(PLAN_FEATURE_LABELS);

export function getPlanFeatures(plan: Pick<BillingPlan, 'id' | 'features'>): string[] {
  return plan.id === 'starter' ? plan.features.filter((feature) => feature !== 'team.users') : plan.features;
}

export const translatePlanName = (plan: Pick<BillingPlan, 'id' | 'name'>, t: TFunction) => t('subscriptionPlans.plan_names.' + plan.id, { defaultValue: plan.name });

export const translatePlanDescription = (plan: Pick<BillingPlan, 'id'>, t: TFunction) => t('subscriptionPlans.plan_descriptions.' + plan.id, { defaultValue: '' });

export const translatePlanFeature = (feature: string, t: TFunction) =>
  t('subscriptionPlans.feature_ids.' + feature.replace(/\./g, '_'), { defaultValue: LABEL.get(feature) ?? feature });

export function planLimitLines(plan: BillingPlan, t: TFunction): Array<{ icon: string; text: string }> {
  const { seats, aiDocumentsPerMonth, registers } = plan.limits;
  const lines: Array<{ icon: string; text: string }> = [];

  lines.push({
    icon: 'people',
    text:
      seats == null
        ? t('subscriptionPlans.limits.users_unlimited', 'Unlimited users')
        : t('subscriptionPlans.limits.users', { count: seats, defaultValue: seats === 1 ? '1 user (the owner)' : '{{count}} users incl. owner' }),
  });
  if (aiDocumentsPerMonth == null) lines.push({ icon: 'stars', text: t('subscriptionPlans.limits.ai_unlimited', 'Unlimited AI documents') });
  else if (aiDocumentsPerMonth > 0)
    lines.push({
      icon: 'stars',
      text:
        plan.id === 'starter'
          ? t('subscriptionPlans.limits.ai_extraction', {
              count: aiDocumentsPerMonth,
              defaultValue: 'Upload up to {{count}} invoices as images or PDFs per month. AI automatically extracts the key invoice details.',
            })
          : t('subscriptionPlans.limits.ai', { count: aiDocumentsPerMonth, defaultValue: '{{count}} AI invoice uploads / month' }),
    });
  if (registers > 0 && registers < 1000) {
    lines.push({
      icon: 'shop',
      text: t('subscriptionPlans.limits.registers', { count: registers, defaultValue: registers === 1 ? '1 cash register' : '{{count}} cash registers' }),
    });
  }

  return lines;
}
