import { formatDate } from "@/lib/dates";
import type { ReactNode } from "react";
import { formatMoney, formatPercent } from "@/lib/numbers";
import type { Locale } from "@/lib/site";
import { Icon, type IconName } from "./Icon";

/**
 * Illustrative product screens for the feature detail pages. Every name and amount is sample data;
 * the caption says so. Built in markup so they stay sharp, translated and free of customer data.
 */

type Tone = "green" | "orange" | "blue" | "grey" | "red";

const toneClass: Record<Tone, string> = {
  green: "text-[#0b715a] bg-[#e4f5ef]",
  orange: "text-[#9a4a12] bg-[#fff0e2]",
  blue: "text-[#1d4fa3] bg-[#e9f1ff]",
  grey: "text-[#4d5d6e] bg-[#eef1f4]",
  red: "text-[#b42318] bg-[#fdecea]",
};

function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-[3px] text-[.6875rem] font-bold ${toneClass[tone]}`}><i className="h-1.5 w-1.5 flex-none rounded-full bg-current" aria-hidden="true"/>{children}</span>;
}

function Card({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return <div className={`rounded-[14px] bg-white [border:1px_solid_theme(colors.brand.line)] p-4 ${className}`}>
    {title && <div className="mb-3 flex items-center justify-between gap-2"><strong className="text-[.78rem] text-brand-navy">{title}</strong>{action}</div>}
    {children}
  </div>;
}

function Kpi({ label, value, note, tone = "grey" }: { label: string; value: string; note?: string; tone?: Tone }) {
  return <div className="rounded-[12px] bg-white [border:1px_solid_theme(colors.brand.line)] p-[12px_14px]">
    <small className="block text-[.6875rem] font-bold uppercase tracking-[.06em] text-brand-muted">{label}</small>
    <strong className="mt-1 block text-[1.05rem] tracking-[-.01em] text-brand-navy">{value}</strong>
    {note && <span className={`mt-1 inline-block rounded-full px-1.5 py-px text-[.6875rem] font-bold ${toneClass[tone]}`}>{note}</span>}
  </div>;
}

/** A compact table: first column left-aligned, the rest right-aligned unless `align` says otherwise. */
function Table({ head, rows, align }: { head: string[]; rows: ReactNode[][]; align?: ("l" | "r")[] }) {
  const side = (i: number) => ((align?.[i] ?? (i === 0 ? "l" : "r")) === "l" ? "text-left" : "text-right");
  return <table className="w-full border-collapse text-[.7rem]">
    <thead><tr>{head.map((h, i) => <th key={h} className={`${side(i)} pb-2 text-[.6875rem] font-bold uppercase tracking-[.05em] text-brand-muted`}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((row, r) => <tr key={r} className="[border-top:1px_solid_theme(colors.brand.line)]">{row.map((cell, i) => <td key={i} className={`${side(i)} py-[9px] text-brand-ink`}>{cell}</td>)}</tr>)}</tbody>
  </table>;
}

const nav: Array<[IconName, string, string]> = [
  ["chart", "Start", "Home"],
  ["file", "Verkauf", "Sales"],
  ["scan", "Einkauf", "Purchases"],
  ["bank", "Finanzen", "Finance"],
  ["percent", "Steuern", "Taxes"],
  ["users", "Team", "Team"],
];

/** App window: title bar, slim navigation, page heading and the screen's own content. */
function Frame({ locale, active, crumb, title, action, children }: { locale: Locale; active: number; crumb: string; title: string; action?: ReactNode; children: ReactNode }) {
  const de = locale === "de";
  return <figure className="m-0">
    <div className="overflow-hidden rounded-[20px] bg-[#f6f8fb] [border:1px_solid_theme(colors.brand.line)] [box-shadow:0_24px_60px_#0b2b4a1f]">
      <div className="flex items-center gap-3 bg-white px-4 py-3 [border-bottom:1px_solid_theme(colors.brand.line)]">
        <span className="flex gap-1.5" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-[#ff6159]"/><i className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]"/><i className="h-2.5 w-2.5 rounded-full bg-[#28c941]"/></span>
        <span className="ml-2 text-[.68rem] text-brand-muted">Docelix <span aria-hidden="true">›</span> {crumb}</span>
        <span className="ml-auto grid h-6 w-6 place-items-center rounded-full bg-brand-blue-soft text-[.6875rem] font-bold text-brand-blue" aria-hidden="true">NS</span>
      </div>
      <div className="screen-grid grid grid-cols-[150px_1fr] down-900:grid-cols-[1fr]">
        <nav className="screen-nav flex flex-col gap-1 bg-white p-3 [border-right:1px_solid_theme(colors.brand.line)] down-900:hidden" aria-hidden="true">
          {nav.map(([icon, deLabel, enLabel], i) => <span key={enLabel} className={`flex items-center gap-2 rounded-[9px] px-2.5 py-2 text-[.7rem] font-semibold ${i === active ? "bg-brand-blue-soft text-brand-blue" : "text-brand-muted"}`}><Icon name={icon} size={15}/>{de ? deLabel : enLabel}</span>)}
        </nav>
        <div className="min-w-0 p-5 down-680:p-3.5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <strong className="text-[1.05rem] tracking-[-.01em] text-brand-navy">{title}</strong>
            {action}
          </div>
          {children}
        </div>
      </div>
    </div>
    <figcaption className="mt-3 text-center text-[.74rem] text-brand-muted">{de ? "Produktansicht mit Beispieldaten" : "Product view with sample data"}</figcaption>
  </figure>;
}

function Button({ children, secondary }: { children: ReactNode; secondary?: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-[9px] px-3 py-[7px] text-[.7rem] font-bold ${secondary ? "bg-white text-brand-navy [border:1px_solid_theme(colors.brand.line)]" : "bg-brand-primary text-white"}`}>{children}</span>;
}

