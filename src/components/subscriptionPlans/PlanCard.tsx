import type { ReactNode } from 'react';

import s from './PlanCard.module.css';
import { SubscriptionIcon } from './SubscriptionIcon';

/** Shared presentation for app billing and the public pricing catalogue. */
export function PlanCard({
  name,
  description,
  price,
  action,
  limits,
  features,
  lead,
  badge,
  current,
  focused,
}: {
  name: string;
  description: string;
  price: ReactNode;
  action: ReactNode;
  limits: Array<string | { icon: string; text: string }>;
  features: string[];
  lead?: string;
  badge?: string;
  current?: string;
  focused?: boolean;
}) {
  return (
    <article aria-label={name} className={`${s.card} ${badge ? s.highlighted : ''} ${focused ? s.focused : ''}`}>
      {badge && <span className={s.badge}>{badge}</span>}
      <div className={s.heading}>
        <h3>{name}</h3>
        {current && <span className={s.current}>{current}</span>}
      </div>
      <p className={s.description}>{description}</p>
      <div className={s.price}>{price}</div>
      <div className={s.action}>{action}</div>
      <ul className={s.limits}>
        {limits.map((line) => {
          const text = typeof line === 'string' ? line : line.text;
          return (
            <li key={text}>
              <SubscriptionIcon name={typeof line === 'string' ? 'people' : line.icon} />
              {text}
            </li>
          );
        })}
      </ul>
      <div className={s.features}>
        {lead && <p>{lead}</p>}
        <ul>
          {features.map((feature) => (
            <li key={feature}>
              <SubscriptionIcon name="check" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
