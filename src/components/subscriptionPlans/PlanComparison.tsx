import type { BillingInterval, BillingPlan } from './billingPlanTypes';
import { type PlanTranslate, PLAN_FEATURE_LABELS, getPlanFeatures, translatePlanFeature, translatePlanName } from './subscriptionPlanTranslations';
import s from './PlanComparison.module.css';

export function PlanComparison({ plans, interval, t, locale }: { plans: BillingPlan[]; interval: BillingInterval; t: PlanTranslate; locale: string }) {
  const features = PLAN_FEATURE_LABELS.map(([feature]) => feature).filter(feature => plans.some(plan => getPlanFeatures(plan).includes(feature)));
  const limit = (value: number | null) => value == null ? t('subscriptionPlans.unlimited', 'Unlimited') : String(value);
  const rows: Array<[string, (plan: BillingPlan) => string]> = [
    [t('subscriptionPlans.limits.users_row', 'Users incl. owner'), plan => limit(plan.limits.seats)],
    [t('subscriptionPlans.limits.ai_row', 'AI documents / month'), plan => limit(plan.limits.aiDocumentsPerMonth)],
    [t('subscriptionPlans.limits.registers_row', 'Cash registers included'), plan => plan.limits.registers > 0 ? String(plan.limits.registers) : t('subscriptionPlans.addon', 'Add-on')],
  ];
  return <section className={s.card}>
    <header><h3>{t('subscriptionPlans.compare_title')}</h3><p>{t('subscriptionPlans.compare_subtitle')}</p></header>
    <div className={s.scroll} role="region" aria-label={t('subscriptionPlans.comparison_label')} tabIndex={0}>
      <table><thead><tr><th>{t('subscriptionPlans.feature')}</th>{plans.map(plan => {
        const price = interval === 'monthly' ? plan.monthlyPriceNet : plan.yearlyPriceNet;
        return <th key={plan.id}>{translatePlanName(plan, t)}<small>{price == null ? '—' : new Intl.NumberFormat(locale, { style:'currency', currency:plan.currency }).format(price)}/{t(`subscriptionPlans.period_short.${interval === 'monthly' ? 'month' : 'year'}`)}</small></th>;
      })}</tr></thead><tbody>
        {rows.map(([label, cell]) => <tr key={label}><th scope="row">{label}</th>{plans.map(plan => <td key={plan.id}>{cell(plan)}</td>)}</tr>)}
        {features.map(feature => <tr key={feature}><th scope="row">{translatePlanFeature(feature,t)}</th>{plans.map(plan => <td key={plan.id}>{getPlanFeatures(plan).includes(feature) ? <span className={s.check} aria-label={t('subscriptionPlans.included')}>✓</span> : <span aria-label={t('subscriptionPlans.not_included','Not included')}>—</span>}</td>)}</tr>)}
      </tbody></table>
    </div>
  </section>;
}