const grid2 = "grid grid-cols-[1.45fr_1fr] gap-3.5 down-680:grid-cols-[1fr]";

export function FeatureScreen({ type, locale }: { type: string; locale: Locale }) {
  const de = locale === "de";
  const eur = (n: number, digits: 0 | 2 = 2) => formatMoney(n, locale, { fraction: digits });
  const pct = (value: number) => formatPercent(value, locale);
  const t = (deText: string, enText: string) => (de ? deText : enText);

  switch (type) {
    case "documents":
      return <Frame locale={locale} active={1} crumb={t("Verkauf › Angebote", "Sales › Quotes")} title={t("Angebot AN-2048", "Quote QT-2048")} action={<span className="flex gap-2"><Button secondary>{t("PDF ansehen", "Preview PDF")}</Button><Button><Icon name="send" size={13}/>{t("Senden", "Send")}</Button></span>}>
        <div className={grid2}>
          <Card title={t("Positionen", "Line items")} action={<Pill tone="blue">{t("Entwurf", "Draft")}</Pill>}>
            <Table head={[t("Leistung", "Service"), t("Menge", "Qty"), t("Preis", "Price"), t("Summe", "Total")]} rows={[
              [t("Beratung", "Consulting"), "8 h", eur(97.5), eur(780)],
              [t("Workshop-Tag", "Workshop day"), "1", eur(260), eur(260)],
              [t("Reisekosten", "Travel"), "1", eur(80), eur(80)],
            ]}/>
            <div className="mt-2 grid gap-1 pt-2 text-[.7rem] [border-top:1px_solid_theme(colors.brand.line)]">
              <span className="flex justify-between text-brand-muted"><span>{t("Netto", "Net")}</span><span>{eur(1120)}</span></span>
              <span className="flex justify-between text-brand-muted"><span>{t("USt.", "VAT")} {pct(20)}</span><span>{eur(224)}</span></span>
              <span className="flex justify-between text-[.85rem] font-extrabold text-brand-navy"><span>{t("Gesamt", "Total")}</span><span>{eur(1344)}</span></span>
            </div>
          </Card>
          <div className="grid content-start gap-3.5">
            <Card title={t("Kunde", "Customer")}>
              <strong className="block text-[.78rem] text-brand-ink">North Studio GmbH</strong>
              <span className="block text-[.68rem] text-brand-muted">Neubaugasse 7 · 1070 Wien</span>
              <span className="block text-[.68rem] text-brand-muted">UID ATU12345678</span>
            </Card>
            <Card title={t("Versand", "Delivery")}>
              <span className="flex items-center gap-2 text-[.7rem] text-brand-ink"><span className="grid h-7 w-7 place-items-center rounded-[8px] bg-brand-blue-soft text-brand-blue"><Icon name="mail" size={14}/></span>office@northstudio.at</span>
              <span className="mt-2 block text-[.6875rem] text-brand-muted">{t("Über Ihre Firmen-E-Mail · PDF im Anhang", "Through your company email · PDF attached")}</span>
            </Card>
          </div>
        </div>
      </Frame>;

    case "e-invoicing":
      return <Frame locale={locale} active={1} crumb={t("Verkauf › Rechnungen", "Sales › Invoices")} title={t("Rechnung RE-2026-118 exportieren", "Export invoice INV-2026-118")} action={<Button><Icon name="code" size={13}/>{t("Exportieren", "Export")}</Button>}>
        <div className={grid2}>
          <Card title={t("Format wählen", "Choose a format")}>
            <div className="grid gap-2">
              {([
                ["PDF", t("Für Versand per E-Mail", "For delivery by email"), false],
                ["ZUGFeRD", t("PDF mit eingebettetem XML", "PDF with embedded XML"), true],
                ["UBL XML", t("Strukturierte Daten für Buchhaltungssysteme", "Structured data for accounting systems"), false],
                ["PEPPOL UBL", t("Für öffentliche Auftraggeber (B2G)", "For public-sector buyers (B2G)"), false],
              ] as const).map(([name, text, selected]) => <span key={name} className={`flex items-center gap-3 rounded-[11px] p-[10px_12px] border border-solid ${selected ? "border-brand-blue bg-brand-blue-soft" : "border-brand-line bg-white"}`}>
                <span className={`grid h-4 w-4 place-items-center rounded-full border-2 border-solid ${selected ? "border-brand-blue" : "border-[#c4cfda]"}`}>{selected && <i className="h-1.5 w-1.5 rounded-full bg-brand-blue"/>}</span>
                <span><strong className="block text-[.74rem] text-brand-navy">{name}</strong><small className="text-[.6875rem] text-brand-muted">{text}</small></span>
              </span>)}
            </div>
          </Card>
          <div className="grid content-start gap-3.5">
            <Card title={t("Pflichtangaben", "Required details")}>
              {[t("Rechnungsnummer und Datum", "Invoice number and date"), t("UID von Sender und Empfänger", "VAT IDs of sender and recipient"), t("Steuersatz und Steuerbetrag", "Tax rate and amount"), t("Leistungszeitraum", "Service period")].map((item) => <span key={item} className="flex items-center gap-2 py-1 text-[.7rem] text-brand-ink"><span className="grid h-4 w-4 place-items-center rounded-full bg-[#e4f5ef] text-brand-green"><Icon name="check" size={10}/></span>{item}</span>)}
            </Card>
            <Card>
              <small className="block text-[.6875rem] font-bold uppercase tracking-[.06em] text-brand-muted">{t("Empfänger", "Recipient")}</small>
              <strong className="mt-1 block text-[.78rem] text-brand-navy">Meridian Handels GmbH</strong>
              <span className="text-[.68rem] text-brand-muted">{eur(2460)} · {t("fällig", "due")} {formatDate("2027-01-15", locale, "medium")}</span>
            </Card>
          </div>
        </div>
      </Frame>;

    case "payment-management":
      return <Frame locale={locale} active={1} crumb={t("Verkauf › Zahlungen", "Sales › Payments")} title={t("Offene Posten", "Open items")} action={<Button><Icon name="bell" size={13}/>{t("Erinnerung senden", "Send reminder")}</Button>}>
        <div className="mb-3.5 grid grid-cols-3 gap-3 down-680:grid-cols-1">
          <Kpi label={t("Offen", "Open")} value={eur(6280, 0)} note={t("7 Rechnungen", "7 invoices")} tone="blue"/>
          <Kpi label={t("Überfällig", "Overdue")} value={eur(1890, 0)} note={t("2 Rechnungen", "2 invoices")} tone="red"/>
          <Kpi label={t("Bezahlt im Dezember", "Paid in December")} value={eur(14320, 0)} note={`+${pct(12)}`} tone="green"/>
        </div>
        <Card>
          <Table head={[t("Rechnung", "Invoice"), t("Kunde", "Customer"), t("Fällig", "Due"), t("Betrag", "Amount"), "Status"]} align={["l", "l", "l", "r", "r"]} rows={[
            ["RE-2048", "North Studio GmbH", formatDate("2026-12-02", locale, "medium"), eur(1248), <Pill key="p" tone="green">{t("Bezahlt", "Paid")}</Pill>],
            ["RE-2047", "Alpen Works OG", formatDate("2026-12-10", locale, "medium"), eur(890), <Pill key="o" tone="red">{t("Überfällig · 12 Tage", "Overdue · 12 days")}</Pill>],
            ["RE-2046", "Meridian Handels GmbH", formatDate("2027-01-08", locale, "medium"), eur(2460), <Pill key="b" tone="blue">{t("Offen", "Open")}</Pill>],
            ["RE-2045", "Studio Lindner", formatDate("2026-12-15", locale, "medium"), eur(1000), <Pill key="r" tone="orange">{t("Erinnert", "Reminded")}</Pill>],
          ]}/>
        </Card>
      </Frame>;

    case "banking-accounting":
      return <Frame locale={locale} active={3} crumb={t("Finanzen › Bank", "Finance › Bank")} title={t("Kontoauszug Dezember", "December statement")} action={<Button secondary><Icon name="bank" size={13}/>{t("Auszug importieren", "Import statement")}</Button>}>
        <div className={grid2}>
          <Card title={t("Transaktionen", "Transactions")} action={<span className="text-[.6875rem] text-brand-muted">AT61 1904 3002 3457 3201</span>}>
            <Table head={[t("Datum", "Date"), t("Gegenpartei", "Counterparty"), t("Betrag", "Amount"), "Status"]} align={["l", "l", "r", "r"]} rows={[
              [formatDate("2026-12-18", locale, "day"), "North Studio GmbH", <span key="a" className="font-bold text-brand-green">+{eur(1248)}</span>, <Pill key="m" tone="green">RE-2048</Pill>],
              [formatDate("2026-12-17", locale, "day"), t("Büromiete Dezember", "Office rent December"), eur(-650), <Pill key="n" tone="orange">{t("Konto zuordnen", "Assign account")}</Pill>],
              [formatDate("2026-12-16", locale, "day"), "Bürobedarf Huber", eur(-432), <Pill key="e" tone="green">ER-311</Pill>],
              [formatDate("2026-12-15", locale, "day"), "Alpen Works OG", <span key="b" className="font-bold text-brand-green">+{eur(2180)}</span>, <Pill key="m2" tone="green">RE-2044</Pill>],
            ]}/>
          </Card>
          <Card title={t("Buchungsvorschlag", "Suggested posting")} action={<Pill tone="blue">{t("Zur Prüfung", "For review")}</Pill>}>
            <span className="mb-2 block text-[.68rem] text-brand-muted">{t("Büromiete Dezember", "Office rent December")} · {eur(650)}</span>
            <Table head={[t("Konto", "Account"), t("Soll", "Debit"), t("Haben", "Credit")]} rows={[
              [t("7400 Miete", "7400 Rent"), eur(541.67), ""],
              [t("2500 Vorsteuer", "2500 Input VAT"), eur(108.33), ""],
              ["2800 Bank", "", eur(650)],
            ]}/>
            <span className="mt-3 flex gap-2"><Button>{t("Buchen", "Post")}</Button><Button secondary>{t("Anpassen", "Adjust")}</Button></span>
          </Card>
        </div>
      </Frame>;

    case "finance": {
      const months = de ? ["Jul", "Aug", "Sep", "Okt", "Nov", "Dez"] : ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const income = [62, 70, 58, 76, 81, 88];
      const costs = [44, 47, 41, 52, 50, 55];
      return <Frame locale={locale} active={3} crumb={t("Finanzen › Übersicht", "Finance › Overview")} title={t("Finanzübersicht 2026", "Finance overview 2026")} action={<Button secondary>{t("Letzte 6 Monate", "Last 6 months")}</Button>}>
        <div className="mb-3.5 grid grid-cols-4 gap-3 down-900:grid-cols-2">
          <Kpi label={t("Umsatz", "Revenue")} value={eur(86400, 0)} note={`+${pct(9)}`} tone="green"/>
          <Kpi label={t("Forderungen", "Receivables")} value={eur(6280, 0)} note={t("7 offen", "7 open")} tone="blue"/>
          <Kpi label={t("Verbindlichkeiten", "Payables")} value={eur(3150, 0)} note={t("4 offen", "4 open")} tone="orange"/>
          <Kpi label={t("Bankstand", "Cash")} value={eur(24760, 0)} note={`+${pct(4)}`} tone="green"/>
        </div>
        <div className={grid2}>
          <Card title={t("Einnahmen und Ausgaben", "Income and expenses")} action={<span className="flex gap-3 text-[.6875rem] text-brand-muted"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-brand-blue"/>{t("Einnahmen", "Income")}</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-[#f3a27f]"/>{t("Ausgaben", "Expenses")}</span></span>}>
            <div className="flex h-[150px] items-end gap-3 pt-2" aria-hidden="true">
              {months.map((m, i) => <div key={m} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-[124px] w-full items-end justify-center gap-1"><i className="w-[38%] rounded-t-[4px] bg-brand-blue" style={{ height: `${income[i]}%` }}/><i className="w-[38%] rounded-t-[4px] bg-[#f3a27f]" style={{ height: `${costs[i]}%` }}/></div>
                <small className="text-[.6875rem] text-brand-muted">{m}</small>
              </div>)}
            </div>
          </Card>
          <Card title={t("Gewinn und Verlust · Dezember", "Profit and loss · December")}>
            <div className="grid gap-1.5 text-[.7rem]">
              {[[t("Erlöse", "Revenue"), eur(15800)], [t("Materialaufwand", "Cost of materials"), eur(-3200)], [t("Personalaufwand", "Personnel"), eur(-5400)], [t("Sonstiger Aufwand", "Other expenses"), eur(-1300)]].map(([k, v]) => <span key={k} className="flex justify-between text-brand-ink"><span>{k}</span><span>{v}</span></span>)}
              <span className="mt-1 flex justify-between pt-2 text-[.82rem] font-extrabold text-brand-navy [border-top:1px_solid_theme(colors.brand.line)]"><span>{t("Ergebnis", "Result")}</span><span>{eur(5900)}</span></span>
            </div>
          </Card>
        </div>
      </Frame>;
    }

    case "tax":
      return <Frame locale={locale} active={4} crumb={t("Steuern › Umsatzsteuer", "Taxes › VAT")} title={t("Umsatzsteuervoranmeldung (UVA)", "VAT return (UVA)")} action={<Button>{t("Prüfen und freigeben", "Review and approve")}</Button>}>
        <div className={grid2}>
          <Card title={t("Zeiträume 2026", "Periods 2026")}>
            <Table head={[t("Zeitraum", "Period"), t("Fällig", "Due"), "Status", t("Zahllast", "Payable")]} align={["l", "l", "l", "r"]} rows={[
              [t("November", "November"), formatDate("2027-01-15", locale, "medium"), <Pill key="r" tone="blue">{t("Bereit zur Prüfung", "Ready for review")}</Pill>, eur(2214.4)],
              [t("Oktober", "October"), formatDate("2026-12-15", locale, "medium"), <Pill key="g" tone="green">{t("Abgegeben", "Submitted")}</Pill>, eur(1876.2)],
              [t("September", "September"), formatDate("2026-11-16", locale, "medium"), <Pill key="g2" tone="green">{t("Abgegeben", "Submitted")}</Pill>, eur(1592)],
              [t("August", "August"), formatDate("2026-10-15", locale, "medium"), <Pill key="g3" tone="green">{t("Abgegeben", "Submitted")}</Pill>, eur(2031.8)],
            ]}/>
          </Card>
          <Card title={t("November · Kennzahlen", "November · Key figures")}>
            <div className="grid gap-1.5 text-[.7rem]">
              {[["KZ 000", t("Gesamtbetrag der Umsätze", "Total turnover"), eur(15800)], ["KZ 022", t(`davon ${pct(20)} Normalsteuersatz`, `of which at ${pct(20)} standard rate`), eur(15800)], ["", t(`Umsatzsteuer ${pct(20)}`, `VAT at ${pct(20)}`), eur(3160)], ["KZ 060", t("Vorsteuern", "Input VAT"), eur(-945.6)]].map(([kz, label, value]) => <span key={label} className="grid grid-cols-[52px_1fr_auto] gap-2 text-brand-ink"><b className="text-brand-blue">{kz}</b><span className="text-brand-muted">{label}</span><span>{value}</span></span>)}
              <span className="mt-1 flex justify-between pt-2 text-[.82rem] font-extrabold text-brand-navy [border-top:1px_solid_theme(colors.brand.line)]"><span>{t("Zahllast", "Payable")}</span><span>{eur(2214.4)}</span></span>
            </div>
            <span className="mt-3 flex items-center gap-2 rounded-[10px] bg-brand-blue-soft p-2.5 text-[.6875rem] text-brand-navy"><Icon name="users" size={14}/>{t("Für Ihre Steuerberatung freigegeben", "Shared with your tax adviser")}</span>
          </Card>
        </div>
      </Frame>;

    case "assets":
      return <Frame locale={locale} active={3} crumb={t("Finanzen › Anlagevermögen", "Finance › Fixed assets")} title={t("Anlagenverzeichnis", "Asset register")} action={<Button secondary>{t("Anlage hinzufügen", "Add asset")}</Button>}>
        <div className="mb-3.5 grid grid-cols-3 gap-3 down-680:grid-cols-1">
          <Kpi label={t("Anschaffungswert", "Acquisition cost")} value={eur(50500, 0)}/>
          <Kpi label={t("Abschreibung 2026", "Depreciation 2026")} value={eur(7210, 0)} note={t("linear", "straight-line")} tone="blue"/>
          <Kpi label={t("Buchwert", "Book value")} value={eur(36990, 0)}/>
        </div>
        <Card>
          <Table head={[t("Anlage", "Asset"), t("Angeschafft", "Acquired"), t("Nutzungsdauer", "Useful life"), t("AfA p. a.", "Depr. p.a."), t("Buchwert", "Book value")]} align={["l", "l", "r", "r", "r"]} rows={[
            [t("Firmenwagen E-Kombi", "Company car (EV)"), formatDate("2025-03-01", locale, "month"), t("8 Jahre", "8 years"), eur(4500), eur(27000)],
            [t("Notebooks (3 Stück)", "Laptops (3 units)"), formatDate("2026-01-01", locale, "month"), t("3 Jahre", "3 years"), eur(1800), eur(3600)],
            [t("Büroeinrichtung", "Office furniture"), formatDate("2023-09-01", locale, "month"), t("10 Jahre", "10 years"), eur(720), eur(4680)],
            [t("Registrierkasse mit Drucker", "Cash register with printer"), formatDate("2026-06-01", locale, "month"), t("5 Jahre", "5 years"), eur(380), eur(1710)],
          ]}/>
        </Card>
      </Frame>;

    case "teams-integrations":
      return <Frame locale={locale} active={5} crumb={t("Team › Rollen & Freigaben", "Team › Roles & approvals")} title={t("Team und Freigaben", "Team and approvals")} action={<Button secondary><Icon name="users" size={13}/>{t("Person einladen", "Invite person")}</Button>}>
        <div className={grid2}>
          <Card title={t("Mitglieder", "Members")}>
            <Table head={["Name", t("Rolle", "Role"), t("Freigaben", "Approvals")]} align={["l", "l", "r"]} rows={[
              ["Nina Steiner", t("Inhaberin", "Owner"), <Pill key="a" tone="green">{t("Alle", "All")}</Pill>],
              ["Lukas Berger", t("Buchhaltung", "Accounting"), <Pill key="b" tone="blue">{t("bis € 5.000", "up to €5,000")}</Pill>],
              ["Sara Huber", t("Vertrieb", "Sales"), <Pill key="c" tone="grey">{t("Keine", "None")}</Pill>],
              [t("Kanzlei Gruber", "Gruber tax office"), t("Steuerberatung", "Tax adviser"), <Pill key="d" tone="grey">{t("Lesen & prüfen", "Read & review")}</Pill>],
            ]}/>
          </Card>
          <div className="grid content-start gap-3.5">
            <Card title={t("Wartet auf Ihre Freigabe", "Awaiting your approval")}>
              <strong className="block text-[.76rem] text-brand-navy">ER-312 · Bürobedarf Huber</strong>
              <span className="block text-[.68rem] text-brand-muted">{eur(432)} · {t("eingereicht von Lukas Berger", "submitted by Lukas Berger")}</span>
              <span className="mt-3 flex gap-2"><Button><Icon name="check" size={13}/>{t("Freigeben", "Approve")}</Button><Button secondary>{t("Ablehnen", "Reject")}</Button></span>
            </Card>
            <Card title={t("Verbundene E-Mail", "Connected email")}>
              {[["Gmail", "rechnung@northstudio.at"], ["Outlook", "office@northstudio.at"]].map(([name, address]) => <span key={name} className="flex items-center justify-between py-1 text-[.7rem] text-brand-ink"><span><strong className="mr-1.5">{name}</strong><span className="text-brand-muted">{address}</span></span><Pill tone="green">{t("Verbunden", "Connected")}</Pill></span>)}
            </Card>
          </div>
        </div>
      </Frame>;

    default:
      return null;
  }
}
