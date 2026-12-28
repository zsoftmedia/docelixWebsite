import { twBillingProduct, twBillingProductPartIcon, twBillingProductPartPrice } from "@/styles/shared";
import { twBillingSeatLabel, twBillingSeatStepper, twBillingSeats } from "@/styles/UserSeatsCard";
import type { ReactNode } from 'react';

import { LuMinus, LuPlus, LuUsers } from 'react-icons/lu';

import type { BillingInterval } from './billingPlanTypes';

/** Original app seat selector; billing actions are supplied by the container. */
export function UserSeatsCard({
  text,
  inputId,
  included,
  extra,
  total,
  minimum,
  rate,
  baseCents,
  totalPeriod,
  interval,
  money,
  onChange,
  locked,
  busy,
  confirming,
  note,
  children,
}: {
  text: (key: string, values?: Record<string, unknown>) => string;
  inputId: string;
  included: number;
  extra: number;
  total: number;
  minimum: number;
  rate: number | null;
  baseCents: number;
  totalPeriod: number;
  interval: BillingInterval;
  money: (cents: number) => string;
  onChange: (total: number) => void;
  locked?: boolean;
  busy?: boolean;
  confirming?: boolean;
  note: string;
  children?: ReactNode;
}) {
  return (
    <article className={`${twBillingProduct} ${twBillingSeats}`}>
      <div className={twBillingProductPartIcon}>{LuUsers({ size: 21, strokeWidth: 1.6, 'aria-hidden': true })}</div>
      <h4>{text('title')}</h4>
      <p className="billing-product-part-description">{text('summary', { count: included })}</p>
      <label className={twBillingSeatLabel} htmlFor={inputId}>
        {text('totalUsers')}
      </label>
      <div className={twBillingSeatStepper}>
        <button type="button" aria-label={text('removeUser')} disabled={locked || total <= minimum || busy || confirming} onClick={() => onChange(total - 1)}>
          {LuMinus({ size: 15, 'aria-hidden': true })}
        </button>
        <input
          id={inputId}
          type="number"
          min={minimum}
          max={100}
          step={1}
          value={total}
          disabled={locked || confirming}
          inputMode="numeric"
          aria-invalid={!Number.isInteger(total) || total < minimum || total > 100 || undefined}
          aria-describedby={`${inputId}-breakdown`}
          onChange={(event) => onChange(Number(event.target.value))}
        />
        <button type="button" aria-label={text('addUser')} disabled={locked || total >= 100 || busy || confirming} onClick={() => onChange(total + 1)}>
          {LuPlus({ size: 15, 'aria-hidden': true })}
        </button>
      </div>
      <p id={`${inputId}-breakdown`} className="billing-seat-breakdown">{text('includedAndExtra', { included, extra })}</p>
      {/* Announces the new total after the stepper buttons change the seat count. */}
      <div className={twBillingProductPartPrice} aria-live="polite" aria-atomic="true">
        <strong>{rate == null ? text('notAvailable') : money(totalPeriod)}</strong>
        <span>{text(interval === 'yearly' ? 'perYear' : 'perMonth')}</span>
      </div>
      <p className="billing-seat-breakdown">{text('calculation', { base: money(baseCents), extra, unit: money((rate ?? 0) * (interval === 'yearly' ? 12 : 1)) })}</p>
      <p className="billing-seat-note">{note}</p>
      {children}
    </article>
  );
}
