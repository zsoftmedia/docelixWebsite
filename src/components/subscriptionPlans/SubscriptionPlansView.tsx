import type { Locale } from '@/lib/site';
import { twBillingProductPartAction } from "@/styles/shared";
import { twBillingButton } from "@/styles/SubscriptionPlansView";
import { type ReactNode, useState } from 'react';

import { offerLastDay } from '@/lib/freeStartupOffer';
import { eurosToCents, formatCents, formatMoney, formatPercent } from '@/lib/numbers';

import { PlanCard } from './PlanCard';
import { PlanComparison } from './PlanComparison';
import { SubscriptionAddonCard, SubscriptionAddons } from './SubscriptionAddons';
import { SubscriptionIcon } from './SubscriptionIcon';
import { SubscriptionOffer, SubscriptionPageLayout, SubscriptionPlanSection } from './SubscriptionPageLayout';
import s from './SubscriptionPlansView.styles';
import { UserSeatsCard } from './UserSeatsCard';
import type { BillingInterval, BillingPlan } from './billingPlanTypes';
import {
  ADVISER_SHARING_FEATURE,
  type PlanTranslate,
  getPlanFeatures,
  planLimitLines,
  translatePlanDescription,
  translatePlanFeature,
  translatePlanName,
} from './subscriptionPlanTranslations';

export type SubscriptionCatalogue = {
  plans: BillingPlan[];
  freeStartup?: { active: boolean; endsAt: string | null; planId: string };
  kassaAddon?: { currency: string; registerCents: { monthly: number }; setupCents: number };
};
type SubscriptionCardState = {
  action?: ReactNode;
  current?: boolean;
  focused?: boolean;
  discount?: { priceNet: number; discountedNet: number; percentOff: number; duration: 'once' | 'recurring' };
};

/** The subscription page used by both the signed-in app and the website.
 * Account containers provide authenticated actions and billing data; the page
 * owns all plan presentation, ordering, prices, controls and comparison state.
 */
