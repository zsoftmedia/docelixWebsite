import Link from 'next/link';

import { getFeature } from '@/lib/content';
import type { Locale } from '@/lib/site';
import { toolkitContent } from '@/lib/toolkitContent';

import { AvailabilityBadge } from './AvailabilityBadge';
import { Icon, type IconName } from './Icon';
import s from './ToolkitSection.module.css';

const exampleQuote = { consulting: 780, workshop: 260, total: 1248 };
const examplePayments = [
  { number: 'INV-2048', amount: 1248, status: 'paid' },
  { number: 'INV-2046', amount: 890, status: 'overdue' },
] as const;
const exampleTransactions = [
  { name: 'North Studio GmbH', amount: 1248, status: 'matched' },
  { name: 'rent', amount: -650, status: 'needsAccount' },
  { name: 'Alpen Works', amount: 2180, status: 'matched' },
] as const;

export function ToolkitSection({ locale }: { locale: Locale }) {
  const c = toolkitContent[locale],
    p = c.preview;
  const money = (amount: number, cents = false) =>
    new Intl.NumberFormat(locale === 'de' ? 'de-AT' : 'en-IE', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: cents ? 2 : 0,
      maximumFractionDigits: cents ? 2 : 0,
    }).format(amount);
  const href = (slug: string) => `/${locale}/features/${slug}`;
  const badge = (slug: string) => <AvailabilityBadge locale={locale} status={getFeature(locale, slug)?.availability || 'in-development'} />;
  const icon = (name: IconName) => (
    <span className={s.icon}>
      <Icon name={name} size={21} />
    </span>
  );
  return (
    <section id="features" className={s.section} aria-labelledby="toolkit-title">
      <header className={s.heading}>
        <span>{c.eyebrow}</span>
        <h2 id="toolkit-title">{c.title}</h2>
        <p>{c.intro}</p>
      </header>
      <div className={s.grid}>
        <article className={`${s.card} ${s.quotes}`}>
          <div className={s.top}>
            {icon('file')}
            {badge('documents')}
          </div>
          <div className={s.quoteBody}>
            <div className={s.quoteCopy}>
              <h3>{c.quotes.title}</h3>
              <p>{c.quotes.description}</p>
              <ul className={s.points}>
                {c.quotes.points.map((point) => (
                  <li key={point}>
                    <span>
                      <Icon name="check" size={12} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className={s.quoteIllustration} role="group" aria-label={p.quoteLabel}>
              <div className={s.tokens}>
                <span>
                  <i>N</i>
                  {p.customer}
                </span>
                <span>{p.consulting}</span>
                <span>{p.workshop}</span>
              </div>
              <svg className={s.connectors} viewBox="0 0 320 60" fill="none" aria-hidden="true" preserveAspectRatio="none">
                <path d="M55 0C55 30 130 22 130 60M170 0V60M270 0C270 30 220 22 220 60" stroke="#ef6024" strokeWidth="1.5" strokeDasharray="4 4" strokeLinecap="round" />
              </svg>
              <div className={s.quotePreview}>
                <div className={s.quoteHeading}>
                  <strong>{p.quote}</strong>
                  <span className={`${s.pill} ${s.blue}`}>{p.draft}</span>
                </div>
                <div className={s.quoteLine}>
                  <span>{p.lineConsulting}</span>
                  <strong>{money(exampleQuote.consulting, true)}</strong>
                </div>
                <div className={s.quoteLine}>
                  <span>{p.lineWorkshop}</span>
                  <strong>{money(exampleQuote.workshop, true)}</strong>
                </div>
                <div className={s.quoteTotal}>
                  <span>{p.total}</span>
                  <strong>{money(exampleQuote.total, true)}</strong>
                </div>
                <span className={s.previewAction}>{p.convert}</span>
              </div>
            </div>
          </div>
          <Link className={s.explore} href={href('documents')}>
            {c.quotes.link}
            <Icon name="arrow" size={16} />
          </Link>
        </article>
        <article className={`${s.card} ${s.payments} ${s.small}`}>
          <div className={s.top}>
            {icon('clock')}
            {badge('payment-management')}
          </div>
          <h3>
            <Link href={href('payment-management')}>{c.payments.title}</Link>
          </h3>
          <p>{c.payments.description}</p>
          <ul className={s.paymentRows}>
            {examplePayments.map((invoice) => (
              <li key={invoice.number}>
                <strong>{invoice.number}</strong>
                <span>{money(invoice.amount)}</span>
                <span className={`${s.pill} ${invoice.status === 'paid' ? s.green : s.orange}`}>{p[invoice.status]}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className={`${s.card} ${s.incoming} ${s.small}`}>
          <div className={s.top}>
            {icon('spark')}
            {badge('incoming-invoices')}
          </div>
          <h3>
            <Link href={href('incoming-invoices')}>{c.incoming.title}</Link>
          </h3>
          <p>{c.incoming.description}</p>
          <div className={s.capture}>
            <span className={s.skeleton} aria-hidden="true">
              <i />
              <i />
            </span>
            <span className={`${s.pill} ${s.review}`}>{p.review}</span>
          </div>
        </article>
        <article className={`${s.card} ${s.banking}`}>
          <div className={s.bankCopy}>
            <div className={s.bankTop}>
              {icon('card')}
              {badge('banking-accounting')}
            </div>
            <h3>{c.banking.title}</h3>
            <p>{c.banking.description}</p>
            <Link className={s.explore} href={href('banking-accounting')}>
              {c.banking.link}
              <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className={s.transactions} role="group" aria-label={p.bankLabel}>
            <div className={s.transactionHeading}>
              <strong>{p.transactions}</strong>
              {badge('banking-accounting')}
            </div>
            {exampleTransactions.map((transaction) => (
              <div className={s.transaction} key={transaction.name}>
                <div>
                  <strong>{transaction.name === 'rent' ? p.rent : transaction.name}</strong>
                  <b>
                    {transaction.amount > 0 ? '+' : '−'} {money(Math.abs(transaction.amount), true)}
                  </b>
                </div>
                <span className={`${s.pill} ${transaction.status === 'matched' ? s.green : s.orange}`}>{p[transaction.status]}</span>
              </div>
            ))}
          </div>
        </article>
        <article className={`${s.card} ${s.teams} ${s.small}`}>
          <div className={s.top}>
            {icon('users')}
            {badge('teams-integrations')}
          </div>
          <h3>
            <Link href={href('teams-integrations')}>{c.teams.title}</Link>
          </h3>
          <p>{c.teams.description}</p>
          <div className={s.teamPreview}>
            <div className={s.avatars} aria-hidden="true">
              <span>AK</span>
              <span>SM</span>
              <span>LR</span>
            </div>
            <span className={`${s.pill} ${s.blue}`}>{c.teams.note}</span>
          </div>
        </article>
        <article className={s.register}>
          {icon('register')}
          <div className={s.registerCopy}>
            <div>
              <h3>{c.register.title}</h3>
              {badge('cash-register')}
            </div>
            <p>{c.register.description}</p>
          </div>
          <Link className={s.explore} href={href('cash-register')}>
            {c.register.link}
            <Icon name="arrow" size={16} />
          </Link>
        </article>
      </div>
    </section>
  );
}
