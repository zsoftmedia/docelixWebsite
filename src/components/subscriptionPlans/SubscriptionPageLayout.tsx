import { twBillingOverview } from "@/styles/shared";
import {
  twBillingCurrent,
  twBillingCurrentPartFooter,
  twBillingCurrentPartMain,
  twBillingCurrentPartName,
  twBillingCurrentPartPrice,
  twBillingCurrentPartSetup,
  twBillingEyebrow,
  twBillingSetupLink,
} from "@/styles/SubscriptionPageLayout";
import type { ReactNode } from 'react';

import s from './SubscriptionPageLayout.styles';
import type { BillingInterval } from './billingPlanTypes';

export function SubscriptionPageLayout({ title, subtitle, label, children }: { title: string; subtitle: string; label: string; children: ReactNode }) {
  return (
    <section className={s.page} aria-label={label}>
      <header className={s.header}>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </header>
      {children}
    </section>
  );
}
export function SubscriptionPlanSection({
  title,
  subtitle,
  interval,
  onIntervalChange,
  intervalLabel,
  yearlyLabel,
  monthlyLabel,
  label,
  children,
}: {
  title: string;
  subtitle: string;
  interval: BillingInterval;
  onIntervalChange: (interval: BillingInterval) => void;
  intervalLabel: string;
  yearlyLabel: string;
  monthlyLabel: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <>
      <div className={s.toolbar}>
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className={s.cycle} role="group" aria-label={intervalLabel}>
          {(['yearly', 'monthly'] as const).map((value) => (
            <button key={value} type="button" aria-pressed={interval === value} onClick={() => onIntervalChange(value)}>
              {value === 'yearly' ? yearlyLabel : monthlyLabel}
            </button>
          ))}
        </div>
      </div>
      <div className={s.grid} aria-label={label}>
        {children}
      </div>
    </>
  );
}
export function SubscriptionOffer({
  name,
  eyebrow,
  until,
  summary,
  price,
  priceLabel,
  setupTitle,
  setupBody,
  setupNote,
  setupAction,
  contactHref,
  footer,
}: {
  name: string;
  eyebrow: string;
  until: string;
  summary: string;
  price: string;
  priceLabel: string;
  setupTitle: string;
  setupBody: string;
  setupNote: string;
  setupAction: string;
  contactHref: string;
  footer: string;
}) {
  return (
    <section className={twBillingOverview} aria-label={name}>
      <div className={twBillingCurrent}>
        <div className={twBillingCurrentPartMain}>
          <span className={twBillingEyebrow}>{eyebrow}</span>
          <div className={twBillingCurrentPartName}>
            <h3>{name}</h3>
          </div>
          <p className="billing-current-part-until">{until}</p>
          <p className="billing-muted">{summary}</p>
        </div>
        <div className={twBillingCurrentPartPrice}>
          <strong>{price}</strong>
          <span>{priceLabel}</span>
        </div>
        <div className={twBillingCurrentPartSetup}>
          <div>
            <h4>{setupTitle}</h4>
            <p>{setupBody}</p>
            <small>{setupNote}</small>
          </div>
          <a className={twBillingSetupLink} href={contactHref}>
            {setupAction} ↗
          </a>
        </div>
        <div className={twBillingCurrentPartFooter}>
          ✓ <span>{footer}</span>
        </div>
      </div>
    </section>
  );
}