export function SubscriptionPlansView({
  catalogue,
  interval,
  onIntervalChange,
  locale: language,
  t,
  planHref,
  contactHref,
  cardState,
  beforeBilling,
  planNotices,
  additionalActions,
  renderBilling,
  extraUserMonthlyCents,
}: {
  catalogue: SubscriptionCatalogue;
  interval: BillingInterval;
  onIntervalChange: (interval: BillingInterval) => void;
  locale: Locale;
  t: PlanTranslate;
  planHref?: (plan: BillingPlan, interval: BillingInterval, users?: number) => string;
  contactHref: string;
  cardState?: (plan: BillingPlan) => SubscriptionCardState;
  beforeBilling?: ReactNode;
  planNotices?: ReactNode;
  additionalActions?: ReactNode;
  renderBilling?: (children: ReactNode) => ReactNode;
  extraUserMonthlyCents?: number;
}) {
  const [comparison, setComparison] = useState(false);
  const [users, setUsers] = useState(1);
  const core = catalogue.plans.filter((plan) => plan.kind === 'core').map((plan) => ({ ...plan, features: getPlanFeatures(plan) }));
  const ui = (key: string, values?: Record<string, unknown>) => t(`billingExtras.ui.${key}`, values);
  // Plan prices arrive from the backend in euros; add-ons in cents. Both render the same way:
  // whole amounts without ",00" (15 €), others with two decimals (12,50 €).
  const money = (amount: number, currency = 'EUR') => formatMoney(amount, language, { currency, fraction: 'auto' });
  const period = t(`subscriptionPlans.period.${interval === 'monthly' ? 'month' : 'year'}`);
  const plans = (
    <>
      {planNotices}
      <SubscriptionPlanSection
        title={ui('plansHeading')}
        subtitle={ui('plansSubtitle')}
        interval={interval}
        onIntervalChange={onIntervalChange}
        intervalLabel={t('subscriptionPlans.billing_interval_label')}
        yearlyLabel={t('subscriptionPlans.annual_billing')}
        monthlyLabel={t('subscriptionPlans.monthly_billing')}
        label={t('subscriptionPlans.plans_label')}
      >
        {core.map((plan, index) => {
          const previous = plan.id === 'kassa' ? null : core[index - 1];
          const addedFeatures = previous ? plan.features.filter((feature) => !previous.features.includes(feature)) : plan.features;
          // The AI scan allowance already explains invoice capture above the feature list.
          const features = addedFeatures.filter((feature) => feature !== 'purchases.ai_capture' || plan.limits.aiDocumentsPerMonth === 0);
          const amount = interval === 'monthly' ? plan.monthlyPriceNet : plan.yearlyPriceNet;
          const state = cardState?.(plan);
          const discount = state?.discount;
          return (
            <PlanCard
              key={plan.id}
              name={translatePlanName(plan, t)}
              description={translatePlanDescription(plan, t)}
              badge={plan.id === 'business' ? t('subscriptionPlans.most_popular') : undefined}
              current={state?.current ? t('subscriptionPlans.current_plan') : undefined}
              focused={state?.focused}
              price={
                <>
                  {discount && (
                    <p className={s.discount}>
                      <s>{money(discount.priceNet, plan.currency)}</s>
                      <span>{t('subscriptionPlans.discount_off', { percent: formatPercent(discount.percentOff, language) })}</span>
                      {t(discount.duration === 'once' ? 'subscriptionPlans.discount_once_note' : 'subscriptionPlans.discount_recurring_note')}
                    </p>
                  )}
                  <div>
                    <strong>{amount == null ? ui('notAvailable') : money(discount ? discount.discountedNet : amount, plan.currency)}</strong>
                    {amount != null && <small> /{period}</small>}
                  </div>
                </>
              }
              action={
                state?.action ?? (
                  <a href={amount == null ? contactHref : planHref?.(plan, interval) || contactHref}>
                    {amount == null ? t('subscriptionPlans.available_soon', 'Available soon') : t('subscriptionPlans.choose_plan', { plan: translatePlanName(plan, t) })}
                  </a>
                )
              }
              limits={planLimitLines(plan, t)}
              lead={previous ? t('subscriptionPlans.everything_in', { plan: translatePlanName(previous, t), defaultValue: 'Everything in {{plan}}, plus:' }) : undefined}
              features={features.map((feature) => translatePlanFeature(feature, t))}
            />
          );
        })}
      </SubscriptionPlanSection>
      <div className={s.actions}>
        <button type="button" aria-expanded={comparison} onClick={() => setComparison((value) => !value)}>
          {t('subscriptionPlans.compare_plans')} <span aria-hidden="true">{comparison ? '⌃' : '⌄'}</span>
        </button>
        {additionalActions}
        <p>
          <SubscriptionIcon name="lock" /> {t('subscriptionPlans.stripe_footer')}
        </p>
      </div>
      {comparison && <PlanComparison plans={core} interval={interval} t={t} locale={language} />}
    </>
  );
  const startup = catalogue.freeStartup?.active ? catalogue.plans.find((plan) => plan.id === catalogue.freeStartup?.planId) : undefined;
  const end = catalogue.freeStartup?.endsAt;
  const freeEnd = end ? offerLastDay(end, language) : '';
  const publicBilling = (
    <>
      {startup && (
        <SubscriptionOffer
          name={translatePlanName(startup, t)}
          eyebrow={t('billingExtras.freeTitle')}
          until={ui('freeUntil', { date: freeEnd })}
          summary={[ui('freeSummary'), startup.features.includes(ADVISER_SHARING_FEATURE) ? translatePlanFeature(ADVISER_SHARING_FEATURE, t) : null].filter(Boolean).join(' ')}
          price={startup.monthlyPriceNet == null ? ui('notAvailable') : money(startup.monthlyPriceNet, startup.currency)}
          priceLabel={ui('subscriptionFee')}
          setupTitle={ui('kassaSetupTitle')}
          setupBody={ui('kassaSetupBody')}
          setupNote={ui('kassaSetupNote')}
          setupAction={ui('kassaSetupAction')}
          contactHref={contactHref}
          footer={ui('noAutoCharge')}
        />
      )}
      {plans}
      <SubscriptionAddons title={ui('addons')} subtitle={ui('addonsSubtitle')} note={ui('pricesExcludeVat')}>
        {(['extra_user', 'register', 'guided_setup'] as const).map((id) => {
          const cents = id === 'extra_user' ? extraUserMonthlyCents : id === 'register' ? catalogue.kassaAddon?.registerCents.monthly : catalogue.kassaAddon?.setupCents;
          if (id === 'extra_user' && startup) {
            const included = startup.limits.seats ?? 1;
            const total = Math.max(included, users);
            const extra = Math.max(0, total - included);
            const baseCents = eurosToCents(startup.monthlyPriceNet ?? 0);
            const text = (key: string, values?: Record<string, unknown>) => t(`billingExtras.seats.${key}`, values);
            const valid = Number.isInteger(total) && total >= included && total <= 100;
            return (
              <UserSeatsCard
                key={id}
                text={text}
                inputId="public-subscription-users"
                included={included}
                extra={extra}
                total={total}
                minimum={included}
                rate={extraUserMonthlyCents ?? null}
                baseCents={baseCents}
                totalPeriod={baseCents + extra * (extraUserMonthlyCents ?? 0)}
                interval="monthly"
                money={(cents) => formatCents(cents, language, { currency: startup.currency, fraction: 'auto' })}
                onChange={setUsers}
                note={text('freeExpiry')}
              >
                <div className={twBillingProductPartAction}>
                  <a className={twBillingButton} aria-disabled={!valid} href={valid ? planHref?.(startup, 'monthly', total) || contactHref : undefined}>
                    {t('subscriptionPlans.choose_plan', { plan: translatePlanName(startup, t) })}
                  </a>
                </div>
              </UserSeatsCard>
            );
          }
          return (
            <SubscriptionAddonCard
              key={id}
              icon={<SubscriptionIcon name={id === 'extra_user' ? 'people' : id === 'register' ? 'shop' : 'headphones'} />}
              title={ui(`${id}Title`)}
              description={ui(`${id}Summary`)}
              price={cents == null ? ui('notAvailable') : money(cents / 100, id === 'extra_user' ? 'EUR' : catalogue.kassaAddon?.currency)}
              unit={ui(id === 'guided_setup' ? 'oneTime' : `${id}Unit`)}
              detailsLabel={ui('details')}
              details={t(`billingExtras.${id}Description`)}
              action={
                startup && id === 'register' ? (
                  <span className={s.included}>✓ {ui('includedInFree')}</span>
                ) : (
                  <a href={id === 'guided_setup' ? contactHref : startup && planHref ? planHref(startup, 'monthly') : contactHref}>
                    {id === 'guided_setup' ? ui('kassaSetupAction') : ui(`${id}Action`)} ↗
                  </a>
                )
              }
            />
          );
        })}
      </SubscriptionAddons>
      <div className={s.terms}>
        <p>{ui(startup ? 'extrasAfterFree' : 'paymentReview')}</p>
        <details>
          <summary>{ui('billingDetails')}</summary>
          <p>{ui('seatPolicy')}</p>
          <p>{ui('registerPolicy')}</p>
          <p>{t('billingExtras.kassaOnly')}</p>
          <p>{t('billingExtras.tax')}</p>
          <p>{t('billingExtras.cancellation')}</p>
        </details>
      </div>
    </>
  );
  return (
    <SubscriptionPageLayout title={ui('pageTitle')} subtitle={ui('pageSubtitle')} label={t('subscriptionPlans.region_label')}>
      {beforeBilling}
      {renderBilling ? renderBilling(plans) : publicBilling}
    </SubscriptionPageLayout>
  );
}
