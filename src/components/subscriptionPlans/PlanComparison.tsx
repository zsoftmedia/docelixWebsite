import type { BillingInterval, BillingPlan } from "./billingPlanTypes";
import {
  type PlanTranslate,
  PLAN_FEATURE_LABELS,
  getPlanFeatures,
  translatePlanFeature,
  translatePlanName,
} from "./subscriptionPlanTranslations";
import { LuCheck, LuX } from "react-icons/lu";

// Every table cell: the site has no Tailwind reset, so borders need an explicit style.
const CELL =
  "border-0 border-b border-solid border-slate-200 px-4 py-3 text-start text-slate-700";

export function PlanComparison({
  plans,
  interval,
  t,
  locale,
}: {
  plans: BillingPlan[];
  interval: BillingInterval;
  t: PlanTranslate;
  locale: string;
}) {
  const features = PLAN_FEATURE_LABELS.map(([feature]) => feature).filter(
    (feature) => plans.some((plan) => getPlanFeatures(plan).includes(feature)),
  );
  const limit = (value: number | null) =>
    value == null
      ? t("subscriptionPlans.unlimited", "Unlimited")
      : String(value);
  const rows: Array<[string, (plan: BillingPlan) => string]> = [
    [
      t("subscriptionPlans.limits.users_row", "Users incl. owner"),
      (plan) => limit(plan.limits.seats),
    ],
    [
      t("subscriptionPlans.limits.ai_row", "AI documents / month"),
      (plan) => limit(plan.limits.aiDocumentsPerMonth),
    ],
    [
      t("subscriptionPlans.limits.registers_row", "Cash registers included"),
      (plan) =>
        plan.limits.registers > 0
          ? String(plan.limits.registers)
          : t("subscriptionPlans.addon", "Add-on"),
    ],
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-solid border-slate-200 bg-white">
      <header className="border-0 border-b border-solid border-slate-200 px-4 py-3">
        <h3 className="m-0 text-base font-semibold text-slate-900">{t("subscriptionPlans.compare_title")}</h3>
        <p className="mb-0 mt-1 text-sm text-slate-600">
          {t("subscriptionPlans.compare_subtitle")}
        </p>
      </header>
      <div
        className="overflow-x-auto"
        role="region"
        aria-label={t("subscriptionPlans.comparison_label")}
        tabIndex={0}
      >
        <table className="w-full min-w-[640px] border-collapse text-start text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className={`${CELL} font-semibold text-slate-900`}>
                {t("subscriptionPlans.feature")}
              </th>
              {plans.map((plan) => {
                const price =
                  interval === "monthly"
                    ? plan.monthlyPriceNet
                    : plan.yearlyPriceNet;
                return (
                  <th
                    key={plan.id}
                    className={`${CELL} font-semibold text-slate-900`}
                  >
                    {translatePlanName(plan, t)}
                    <small className="mt-1 block text-xs font-normal text-slate-600">
                      {price == null
                        ? t("billingExtras.ui.notAvailable")
                        : new Intl.NumberFormat(locale, {
                            style: "currency",
                            currency: plan.currency,
                          }).format(price)}
                      /
                      {t(
                        `subscriptionPlans.period_short.${interval === "monthly" ? "month" : "year"}`,
                      )}
                    </small>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, cell]) => (
              <tr key={label}>
                <th scope="row" className={`${CELL} font-medium`}>{label}</th>
                {plans.map((plan) => (
                  <td key={plan.id} className={CELL}>
                    {cell(plan)}
                  </td>
                ))}
              </tr>
            ))}
            {features.map((feature) => (
              <tr key={feature}>
                <th scope="row" className={`${CELL} font-medium`}>{translatePlanFeature(feature, t)}</th>
                {plans.map((plan) => (
                  <td key={plan.id} className={CELL}>
                    {getPlanFeatures(plan).includes(feature) ? (
                      <span
                        className="text-emerald-500"
                        aria-label={t("subscriptionPlans.included")}
                      >
                        <LuCheck size={16} />
                      </span>
                    ) : (
                      <span
                        className="text-red-500"
                        aria-label={t(
                          "subscriptionPlans.not_included",
                          "Not included",
                        )}
                      >
                        <LuX size={16} />
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
