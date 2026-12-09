import type { Metadata } from 'next';

import { AvailabilityBadge } from '@/components/AvailabilityBadge';
import { BillingExtrasGuide } from '@/components/BillingExtrasGuide';
import s from '@/components/PricingPage.module.css';
import { SubscriptionPlans } from '@/components/SubscriptionPlans';
import type { Availability } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { isLocale } from '@/lib/site';

export const dynamic = 'force-dynamic';

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isLocale(params.lang)) return {};
  const de = params.lang === 'de';
  return pageMetadata({
    locale: params.lang,
    path: '/pricing',
    title: de ? 'Preise und Funktionsvergleich' : 'Pricing and capability comparison',
    description: de
      ? 'Docelix Pakete, Limits, Abhängigkeiten und Verfügbarkeitsstatus transparent vergleichen.'
      : 'Compare Docelix plans, limits, dependencies, and availability status transparently.',
  });
}

export default function Page({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) return null;
  const locale = params.lang,
    de = locale === 'de';
  const rows: Array<[string, string, string, string, Availability]> = de
    ? [
        ['Bankdatenimport', 'Business', 'Nach vereinbartem Umfang', 'Bank, Dateiformat oder Verbindung bestätigen', 'beta'],
        ['Doppelte Buchführung', 'Professional', 'Kontakt aufnehmen', 'Kontenplan und Einrichtung erforderlich', 'beta'],
        ['PDF-Rechnungsexport', 'Starter', 'Nach Paketlimit', 'Keine zusätzliche Aktivierung', 'available'],
        ['ZUGFeRD-Export', 'Business', 'Nach Paketlimit', 'Vollständige Rechnungsdaten', 'beta'],
        ['Standard-UBL-Export', 'Business', 'Nach Paketlimit', 'Vollständige Rechnungsdaten', 'beta'],
        ['B2G PEPPOL UBL Export', 'Professional', 'Kontakt aufnehmen', 'Endpoint-IDs und Empfängerkonfiguration', 'beta'],
        ['Versand über Firmen-E-Mail', 'Starter', 'Nach Paketlimit', 'Gmail, Outlook oder Absender konfigurieren', 'available'],
        ['Eingangsrechnungsfreigabe', 'Business', 'Nach Teamlimit', 'Rollen und Freigaberechte', 'beta'],
        ['Ausgangsrechnungsfreigabe', 'Business', 'Nach Teamlimit', 'Rollen und Freigaberechte', 'beta'],
        ['Zahlungserinnerungen', 'Business', 'Nach Paketlimit', 'E-Mail-Verbindung erforderlich', 'available'],
        ['Überfällig-Benachrichtigungen', 'Business', 'Nach Paketlimit', 'Zuständigkeit und Fälligkeit', 'available'],
        ['USt.-Vorbereitung', 'Professional', 'Kontakt aufnehmen', 'Steuer- und Ledger-Einrichtung', 'beta'],
        ['Körperschaftsteuer-Vorbereitung', 'Professional', 'Kontakt aufnehmen', 'Steuerjahr und geprüfte Buchhaltung', 'beta'],
        ['Android- und iOS-Zugriff', 'Noch nicht verfügbar', 'Nicht zutreffend', 'Funktionsumfang vor Start bestätigen', 'coming-soon'],
      ]
    : [
        ['Bank-data import', 'Business', 'Agreed scope', 'Confirm bank, format, or connection', 'beta'],
        ['Double-entry bookkeeping', 'Professional', 'Contact us', 'Chart of accounts and setup required', 'beta'],
        ['PDF invoice export', 'Starter', 'Plan limit', 'No additional activation', 'available'],
        ['ZUGFeRD export', 'Business', 'Plan limit', 'Complete invoice data', 'beta'],
        ['Standard UBL export', 'Business', 'Plan limit', 'Complete invoice data', 'beta'],
        ['B2G PEPPOL UBL export', 'Professional', 'Contact us', 'Endpoint IDs and recipient setup', 'beta'],
        ['Company-email delivery', 'Starter', 'Plan limit', 'Configure Gmail, Outlook, or sender', 'available'],
        ['Incoming-invoice approval', 'Business', 'Team limit', 'Roles and approval rights', 'beta'],
        ['Outgoing-invoice approval', 'Business', 'Team limit', 'Roles and approval rights', 'beta'],
        ['Payment reminders', 'Business', 'Plan limit', 'Email connection required', 'available'],
        ['Overdue notifications', 'Business', 'Plan limit', 'Ownership and due date', 'available'],
        ['VAT-return preparation', 'Professional', 'Contact us', 'Tax and ledger setup', 'beta'],
        ['Corporate-tax preparation', 'Professional', 'Contact us', 'Tax year and reviewed accounting', 'beta'],
        ['Android and iOS access', 'Not available yet', 'Not applicable', 'Confirm scope before launch', 'coming-soon'],
      ];
  return (
    <main className={s.page}>
      <SubscriptionPlans locale={locale} />
      <div className={s.shell}>
        <details className={s.comparison}>
          <summary>
            <div>
              <strong>{de ? 'Alle Funktionen vergleichen' : 'Compare all features'}</strong>
              <span>{de ? 'Paketanforderungen und Verfügbarkeit im Detail' : 'Plan requirements and availability, in detail'}</span>
            </div>
          </summary>
          <div
            className={s.tableWrap}
            tabIndex={0}
            role="region"
            aria-label={de ? 'Funktionsvergleich – bei Bedarf horizontal scrollen' : 'Feature comparison — scroll horizontally if needed'}
          >
            <table>
              <thead>
                <tr>
                  <th>{de ? 'Funktion' : 'Feature'}</th>
                  <th>{de ? 'Ab Paket' : 'From plan'}</th>
                  <th>{de ? 'Umfang' : 'Allowance'}</th>
                  <th>{de ? 'Voraussetzung' : 'Requirement'}</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([feature, plan, limit, dependency, status]) => (
                  <tr key={feature}>
                    <th scope="row">{feature}</th>
                    <td>{plan}</td>
                    <td>{limit}</td>
                    <td>{dependency}</td>
                    <td>
                      <AvailabilityBadge locale={locale} status={status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.comparisonNote}>
            {de
              ? 'Funktionen in Entwicklung sind nicht automatisch enthalten. Verfügbarkeit hängt von Freigabe, Berechtigungen und Einrichtung ab.'
              : 'Features in development are not automatically included. Availability depends on release status, permissions and setup.'}
          </p>
        </details>
      </div>
      <BillingExtrasGuide locale={locale} />
    </main>
  );
}
