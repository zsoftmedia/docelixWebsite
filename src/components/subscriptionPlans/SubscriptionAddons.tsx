import {
  twBillingOverview,
  twBillingProduct,
  twBillingProductPartAction,
  twBillingProductPartIcon,
  twBillingProductPartPrice,
} from "@/styles/shared";
import {
  twBillingProductPartDetails,
  twBillingProducts,
  twBillingSectionHeading,
} from "@/styles/SubscriptionAddons";
import type { ReactNode } from 'react';

export function SubscriptionAddons({ title, subtitle, note, children }: { title: string; subtitle: string; note: string; children: ReactNode }) {
  return (
    <section className={twBillingOverview} aria-label={title}>
      <div className={twBillingSectionHeading}>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <span>{note}</span>
      </div>
      <div className={twBillingProducts}>{children}</div>
    </section>
  );
}
export function SubscriptionAddonCard({
  icon,
  title,
  description,
  price,
  unit,
  detailsLabel,
  details,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  price: string;
  unit: string;
  detailsLabel: string;
  details: string;
  action: ReactNode;
}) {
  return (
    <article className={twBillingProduct}>
      <div className={twBillingProductPartIcon}>{icon}</div>
      <h4>{title}</h4>
      <p className="billing-product-part-description">{description}</p>
      <div className={twBillingProductPartPrice}>
        <strong>{price}</strong>
        <span>{unit}</span>
      </div>
      <details className={twBillingProductPartDetails}>
        <summary>{detailsLabel}</summary>
        <p>{details}</p>
      </details>
      <div className={twBillingProductPartAction}>{action}</div>
    </article>
  );
}
