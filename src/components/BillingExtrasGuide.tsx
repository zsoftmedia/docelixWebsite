import Link from 'next/link';

import { Icon } from '@/components/Icon';
import { EXTRA_USER_MONTHLY_CENTS, EXTRA_USER_YEARLY_CENTS, GUIDED_SETUP_CENTS, REGISTER_MONTHLY_CENTS } from '@/lib/pricing';
import type { Locale } from '@/lib/site';

import s from './PricingPage.module.css';

export function BillingExtrasGuide({ locale }: { locale: Locale }) {
  const de = locale === 'de';
  const money = (cents: number) => new Intl.NumberFormat(de ? 'de-AT' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(cents / 100);
  const extras = [
    {
      icon: 'users' as const,
      title: de ? 'Zusätzliche Benutzer' : 'Additional users',
      price: money(EXTRA_USER_MONTHLY_CENTS),
      unit: de ? '/ Benutzer / Monat' : '/ user / month',
      detail: de ? `${money(EXTRA_USER_YEARLY_CENTS)} pro Benutzer bei jährlicher Abrechnung.` : `${money(EXTRA_USER_YEARLY_CENTS)} per user with annual billing.`,
      body: de ? 'Bereits im Preis oben enthalten, sobald Sie Ihre Teamgröße anpassen.' : 'Already included in the prices above when you adjust your team size.',
    },
    {
      icon: 'register' as const,
      title: de ? 'Zusätzliche Kassen' : 'Additional registers',
      price: money(REGISTER_MONTHLY_CENTS),
      unit: de ? '/ Kasse / Monat' : '/ register / month',
      detail: de ? 'Separat monatlich abgerechnet.' : 'Billed separately each month.',
      body: de
        ? 'Für jede weitere Produktionskasse. Anmeldungen, Tabs und Testkassen sind kostenlos.'
        : 'For each additional production till. Logins, browser tabs and test registers are not charged.',
    },
    {
      icon: 'clock' as const,
      title: de ? 'Begleitete Einrichtung' : 'Guided setup',
      price: money(GUIDED_SETUP_CENTS),
      unit: de ? 'einmalig' : 'one-time',
      detail: de ? 'Optional, bis zu 60 Minuten.' : 'Optional, up to 60 minutes.',
      body: de
        ? 'Persönliche Einrichtung und Schulung per Fernzugriff. Den Termin vereinbaren wir nach dem Kauf.'
        : 'A personal remote setup and training session. We’ll agree a time after purchase.',
    },
  ];
  const faqs = de
    ? [
        [
          'Wie werden zusätzliche Benutzer berechnet?',
          'Der Inhaber zählt als Benutzer. Wir berechnen nur Plätze über der im Paket enthaltenen Anzahl. Zusätzliche Plätze verlängern sich mit Ihrem kostenpflichtigen Paket, monatlich oder jährlich. Einladungen reservieren einen verfügbaren Platz und lösen keine weitere Zahlung aus.',
        ],
        [
          'Was passiert am Ende von Free Startup?',
          'Free Startup endet am 31. Dezember 2026 (Wiener Zeit). Ein Benutzer ist enthalten; weitere Benutzer werden bis zum Ende des Angebots monatlich berechnet. Diese Benutzerabos enden ebenfalls mit Free Startup. Sie wählen danach selbst ein kostenpflichtiges Paket. Bereits bestehende kostenpflichtige Abos laufen separat weiter.',
        ],
        [
          'Kann ich mehrere Unternehmen verwalten?',
          'Ja. Jedes Unternehmen erhält einen eigenen Unternehmensbereich und ein eigenes Abonnement. Die angegebenen Preise gelten jeweils für ein Unternehmen.',
        ],
        [
          'Was kostet Kassa im Free Startup Paket?',
          'Kassen sind während Free Startup enthalten. Unser Team unterstützt Sie bei der Einrichtung. Optionale Schulungen, Hardware und Zahlungsabwicklung sind separat. Mögliche Kosten bestätigen wir vor der Buchung.',
        ],
        [
          'Kann ich meine Benutzeranzahl später ändern?',
          'Ja. Weitere Plätze buchen Sie unter Pakete und Abrechnung. Zusätzliche Benutzer innerhalb eines bezahlten Zeitraums werden anteilig berechnet. Das Entfernen eines Mitglieds gibt seinen Platz zur Wiederverwendung frei; für eine Reduzierung bei der nächsten Verlängerung kontaktieren Sie unser Team.',
        ],
      ]
    : [
        [
          'How do additional users work?',
          'The owner counts as a user. You only pay for seats above your plan’s included allowance. Extra seats renew with your paid plan, monthly or yearly. Invitations reserve an available seat without creating another charge.',
        ],
        [
          'What happens when Free Startup ends?',
          'Free Startup ends on 31 December 2026 (Vienna time). One user is included; additional users are billed monthly until the offer ends. Those user subscriptions stop with Free Startup. You choose a paid company plan afterwards. Any existing paid subscriptions continue separately.',
        ],
        ['Can I manage more than one company?', 'Yes. Each company has its own workspace and subscription. The prices shown are per company.'],
        [
          'What does Kassa cost on Free Startup?',
          'Registers are included during Free Startup. Our team will help you get set up. Optional training, hardware and payment processing are separate. Any charges are confirmed before booking.',
        ],
        [
          'Can I change my user count later?',
          'Yes. Add seats in Plans and Billing. Users added partway through a paid term are prorated. Removing a member frees their seat for reuse; contact our team to reduce paid seats at the next renewal.',
        ],
      ];
  return (
    <>
      <section className={`${s.shell} ${s.extrasSection}`} aria-labelledby="pricing-extras-heading">
        <div className={s.sectionIntro}>
          <span className={s.eyebrow}>{de ? 'BEI BEDARF' : 'WHEN YOU NEED THEM'}</span>
          <h2 id="pricing-extras-heading">{de ? 'Optionale Zusatzleistungen' : 'Optional add-ons'}</h2>
          <p>{de ? 'Mehr Benutzer, eine weitere Kasse oder Unterstützung beim Einstieg.' : 'More users, another till, or help getting started.'}</p>
        </div>
        <div className={s.extrasGrid}>
          {extras.map((extra) => (
            <article className={s.extraCard} key={extra.title}>
              <div className={s.smallIcon}>
                <Icon name={extra.icon} size={22} />
              </div>
              <h3>{extra.title}</h3>
              <div className={s.extraPrice}>
                <strong>{extra.price}</strong>
                <span>{extra.unit}</span>
              </div>
              <p className={s.extraDetail}>{extra.detail}</p>
              <p>{extra.body}</p>
            </article>
          ))}
        </div>
        <p className={s.planFootnote}>
          {de
            ? 'Alle Preise ohne USt. Verfügbarkeit und endgültiger Betrag werden vor der Zahlung bestätigt. Hardware und Zahlungsanbietergebühren sind separat.'
            : 'All prices exclude VAT. Availability and the final total are confirmed before payment. Hardware and payment-provider fees are separate.'}
        </p>
      </section>
      <section className={`${s.shell} ${s.faqSection}`} aria-labelledby="pricing-faq-heading">
        <div className={s.sectionIntro}>
          <h2 id="pricing-faq-heading">{de ? 'Fragen zur Abrechnung?' : 'Questions about billing?'}</h2>
        </div>
        <div className={s.faqList}>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <div className={`${s.shell} ${s.contactStrip}`}>
        <div>
          <h2>{de ? 'Wir helfen bei der Auswahl.' : 'Need a hand choosing?'}</h2>
          <p>{de ? 'Erzählen Sie uns, wie Sie arbeiten. Wir finden gemeinsam das passende Paket.' : 'Tell us how your business works. We’ll help you find the right plan.'}</p>
        </div>
        <Link className={`${s.action} ${s.actionOutline}`} href={`/${locale}/contact`}>
          {de ? 'Kontakt aufnehmen' : 'Talk to our team'}
          <Icon name="arrow" size={16} />
        </Link>
      </div>
    </>
  );
}
