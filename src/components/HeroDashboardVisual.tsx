import Image from 'next/image';
import type { Locale } from '@/lib/site';
import dashboard from '../../public/images/home/docelix-invoices-demo.png';
import s from './HeroDashboardVisual.module.css';

// Match the year summary in the invoice screenshot. Store cents to keep totals exact.
const invoiceSummary = { totalCents: 2482055, paidCents: 1965176 };

/** The screenshot and surrounding decorations are separate, editable layers. */
export function HeroDashboardVisual({ locale }: { locale: Locale }) {
  const de = locale === 'de';
  const percent = (value: number) => new Intl.NumberFormat(de ? 'de-AT' : 'en-US', { style: 'percent', maximumFractionDigits: 2 }).format(value);
  const money = (cents: number) => new Intl.NumberFormat(de ? 'de-AT' : 'en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cents / 100);
  const outstandingCents = invoiceSummary.totalCents - invoiceSummary.paidCents;
  const paidShare = percent(invoiceSummary.paidCents / invoiceSummary.totalCents);
  return <div className={s.visual}>
    <div className={s.screen}>
      <Image src={dashboard} alt={de ? 'Docelix-Rechnungsübersicht mit Beispieldaten und geänderten Kundennamen' : 'Docelix invoice workspace with sample invoices and replaced customer names'} priority sizes="(max-width: 680px) calc(100vw - 48px), (max-width: 1456px) 80vw, 1165px" />
    </div>
    <div className={s.outstanding}><span className={s.up} aria-hidden="true">↑</span><span><span>{de ? 'Ausstehend' : 'Outstanding'}</span><strong>{money(outstandingCents)}</strong></span></div>
    <div className={`${s.income} ${s.left}`}>
      <span className={s.label}>{de ? 'Bezahlte Rechnungen' : 'Paid invoices'}</span>
      <strong>{money(invoiceSummary.paidCents)}</strong><span className={s.paidShare}><span className={s.up} aria-hidden="true">↑</span>{paidShare} {de ? 'bezahlt' : 'paid'}</span>
    </div>
    <div className={`${s.income} ${s.right}`}>
      <span className={s.label}>{de ? 'Rechnungssumme' : 'Total invoiced'}</span><strong>{money(invoiceSummary.totalCents)}</strong>
    </div>
    <div className={s.avatars} role="img" aria-label={de ? 'Kunden-Avatare mit Herz und 12k+-Anzeige' : 'Client avatars with a heart and 12k+ badge'} />
    <span className={s.curvedArrow} aria-hidden="true"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 19h2a5 5 0 0 0 5-5V4m-5 5 5-5 5 5"/></svg></span>
  </div>;
}
