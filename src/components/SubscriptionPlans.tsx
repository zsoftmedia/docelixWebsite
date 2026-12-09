'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';

import { Icon } from '@/components/Icon';
import {
  type ApiPlan,
  apiSubscriptionPrice,
  type BillingInterval,
  EXTRA_USER_MONTHLY_CENTS,
  EXTRA_USER_YEARLY_CENTS,
  type PricingPlanId,
  startupActive,
} from '@/lib/pricing';
import type { Locale } from '@/lib/site';

import s from './PricingPage.module.css';

const plans = {
  en: [
    {
      id: 'starter' as const,
      name: 'Starter',
      description: 'For invoices, quotations and getting paid.',
      lead: 'Your everyday essentials',
      features: [
        'Unlimited sales invoices',
        'Quotations and digital signing',
        'Customers, products and services',
        'Company email sending',
        'Manual payment tracking',
      ],
    },
    {
      id: 'business' as const,
      name: 'Business',
      description: 'For purchases, inventory and a growing team.',
      lead: 'Everything in Starter, plus',
      features: [
        'Unlimited manual purchase entries',
        '30 AI purchase documents / month',
        'Suppliers and purchase archive',
        'Stock tracking and adjustments',
        'Bank statement import',
      ],
    },
    {
      id: 'professional' as const,
      name: 'Professional',
      description: 'For bookkeeping and a complete financial view.',
      lead: 'Everything in Business, plus',
      features: [
        '100 AI purchase documents / month',
        'Bank reconciliation and journals',
        'General ledger and financial reports',
        'Fixed assets and vehicle logbook',
        'Supported VAT preparation',
      ],
    },
  ],
  de: [
    {
      id: 'starter' as const,
      name: 'Starter',
      description: 'Für Rechnungen, Angebote und Zahlungen.',
      lead: 'Alles für Ihren Arbeitsalltag',
      features: [
        'Unbegrenzte Ausgangsrechnungen',
        'Angebote und digitale Unterschrift',
        'Kunden, Produkte und Leistungen',
        'Versand über Ihre Firmen-E-Mail',
        'Manuelle Zahlungsverfolgung',
      ],
    },
    {
      id: 'business' as const,
      name: 'Business',
      description: 'Für Einkauf, Lager und ein wachsendes Team.',
      lead: 'Alles aus Starter, zusätzlich',
      features: [
        'Unbegrenzte manuelle Einkaufsbelege',
        '30 KI-Eingangsbelege / Monat',
        'Lieferanten und Belegarchiv',
        'Bestände und Lagerkorrekturen',
        'Import von Kontoauszügen',
      ],
    },
    {
      id: 'professional' as const,
      name: 'Professional',
      description: 'Für Buchhaltung und den finanziellen Überblick.',
      lead: 'Alles aus Business, zusätzlich',
      features: [
        '100 KI-Eingangsbelege / Monat',
        'Bankabgleich und Journale',
        'Hauptbuch und Finanzberichte',
        'Anlagen und Fahrtenbuch',
        'Unterstützte USt.-Vorbereitung',
      ],
    },
  ],
};
function signupUrl(id: PricingPlanId, interval: BillingInterval, locale: Locale, users: number) {
  const origin = (process.env.NEXT_PUBLIC_APP_URL || 'https://main.docelix.at').replace(/\/$/, '');
  return `${origin}/trial?${new URLSearchParams({ plan: id, billing: interval, users: String(users), lang: locale })}`;
}
export function SubscriptionPlans({ locale }: { locale: Locale }) {
  const de = locale === 'de';
  const [interval, setInterval] = useState<BillingInterval>('monthly');
  const [draft, setDraft] = useState('1');
  const [catalogue, setCatalogue] = useState<{ plans: ApiPlan[]; freeStartup?: { active: boolean } } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/subscription-plans', { cache: 'no-store', signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Pricing unavailable');
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.plans)) throw new Error('Invalid pricing');
        setCatalogue(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);
  const unavailable = failed || catalogue ? (de ? 'Preis auf Anfrage' : 'Contact us for pricing') : de ? 'Preise werden geladen…' : 'Loading prices…';
  const quoteFor = (id: PricingPlanId, cycle: BillingInterval) =>
    apiSubscriptionPrice(
      catalogue?.plans.find((plan) => plan.id === id),
      users,
      cycle,
    );
  const users = Math.min(100, Math.max(1, Math.trunc(Number(draft) || 1)));
  const money = (cents: number) =>
    new Intl.NumberFormat(de ? 'de-AT' : 'en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(cents / 100);
  const period = interval === 'monthly' ? (de ? '/ Monat' : '/ month') : de ? '/ Jahr' : '/ year';
  const free = quoteFor('founder', 'monthly');
  const kassa = quoteFor('kassa', interval);

  return (
    <section className={s.shell} aria-labelledby="pricing-title">
      <header className={s.hero}>
        <span className={s.eyebrow}>{de ? 'PREISE' : 'PRICING'}</span>
        <h1 id="pricing-title">{de ? 'Das passende Paket.\nFür Ihr Unternehmen.' : 'The right plan\nfor your business.'}</h1>
        <p>
          {de
            ? 'Wählen Sie Ihr Paket und die Anzahl Ihrer Benutzer. Den Preis sehen Sie sofort.'
            : 'Choose a plan and the users you need. See your price straight away.'}
        </p>
      </header>

      <div className={s.controls}>
        <div className={s.teamControl}>
          <div>
            <label htmlFor="pricing-users">{de ? 'Wie groß ist Ihr Team?' : 'How many people are on your team?'}</label>
            <span>{de ? 'Der Inhaber zählt mit.' : 'Include yourself as the owner.'}</span>
          </div>
          <div className={s.stepper}>
            <button
              type="button"
              disabled={users <= 1}
              aria-label={de ? 'Ein Benutzer weniger' : 'Remove one user'}
              onClick={() => setDraft(String(users - 1))}
            >
              −
            </button>
            <input
              id="pricing-users"
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              step={1}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={() => setDraft(String(users))}
            />
            <button type="button" disabled={users >= 100} aria-label={de ? 'Ein Benutzer mehr' : 'Add one user'} onClick={() => setDraft(String(users + 1))}>
              +
            </button>
          </div>
        </div>
        <div className={s.cycle} role="group" aria-label={de ? 'Abrechnung' : 'Billing cycle'}>
          <button type="button" aria-pressed={interval === 'monthly'} onClick={() => setInterval('monthly')}>
            {de ? 'Monatlich' : 'Monthly'}
          </button>
          <button type="button" aria-pressed={interval === 'yearly'} onClick={() => setInterval('yearly')}>
            {de ? 'Jährlich' : 'Yearly'}
          </button>
        </div>
      </div>
      <p className={s.controlNote}>
        {de
          ? `Ein Unternehmen pro Paket. Zusätzliche Benutzer: ${money(EXTRA_USER_MONTHLY_CENTS)}/Monat oder ${money(EXTRA_USER_YEARLY_CENTS)}/Jahr. Alle Preise ohne USt.`
          : `One company per plan. Additional users: ${money(EXTRA_USER_MONTHLY_CENTS)}/month or ${money(EXTRA_USER_YEARLY_CENTS)}/year. All prices exclude VAT.`}
      </p>

      <div className={s.planGrid}>
        {plans[locale].map((plan) => {
          const quote = quoteFor(plan.id, interval);
          const featured = plan.id === 'business';
          return (
            <article className={`${s.planCard} ${featured ? s.featured : ''}`} key={plan.id}>
              {featured && <div className={s.recommended}>{de ? 'Für den täglichen Betrieb' : 'For daily operations'}</div>}
              <div className={s.planIntro}>
                <h2>{plan.name}</h2>
                <p>{plan.description}</p>
              </div>
              <div className={s.price} aria-live="polite">
                <strong>{quote ? money(quote.totalCents) : unavailable}</strong>
                <span>{quote && period}</span>
              </div>
              <p className={s.billingCaption}>
                {!quote
                  ? de
                    ? 'Aktueller Preis wird vor dem Kauf bestätigt.'
                    : 'Current pricing is confirmed before purchase.'
                  : interval === 'yearly'
                    ? de
                      ? `${money(quote.totalCents / 12)} pro Monat, jährlich bezahlt`
                      : `${money(quote.totalCents / 12)} per month, paid yearly`
                    : de
                      ? 'Monatlich abgerechnet'
                      : 'Billed monthly'}
              </p>
              {quote && (
                <div className={s.priceBreakdown}>
                  <div>
                    <span>
                      {de ? `${quote.includedUsers} Benutzer enthalten` : `${quote.includedUsers} ${quote.includedUsers === 1 ? 'user' : 'users'} included`}
                    </span>
                    <strong>{money(quote.baseCents)}</strong>
                  </div>
                  {quote.extraUsers > 0 && (
                    <div>
                      <span>
                        {de ? `${quote.extraUsers} zusätzliche Benutzer` : `${quote.extraUsers} additional ${quote.extraUsers === 1 ? 'user' : 'users'}`}
                      </span>
                      <strong>+ {money(quote.extraUserCents)}</strong>
                    </div>
                  )}
                </div>
              )}
              <a
                className={`${s.action} ${featured ? s.actionPrimary : s.actionOutline}`}
                href={quote ? signupUrl(plan.id, interval, locale, quote.users) : `/${locale}/contact`}
              >
                {quote ? (de ? `${plan.name} wählen` : `Choose ${plan.name}`) : de ? 'Kontakt aufnehmen' : 'Contact us'}
                <Icon name="arrow" size={16} />
              </a>
              <div className={s.features}>
                <p>{plan.lead}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Icon name="check" size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <p className={s.planFootnote}>
        {de
          ? 'Benutzer bleiben bei der Verlängerung enthalten. Preis und verfügbare Funktionen bestätigen Sie vor dem Kauf in Ihrem Konto.'
          : 'Your user allowance carries forward at renewal. Review the final price and available features in your account before purchase.'}
      </p>

      {(catalogue?.freeStartup?.active ?? startupActive()) && free && (
        <aside className={s.freeOffer} aria-labelledby="free-startup-title">
          <div className={s.freeOfferBody}>
            <span className={s.offerLabel}>{de ? 'BIS 31. DEZEMBER 2026' : 'THROUGH 31 DECEMBER 2026'}</span>
            <h2 id="free-startup-title">Free Startup 2026</h2>
            <p>
              {de
                ? `Starten Sie mit einem enthaltenen Benutzer. Jeder weitere Benutzer kostet ${money(EXTRA_USER_MONTHLY_CENTS)}/Monat bis zum Ende von Free Startup.`
                : `Start with one included user. Each additional user costs ${money(EXTRA_USER_MONTHLY_CENTS)}/month until Free Startup ends.`}
            </p>
            <span className={s.freeTerms}>
              {de ? 'Kein automatischer Wechsel auf ein kostenpflichtiges Paket.' : 'No automatic switch to a paid company plan.'}
            </span>
          </div>
          <div className={s.freeOfferAction}>
            <div>
              <strong>{money(free.totalCents)}</strong>
              <span>{de ? '/ Monat für Ihr Team' : '/ month for your team'}</span>
            </div>
            <a className={`${s.action} ${s.actionOutline}`} href={signupUrl('founder', 'monthly', locale, free.users)}>
              {de ? 'Mit Free Startup starten' : 'Start with Free Startup'}
              <Icon name="arrow" size={16} />
            </a>
          </div>
          <div className={s.setupHelp}>
            <Icon name="register" size={19} />
            <p>{de ? 'Sie möchten Kassa nutzen? Unser Team richtet sie mit Ihnen ein.' : 'Want to use Kassa? Our team will help set it up.'}</p>
            <Link href={`/${locale}/contact`}>
              {de ? 'Einrichtung anfragen' : 'Request setup'}
              <Icon name="arrow" size={15} />
            </Link>
          </div>
        </aside>
      )}

      <div className={s.otherPlans}>
        <article className={s.otherPlan}>
          <div className={s.smallIcon}>
            <Icon name="register" size={22} />
          </div>
          <div>
            <span className={s.otherKicker}>{de ? 'NUR KASSE' : 'REGISTER ONLY'}</span>
            <h2>Kassa</h2>
            <p>
              {de
                ? 'Katalog, Kunden, Belege und Kassensitzungen. Eine Produktionskasse enthalten.'
                : 'Catalogue, customers, receipts and cash sessions. One production register included.'}
            </p>
            <Link className={s.textLink} href={kassa ? signupUrl('kassa', interval, locale, kassa.users) : `/${locale}/contact`}>
              {kassa ? (de ? 'Kassa wählen' : 'Choose Kassa') : de ? 'Kontakt aufnehmen' : 'Contact us'}
              <Icon name="arrow" size={15} />
            </Link>
          </div>
          <div className={s.otherPrice}>
            <strong>{kassa ? money(kassa.totalCents) : unavailable}</strong>
            <span>{kassa && period}</span>
            <small>{kassa && (de ? `${kassa.users} Benutzer` : `${kassa.users} ${kassa.users === 1 ? 'user' : 'users'}`)}</small>
          </div>
        </article>
        <article className={s.otherPlan}>
          <div className={s.smallIcon}>
            <Icon name="users" size={22} />
          </div>
          <div>
            <span className={s.otherKicker}>{de ? 'FÜR BERATER' : 'FOR ADVISERS'}</span>
            <h2>{de ? 'Buchhaltung & Steuerberatung' : 'Accountants & tax advisers'}</h2>
            <p>
              {de
                ? 'Kostenfreier Zugriff auf autorisierte Mandantenbereiche. Jedes Mandantenunternehmen behält sein eigenes Paket.'
                : 'Free access to authorised client workspaces. Each client company keeps its own plan.'}
            </p>
            <a className={s.textLink} href={signupUrl('accountant', 'monthly', locale, 1)}>
              {de ? 'Beraterkonto erstellen' : 'Create an adviser account'}
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
