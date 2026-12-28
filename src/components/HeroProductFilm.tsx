import { formatDate } from "@/lib/dates";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Locale } from "@/lib/site";
import { HeroFilmControl } from "./HeroFilmControl";
import s from "./HeroProductFilm.styles";
import { Icon, type IconName } from "./Icon";

/**
 * The hero "video": four product scenes on one CSS loop, rendered on the server. No video file, no image and no
 * animation library, so the hero costs no extra download and stays sharp at every width. Timing and reduced-motion
 * rules live in globals.css ("Hero product film"); the only script is the small pause button.
 *
 * Every timed element gets --at, the second in the loop at which it starts: scene × SCENE_SECONDS + offset.
 * SCENE_SECONDS × 4 must match --film-loop in globals.css.
 */
const SCENE_SECONDS = 4.5;
const at = (scene: number, offset = 0) => ({ "--at": `${scene * SCENE_SECONDS + offset}s` }) as CSSProperties;

// The static frame shown when the visitor prefers reduced motion.
const STATIC_SCENE = 0;

const copy = {
  de: {
    description:
      "Kurzer Ablauf mit Beispieldaten: Ein Beleg wird hochgeladen und von der KI ausgelesen, eine Rechnung wird erstellt und versendet, die Zahlung wird automatisch zugeordnet und die Umsatzsteuer für den Monat ist bereit.",
    steps: [
      { label: "Belege erfassen", text: "Hochladen oder weiterleiten, die KI liest alle Angaben aus." },
      { label: "Rechnung senden", text: "In Minuten erstellt und als PDF oder E-Rechnung versendet." },
      { label: "Bezahlt werden", text: "Zahlungseingänge werden der Rechnung automatisch zugeordnet." },
      { label: "Überblick & UVA", text: "Umsatz, offene Posten und Umsatzsteuer auf einen Blick." },
    ],
    urls: ["app.docelix.at/belege", "app.docelix.at/rechnungen/neu", "app.docelix.at/rechnungen", "app.docelix.at/berichte"],
    nav: ["Belege", "Rechnung", "Rechnungen", "Berichte"],
    company: "Muster GmbH",
    capture: {
      title: "Beleg erfassen",
      sub: "PDF, Foto oder E-Mail-Weiterleitung",
      chip: "KI liest aus …",
      file: "rechnung-alpen-office.pdf",
      size: "248 KB · hochgeladen",
      paperLabel: "Rechnung",
      lines: ["Büromaterial", "Druckerpapier", "Toner"],
      total: "Gesamt",
      fields: ["Lieferant", "Rechnungsnr.", "Datum", "Netto", "USt 20 %", "Gesamt"],
      confidence: "98 % sicher",
      category: "Kategorie: Büromaterial",
    },
    invoice: {
      title: "Neue Rechnung",
      draft: "Entwurf",
      billTo: "Rechnung an",
      city: "4020 Linz",
      due: "Fällig",
      dueValue: "in 14 Tagen",
      cols: ["Beschreibung", "Menge", "Preis", "Betrag"],
      items: [["Beratung", "12 h"], ["Einrichtung", "1"]],
      net: "Netto",
      vat: "USt 20 %",
      total: "Gesamt",
      send: "Rechnung senden",
      sent: "Gesendet",
      sentSub: "PDF + E-Rechnung",
    },
    paid: {
      title: "Rechnungen",
      sub: "Dezember 2026",
      open: "Offen",
      sentChip: "Gesendet",
      paidChip: "Bezahlt",
      dueChip: "Fällig in 3 Tagen",
      received: "Zahlung eingegangen",
      matched: "automatisch zugeordnet",
    },
    report: {
      title: "Überblick",
      sub: "Dezember 2026",
      kpis: ["Umsatz", "Offen", "USt-Zahllast"],
      chart: "Umsatz der letzten 6 Monate",
      months: ["Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      vatLabel: "Umsatzsteuervoranmeldung",
      vatTitle: "UVA Dezember 2026",
      vatRows: ["Umsatzsteuer", "Vorsteuer", "Zahllast"],
      ready: "Bereit für FinanzOnline",
      live: "Live aktualisiert",
    },
    pause: "Animation anhalten",
    play: "Animation abspielen",
  },
  en: {
    description:
      "A short walkthrough with sample data: a receipt is uploaded and read by AI, an invoice is created and sent, the payment is matched automatically and the month's VAT return is ready.",
    steps: [
      { label: "Capture receipts", text: "Upload or forward them, AI reads every detail." },
      { label: "Send invoices", text: "Created in minutes, sent as PDF or e-invoice." },
      { label: "Get paid", text: "Incoming payments are matched to the invoice automatically." },
      { label: "Overview & VAT", text: "Revenue, open items and VAT at a glance." },
    ],
    urls: ["app.docelix.at/receipts", "app.docelix.at/invoices/new", "app.docelix.at/invoices", "app.docelix.at/reports"],
    nav: ["Receipts", "New invoice", "Invoices", "Reports"],
    company: "Sample Ltd",
    capture: {
      title: "Capture a receipt",
      sub: "PDF, photo or email forward",
      chip: "AI is reading …",
      file: "invoice-alpen-office.pdf",
      size: "248 KB · uploaded",
      paperLabel: "Invoice",
      lines: ["Office supplies", "Printer paper", "Toner"],
      total: "Total",
      fields: ["Supplier", "Invoice no.", "Date", "Net", "VAT 20 %", "Total"],
      confidence: "98 % confidence",
      category: "Category: Office supplies",
    },
    invoice: {
      title: "New invoice",
      draft: "Draft",
      billTo: "Bill to",
      city: "4020 Linz, Austria",
      due: "Due",
      dueValue: "in 14 days",
      cols: ["Description", "Qty", "Price", "Amount"],
      items: [["Consulting", "12 h"], ["Setup", "1"]],
      net: "Net",
      vat: "VAT 20 %",
      total: "Total",
      send: "Send invoice",
      sent: "Sent",
      sentSub: "PDF + e-invoice",
    },
    paid: {
      title: "Invoices",
      sub: "December 2026",
      open: "Open",
      sentChip: "Sent",
      paidChip: "Paid",
      dueChip: "Due in 3 days",
      received: "Payment received",
      matched: "matched automatically",
    },
    report: {
      title: "Overview",
      sub: "December 2026",
      kpis: ["Revenue", "Open", "VAT payable"],
      chart: "Revenue, last 6 months",
      months: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      vatLabel: "VAT return (UVA)",
      vatTitle: "December 2026",
      vatRows: ["Output VAT", "Input VAT", "Payable"],
      ready: "Ready for FinanzOnline",
      live: "Updated live",
    },
    pause: "Pause animation",
    play: "Play animation",
  },
} as const;

const navIcons: IconName[] = ["scan", "file", "send", "chart"];
// Revenue per month in cents, July to December; December matches the revenue tile.
const revenueCents = [3184000, 3620000, 2975000, 4110000, 3890000, 4832000];

export function HeroProductFilm({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const t = copy[de ? "de" : "en"];
  const money = (cents: number, digits = 2) =>
    new Intl.NumberFormat(de ? "de-AT" : "en-IE", { style: "currency", currency: "EUR", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(cents / 100);
  const maxRevenue = Math.max(...revenueCents);
  const scene = (index: number) => ({ className: s.scene, style: at(index), "data-static": index === STATIC_SCENE || undefined });

  return <div className={s.visual} data-film="">
    <p className="sr-only">{t.description}</p>
    <HeroFilmControl className={s.control} pauseLabel={t.pause} playLabel={t.play} />

    <div className={s.window} aria-hidden="true">
      <div className={s.titlebar}>
        <span className={s.dots}><i /><i /><i /></span>
        <span className={s.url}>
          {t.urls.map((url, index) => <span key={url} className="film-scene" style={at(index)} data-static={index === STATIC_SCENE || undefined}>
            <svg className={s.lock} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
            {url}
          </span>)}
        </span>
        <span className={s.titleSpacer} />
      </div>

      <div className={s.body}>
        <div className={s.sidebar}>
          {/* Same file and sizes as the header logo, so the browser reuses the download. */}
          <span className={s.brand}><Image src="/images/brand/docelix-logo.png" alt="" width={1879} height={462} sizes="(max-width: 680px) 136px, (max-width: 1450px) 150px, 176px" /></span>
          <ul className={s.nav}>
            <li className={s.navIndicator} />
            {t.nav.map((item, index) => <li key={item} className={s.navItem}><Icon name={navIcons[index]} size={16} />{item}</li>)}
          </ul>
          <span className={s.company}><b>MG</b>{t.company}</span>
        </div>

        <div className={s.stage}>
          {/* Scene 1: a receipt is uploaded and read by AI */}
          <div {...scene(0)}>
            <div className={s.head}>
              <div><b className={s.title}>{t.capture.title}</b><span className={s.sub}>{t.capture.sub}</span></div>
              <span className={`${s.chip} ${s.chipBlue}`}><Icon name="spark" size={14} />{t.capture.chip}</span>
            </div>
            <div className={s.captureGrid}>
              <div className={s.paper} style={at(0, 0.2)}>
                <div className={s.paperHead}><span className={s.paperLogo} /><div><b>Alpen Office GmbH</b><span className="block text-[.88em] text-[#53697d]">AO-2026-0418</span></div></div>
                <span className={s.paperLabel}>{t.capture.paperLabel}</span>
                {t.capture.lines.map((line, index) => <div key={line} className={s.paperLine}><span>{line}</span><span>{money([68000, 21000, 35000][index])}</span></div>)}
                <div className={s.paperLine}><span>{t.capture.fields[4]}</span><span>{money(24800)}</span></div>
                <div className={s.paperTotal}><span>{t.capture.total}</span><span>{money(148800)}</span></div>
                <span className={s.scan} />
              </div>
              <div className={s.captureSide}>
                <div className={s.upload}>
                  <Icon name="file" size={22} />
                  <div className={s.uploadText}><b>{t.capture.file}</b><span>{t.capture.size}</span><span className={s.track}><span className={s.trackFill} style={at(0, 0.4)} /></span></div>
                </div>
                <div className={s.fields}>
                  {[["Alpen Office GmbH"], ["AO-2026-0418"], [formatDate("2026-12-18", locale, "medium")], [money(124000)], [money(24800)], [money(148800)]].map(([value], index) =>
                    <div key={t.capture.fields[index]} className={s.field} style={at(0, 1.5 + index * 0.22)}><span>{t.capture.fields[index]}</span><b>{value}</b></div>)}
                </div>
                <div className={s.chipsRow}>
                  <span className={`${s.chip} ${s.chipGreen} film-pop`} style={at(0, 2.9)}><Icon name="check" size={14} />{t.capture.confidence}</span>
                  <span className={`${s.chip} ${s.chipGrey} film-pop`} style={at(0, 3.1)}>{t.capture.category}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Scene 2: an invoice is written and sent */}
          <div {...scene(1)}>
            <div className={s.head}>
              <div><b className={s.title}>{t.invoice.title}</b><span className={s.sub}>INV-2026-0112</span></div>
              <span className={`${s.chip} ${s.chipGrey}`}>{t.invoice.draft}</span>
            </div>
            <div className={s.card}>
              <div className={s.billTo} style={at(1, 0.3)}>
                <div><span>{t.invoice.billTo}</span><b>Berger Bau KG</b><span>{t.invoice.city}</span></div>
                <div><span>{t.invoice.due}</span><b>{t.invoice.dueValue}</b></div>
              </div>
              <div className={s.table}>
                <div className={`${s.tr} ${s.th}`}>{t.invoice.cols.map((col) => <span key={col}>{col}</span>)}</div>
                {[{ item: t.invoice.items[0], price: money(9500), amount: money(114000) }, { item: t.invoice.items[1], price: money(216000), amount: money(216000) }].map(({ item: [name, qty], price, amount }, index) =>
                  <div key={name} className={`${s.tr} film-rise`} style={at(1, 0.7 + index * 0.4)}><span>{name}</span><span>{qty}</span><span>{price}</span><span>{amount}</span></div>)}
              </div>
              <div className={s.totals} style={at(1, 1.6)}>
                <div><span>{t.invoice.net}</span><span>{money(330000)}</span></div>
                <div><span>{t.invoice.vat}</span><span>{money(66000)}</span></div>
                <div><span>{t.invoice.total}</span><span>{money(396000)}</span></div>
              </div>
              <div className={s.sendRow}>
                <span className={s.sendButton} style={at(1, 2.3)}><Icon name="send" size={15} />{t.invoice.send}</span>
                <span className={s.toast} style={at(1, 2.6)}><span className={s.toastIcon}><Icon name="check" size={15} /></span><span><b>{t.invoice.sent}</b><span className="toast-sub"> · {t.invoice.sentSub}</span></span></span>
              </div>
            </div>
          </div>

          {/* Scene 3: the payment arrives and is matched to the invoice */}
          <div {...scene(2)}>
            <div className={s.head}>
              <div><b className={s.title}>{t.paid.title}</b><span className={s.sub}>{t.paid.sub}</span></div>
              <span className={`${s.chip} ${s.chipOrange}`}>{t.paid.open} {money(642000)}</span>
            </div>
            <div className={s.list}>
              {[
                ["INV-2026-0112", "Berger Bau KG", 396000, "match"],
                ["INV-2026-0111", "Huber & Partner OG", 128000, "paid"],
                ["INV-2026-0110", "Hotel Alpenblick", 246000, "due"],
                ["INV-2026-0109", "Weber Design", 68000, "paid"],
              ].map(([number, customer, cents, state], index) => <div key={number} className={s.row} style={at(2, 0.25 + index * 0.15)}>
                <span className={s.rowCell}>{number}</span>
                <span className={`${s.rowCell} text-[#0b2b4a]`}>{customer}</span>
                <span className={s.rowCell}>{money(cents as number)}</span>
                <span className={s.status}>
                  {state === "match" && <>
                    <span className={`${s.chip} ${s.chipBlue} film-hide`} style={at(2, 1.7)}>{t.paid.sentChip}</span>
                    <span className={`${s.chip} ${s.chipGreen} film-pop`} style={at(2, 1.7)}><Icon name="check" size={13} />{t.paid.paidChip}</span>
                  </>}
                  {state === "paid" && <span className={`${s.chip} ${s.chipGreen}`}><Icon name="check" size={13} />{t.paid.paidChip}</span>}
                  {state === "due" && <span className={`${s.chip} ${s.chipOrange}`}>{t.paid.dueChip}</span>}
                </span>
                {state === "match" && <span className={s.rowFlash} style={at(2, 1.7)} />}
              </div>)}
            </div>
            <span className={`${s.toast} ${s.bankToast}`} style={at(2, 2)}>
              <span className={s.toastIcon}><Icon name="bank" size={15} /></span>
              <span><b>{t.paid.received}</b> · {money(396000)}<span className="block">Berger Bau KG → INV-2026-0112, {t.paid.matched}</span></span>
            </span>
          </div>

          {/* Scene 4: the month and the VAT return at a glance */}
          <div {...scene(3)}>
            <div className={s.head}>
              <div><b className={s.title}>{t.report.title}</b><span className={s.sub}>{t.report.sub}</span></div>
              <span className={`${s.chip} ${s.chipBlue}`}><Icon name="clock" size={14} />{t.report.live}</span>
            </div>
            <div className={s.kpis}>
              {[4832000, 642000, 318400].map((cents, index) => <div key={t.report.kpis[index]} className={s.kpi} style={at(3, 0.3 + index * 0.18)}><span>{t.report.kpis[index]}</span><b>{money(cents, 0)}</b></div>)}
            </div>
            <div className={s.reportGrid}>
              <div className={s.chart}>
                <span>{t.report.chart}</span>
                <div className={s.bars}>
                  {revenueCents.map((cents, index) => <div key={t.report.months[index]} className={s.bar}>
                    <i className="film-grow" style={{ ...at(3, 0.6 + index * 0.12), height: `${Math.round((cents / maxRevenue) * 100)}%` }} />
                    <span>{t.report.months[index]}</span>
                  </div>)}
                </div>
              </div>
              <div className={s.vat} style={at(3, 1.8)}>
                <span>{t.report.vatLabel}</span>
                <b>{t.report.vatTitle}</b>
                <div className={s.vatRows}>
                  <div><span>{t.report.vatRows[0]}</span><b>{money(966400)}</b></div>
                  <div><span>{t.report.vatRows[1]}</span><b>{money(-648000)}</b></div>
                  <div><span>{t.report.vatRows[2]}</span><b>{money(318400)}</b></div>
                </div>
                <span className={`${s.chip} ${s.chipGreen} film-pop self-start`} style={at(3, 2.5)}><Icon name="shield" size={14} />{t.report.ready}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ol className={s.rail}>
      {t.steps.map((step, index) => <li key={step.label} className={s.step} data-static={index === STATIC_SCENE || undefined}>
        <span className={s.stepTrack}><span className={s.stepFill} style={at(index)} /></span>
        <span className={s.stepHead}>
          <span className={s.badge} aria-hidden="true">{index + 1}<span className={s.badgeOn} style={at(index)}>{index + 1}</span></span>
          <span className={s.stepLabel}>{step.label}</span>
        </span>
        <span className={s.stepText}>{step.text}</span>
      </li>)}
    </ol>
  </div>;
}
