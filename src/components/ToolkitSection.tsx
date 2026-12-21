import Link from 'next/link';
import type { ReactNode } from 'react';

import { getFeature } from '@/lib/content';
import type { Locale } from '@/lib/site';
import { toolkitContent } from '@/lib/toolkitContent';

import { AvailabilityBadge } from './AvailabilityBadge';
import { Icon, type IconName } from './Icon';
import s from './ToolkitSection.styles';

const exampleQuote = { consulting: 780, workshop: 260, total: 1248 };
const examplePayments = [
  { number: 'INV-2048', customer: 'North Studio', amount: 1248, status: 'paid' },
  { number: 'INV-2046', customer: 'Alpen Works', amount: 890, status: 'overdue' },
] as const;
const exampleIncoming = { supplier: 'Bürobedarf Huber', amount: 432 };
const exampleReceipt = [
  { item: 'Espresso × 2', amount: 5.6 },
  { item: 'Croissant × 3', amount: 10.8 },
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
  const header = (icon: IconName, slug: string) => (
    <div className={s.cardHeader}>
      <span className={s.icon}>
        <Icon name={icon} size={20} />
      </span>
      {badge(slug)}
    </div>
  );
  const pill = (tone: 'green' | 'orange' | 'blue', label: ReactNode) => <span className={`${s.pill} ${s[tone]}`}>{label}</span>;
  /** Small cards: the title link stretches over the card, so the footer is only a visual cue. */
  const more = (
    <span className={s.more} aria-hidden="true">
      {p.more}
      <Icon name="arrow" size={15} />
    </span>
  );

  return (
    <section id="features" className={s.section} aria-labelledby="toolkit-title">
      <header className={s.heading} data-reveal>
        <div>
          <span className={s.eyebrow}>{c.eyebrow}</span>
          <h2 id="toolkit-title">{c.title}</h2>
        </div>
        <p>{c.intro}</p>
      </header>

      <div className={s.grid} data-reveal-group>
        <article className={`${s.card} ${s.quotes}`}>
          <div className={s.quoteCopy}>
            {header('file', 'documents')}
            <h3 className={s.titleLarge}>{c.quotes.title}</h3>
            <p className={s.text}>{c.quotes.description}</p>
            <ul className={s.points}>
              {c.quotes.points.map((point) => (
                <li key={point}>
                  <span className={s.check}>
                    <Icon name="check" size={12} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link className={s.explore} href={href('documents')}>
              {c.quotes.link}
              <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className={`${s.stage} ${s.quoteStage}`} role="group" aria-label={p.quoteLabel}>
            <div className={s.docWrap}>
              <span className={s.docSheet} aria-hidden="true" />
              <div className={s.doc}>
                <div className={s.docHeader}>
                  <div>
                    <strong>{p.quote}</strong>
                    <span>{p.customer}</span>
                  </div>
                  {pill('blue', p.draft)}
                </div>
                <div className={s.docLine}>
                  <span>{p.lineConsulting}</span>
                  <strong>{money(exampleQuote.consulting, true)}</strong>
                </div>
                <div className={s.docLine}>
                  <span>{p.lineWorkshop}</span>
                  <strong>{money(exampleQuote.workshop, true)}</strong>
                </div>
                <div className={s.docTotal}>
                  <span>{p.total}</span>
                  <strong>{money(exampleQuote.total, true)}</strong>
                </div>
                <span className={s.docAction}>
                  {p.convert}
                  <Icon name="arrow" size={14} />
                </span>
              </div>
            </div>
            <div className={s.sent}>
              <span className={s.sentIcon}>
                <Icon name="mail" size={15} />
              </span>
              <div>
                <strong>{p.sent}</strong>
                <span>{p.sentTo}</span>
              </div>
            </div>
          </div>
        </article>

        <article className={`${s.card} ${s.small}`}>
          {header('clock', 'payment-management')}
          <h3 className={s.title}>
            <Link href={href('payment-management')}>{c.payments.title}</Link>
          </h3>
          <p className={s.text}>{c.payments.description}</p>
          <ul className={`${s.stage} ${s.rows}`}>
            {examplePayments.map((invoice) => (
              <li key={invoice.number} className={s.row}>
                <div className={s.rowMain}>
                  <strong>{invoice.number}</strong>
                  <span>{invoice.customer}</span>
                </div>
                <div className={s.rowEnd}>
                  <strong>{money(invoice.amount)}</strong>
                  {pill(invoice.status === 'paid' ? 'green' : 'orange', p[invoice.status])}
                </div>
              </li>
            ))}
          </ul>
          {more}
        </article>

        <article className={`${s.card} ${s.small}`}>
          {header('scan', 'incoming-invoices')}
          <h3 className={s.title}>
            <Link href={href('incoming-invoices')}>{c.incoming.title}</Link>
          </h3>
          <p className={s.text}>{c.incoming.description}</p>
          <div className={`${s.stage} ${s.capture}`} aria-hidden="true">
            <div className={s.fileRow}>
              <span className={s.fileIcon}>
                <Icon name="file" size={15} />
              </span>
              <strong>{p.incomingFile}</strong>
              {pill('orange', p.review)}
            </div>
            <dl className={s.fields}>
              <div>
                <dt>{p.supplier}</dt>
                <dd>{exampleIncoming.supplier}</dd>
              </div>
              <div>
                <dt>{p.amount}</dt>
                <dd>{money(exampleIncoming.amount, true)}</dd>
              </div>
            </dl>
          </div>
          {more}
        </article>

        <article className={`${s.card} ${s.banking}`}>
          <div className={s.splitCopy}>
            {header('bank', 'banking-accounting')}
            <h3 className={s.titleMedium}>{c.banking.title}</h3>
            <p className={s.text}>{c.banking.description}</p>
            <Link className={s.explore} href={href('banking-accounting')}>
              {c.banking.link}
              <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className={`${s.stage} ${s.bankStage}`} role="group" aria-label={p.bankLabel}>
            <strong className={s.stageTitle}>{p.transactions}</strong>
            <ul className={s.transactions}>
              {exampleTransactions.map((transaction) => (
                <li key={transaction.name} className={s.row}>
                  <div className={s.rowMain}>
                    <strong>{transaction.name === 'rent' ? p.rent : transaction.name}</strong>
                    {pill(transaction.status === 'matched' ? 'green' : 'orange', p[transaction.status])}
                  </div>
                  <strong className={transaction.amount > 0 ? s.amountIn : s.amountOut}>
                    {transaction.amount > 0 ? '+' : '−'} {money(Math.abs(transaction.amount), true)}
                  </strong>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article className={`${s.card} ${s.small}`}>
          {header('users', 'teams-integrations')}
          <h3 className={s.title}>
            <Link href={href('teams-integrations')}>{c.teams.title}</Link>
          </h3>
          <p className={s.text}>{c.teams.description}</p>
          <div className={`${s.stage} ${s.teamStage}`}>
            <div className={s.teamRow}>
              <div className={s.avatars} aria-hidden="true">
                <span>AK</span>
                <span>SM</span>
                <span>LR</span>
              </div>
              <span className={s.members}>{p.members}</span>
            </div>
            {pill('blue', c.teams.note)}
          </div>
          {more}
        </article>

        <article className={`${s.card} ${s.register}`}>
          <div className={s.splitCopy}>
            {header('register', 'cash-register')}
            <h3 className={s.titleMedium}>{c.register.title}</h3>
            <p className={s.text}>{c.register.description}</p>
            <Link className={s.explore} href={href('cash-register')}>
              {c.register.link}
              <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className={`${s.stage} ${s.receiptStage}`} role="group" aria-label={p.registerLabel}>
            <div className={s.receipt}>
              <div className={s.receiptHeader}>
                <strong>{p.receipt}</strong>
                {pill('green', p.signed)}
              </div>
              {exampleReceipt.map((line) => (
                <div className={s.docLine} key={line.item}>
                  <span>{line.item}</span>
                  <strong>{money(line.amount, true)}</strong>
                </div>
              ))}
              <div className={s.docTotal}>
                <span>{p.receiptTotal}</span>
                <strong>{money(exampleReceipt.reduce((sum, line) => sum + line.amount, 0), true)}</strong>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
