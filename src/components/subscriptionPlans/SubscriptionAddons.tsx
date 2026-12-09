import type { ReactNode } from 'react';

export function SubscriptionAddons({ title, subtitle, note, children }: { title: string; subtitle: string; note: string; children: ReactNode }) {
  return (
    <section className="billing-overview" aria-label={title}>
      <div className="billing-section-heading">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <span>{note}</span>
      </div>
      <div className="billing-products">{children}</div>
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
    <article className="billing-product">
      <div className="billing-product__icon">{icon}</div>
      <h4>{title}</h4>
      <p className="billing-product__description">{description}</p>
      <div className="billing-product__price">
        <strong>{price}</strong>
        <span>{unit}</span>
      </div>
      <details className="billing-product__details">
        <summary>{detailsLabel}</summary>
        <p>{details}</p>
      </details>
      <div className="billing-product__action">{action}</div>
    </article>
  );
}
