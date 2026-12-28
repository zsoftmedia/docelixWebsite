import { formatDate } from "@/lib/dates";
import { formatCents, formatPercent } from "@/lib/numbers";
import type { Locale } from "@/lib/site";
import { Icon } from "./Icon";
import s from "./MobileAppMockup.styles";

/** Illustrative phone screen for the mobile-apps page: capturing a receipt, plus an approval and a due-date reminder. */
export function MobileAppMockup({ locale }: { locale: Locale }) {
  const de = locale === "de";
  return (
    <figure className="m-0">
      <div className={s.stage}>
        <div className={`${s.card} ${s.left}`} aria-hidden="true">
          <span className={s.iconBlue}><Icon name="bell" size={18} /></span>
          <span>
            <strong>{de ? "Rechnung INV-2047 fällig" : "Invoice INV-2047 due"}</strong>
            <small>{de ? "Alpen Works · € 2.180,00 · in 3 Tagen" : "Alpen Works · €2,180.00 · in 3 days"}</small>
          </span>
        </div>

        <div className={s.phone}>
          <div className={s.screen}>
            <span className={s.notch} aria-hidden="true" />
            <div className={s.status} aria-hidden="true"><span>9:41</span><span>5G ▮▮▮</span></div>
            <div className={s.appBar}>
              <span className={s.back} aria-hidden="true">←</span>
              <span className="text-center">
                <strong>{de ? "Beleg erfassen" : "Capture receipt"}</strong>
                <small>{de ? "Erkannt in 2 Sekunden" : "Recognised in 2 seconds"}</small>
              </span>
              <span className={s.back} aria-hidden="true">⋯</span>
            </div>
            <div className={s.receipt}>
              <span className={s.scanFrame} aria-hidden="true" />
              <b>BÜROBEDARF HUBER</b>
              <span>Mariahilfer Straße 12 · 1070 Wien</span>
              <div className={s.receiptLines} aria-hidden="true"><i /><i className="w-4/5" /><i className="w-3/5" /></div>
              <div className={s.receiptTotal}><span>{de ? "Summe" : "Total"}</span><span>{de ? "€ 432,00" : "€432.00"}</span></div>
            </div>
            <div className={s.fields}>
              <div><span><small>{de ? "Lieferant" : "Supplier"}</small><strong>Bürobedarf Huber</strong></span><span className={s.ok}><Icon name="check" size={12} /></span></div>
              <div><span><small>{de ? "Datum" : "Date"}</small><strong>{formatDate("2026-12-18", locale, "medium")}</strong></span><span className={s.ok}><Icon name="check" size={12} /></span></div>
              <div><span><small>{de ? `Betrag inkl. ${formatPercent(20, locale)} USt.` : `Amount incl. ${formatPercent(20, locale)} VAT`}</small><strong>{formatCents(43200, locale)}</strong></span><span className={s.ok}><Icon name="check" size={12} /></span></div>
            </div>
            <div className={s.action}><Icon name="check" size={15} />{de ? "Prüfen und speichern" : "Review and save"}</div>
          </div>
        </div>

        <div className={`${s.card} ${s.right}`} aria-hidden="true">
          <span className={s.iconGreen}><Icon name="check" size={18} /></span>
          <span>
            <strong>{de ? "Freigabe erteilt" : "Approval granted"}</strong>
            <small>{de ? "RE-2046 · North Studio · € 890,00" : "RE-2046 · North Studio · €890.00"}</small>
          </span>
        </div>
      </div>
      <figcaption className={s.caption}>
        {de ? "Vorschau der Docelix-App mit Beispieldaten" : "Preview of the Docelix app with sample data"}
      </figcaption>
    </figure>
  );
}
