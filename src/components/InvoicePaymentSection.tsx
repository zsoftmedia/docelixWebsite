import type { Locale } from '@/lib/site';

import { Icon, type IconName } from './Icon';
import s from './InvoicePaymentSection.styles';

const content = {
  en: {
    eyebrow: 'THE EVERYDAY JOB',
    title: 'A clear path from invoice to payment.',
    description: 'Prepare your invoice, send it from your business email, then follow its payment status — without losing track of the details.',
    steps: [
      { title: 'Create', description: 'Build a quote or invoice using saved customer and item data.', icon: 'plus' },
      { title: 'Send', description: 'Check the PDF and send it using a configured company email.', icon: 'send' },
      { title: 'Follow up', description: 'See open and overdue items, then review a reminder.', icon: 'clock' },
    ],
    invoicesLabel: 'Example invoices and payment statuses',
    statuses: { paid: 'Paid', open: 'Open', overdue: 'Overdue' },
    noteTitle: 'Keep the details in sight.',
    note: 'Check invoice amounts and due dates before you send or follow up.',
  },
  de: {
    eyebrow: 'DER GESCHÄFTSALLTAG',
    title: 'Ein klarer Weg von der Rechnung bis zur Zahlung.',
    description: 'Erstellen Sie Ihre Rechnung, versenden Sie sie über Ihre Firmen-E-Mail und verfolgen Sie den Zahlungsstatus – ohne wichtige Details aus den Augen zu verlieren.',
    steps: [
      { title: 'Erstellen', description: 'Erstellen Sie Angebote oder Rechnungen mit gespeicherten Kunden- und Artikeldaten.', icon: 'plus' },
      { title: 'Versenden', description: 'Prüfen Sie das PDF und versenden Sie es über Ihre eingerichtete Firmen-E-Mail.', icon: 'send' },
      { title: 'Nachfassen', description: 'Behalten Sie offene und überfällige Rechnungen im Blick und prüfen Sie Zahlungserinnerungen.', icon: 'clock' },
    ],
    invoicesLabel: 'Beispielrechnungen und Zahlungsstatus',
    statuses: { paid: 'Bezahlt', open: 'Offen', overdue: 'Überfällig' },
    noteTitle: 'Alle Details im Blick.',
    note: 'Prüfen Sie Rechnungsbeträge und Fälligkeiten, bevor Sie Rechnungen versenden oder an offene Zahlungen erinnern.',
  },
} as const;
const invoices = [
  { initials: 'NS', number: 'INV-2048', customer: 'North Studio', amount: 1248, status: 'paid' },
  { initials: 'AW', number: 'INV-2047', customer: 'Alpen Works', amount: 2180, status: 'open' },
  { initials: 'MC', number: 'INV-2046', customer: 'Meridian Co.', amount: 890, status: 'overdue' },
] as const;

export function InvoicePaymentSection({ locale }: { locale: Locale }) {
  const c = content[locale];
  const money = new Intl.NumberFormat(locale === 'de' ? 'de-AT' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  return (
    <section className={s.section} aria-labelledby="invoice-payment-title">
      <div className={s.copy} data-reveal>
        <span className={s.eyebrow}>{c.eyebrow}</span>
        <h2 id="invoice-payment-title">{c.title}</h2>
        <p className={s.description}>{c.description}</p>
        <ol className={s.steps} data-reveal>
          {c.steps.map((step, index) => (
            <li key={step.icon}>
              <span className={s.stepIcon}>
                <Icon name={step.icon as IconName} size={24} />
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <span className={s.stepNumber} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className={s.preview} data-reveal>
        <ul className={s.invoices} aria-label={c.invoicesLabel} data-reveal-group>
          {invoices.map((invoice) => (
            <li key={invoice.number}>
              <span className={s.avatar} aria-hidden="true">
                {invoice.initials}
              </span>
              <div className={s.customer}>
                <strong>{invoice.number}</strong>
                <span>{invoice.customer}</span>
              </div>
              <div className={s.invoiceStatus}>
                <strong>{money.format(invoice.amount)}</strong>
                <span className={`${s.status} ${s[invoice.status]}`}>{c.statuses[invoice.status]}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className={s.note}>
          <span className={s.noteIcon}>
            <Icon name="check" size={23} />
          </span>
          <h3>{c.noteTitle}</h3>
          <p>{c.note}</p>
        </div>
      </div>
    </section>
  );
}
