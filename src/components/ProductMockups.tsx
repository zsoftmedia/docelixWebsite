import { formatDate } from "@/lib/dates";
import { formatPercent } from "@/lib/numbers";
import {
  twAiDot,
  twAssignBox,
  twCashRegisterProductImage,
  twExtractHead,
  twExtractPanel,
  twInvoiceMockup,
  twInvoiceSource,
  twPaper,
  twPaperBrand,
  twPaperLines,
  twPaperMeta,
  twPaperTitle,
  twPaperTotal,
  twSourceToolbar,
} from "@/styles/ProductMockups";
import Image from "next/image";
import { Icon } from "./Icon";
import { MobileAppMockup } from "./MobileAppMockup";
import { FeatureScreen } from "./FeatureScreens";

export function InvoiceReviewMockup({ locale }: { locale: "de" | "en" }) {
  const de = locale === "de";
  return <div className={twInvoiceMockup} aria-label={de ? "Beispiel einer Belegprüfung" : "Example of an invoice review"} role="img">
    <div className={twInvoiceSource}>
      <div className={twSourceToolbar}><span>{de ? "Originaldokument" : "Source document"}</span><small>invoice_1048.pdf · 1/1</small></div>
      <div className={twPaper}>
        <div className={twPaperBrand}>NORTH<br/><b>STUDIO</b></div><span className={twPaperTitle}>INVOICE</span>
        <div className={twPaperMeta}><span>Invoice no.<b>1048</b></span><span>Date<b>{formatDate("2026-09-18", locale, "medium")}</b></span></div>
        <div className={twPaperLines}><i/><i/><i/><i/></div>
        <div className={twPaperTotal}><span>Total</span><b>€ 1,248.00</b></div>
      </div>
    </div>
    <div className={twExtractPanel}>
      <div className={twExtractHead}><span className={twAiDot}><Icon name="spark" size={15}/></span><span><strong>{de ? "Erkannte Daten" : "Extracted data"}</strong><small>{de ? "Bereit zur Prüfung" : "Ready for review"}</small></span><em>{formatPercent(94, locale)}</em></div>
      {[de ? "Lieferant" : "Supplier", de ? "Rechnungsnummer" : "Invoice number", de ? "Rechnungsdatum" : "Invoice date", de ? "Bruttobetrag" : "Gross amount"].map((label, i) => <div className="field" key={label}><span>{label}</span><div>{["North Studio GmbH", "1048", formatDate("2026-09-18", locale, "medium"), "€ 1.248,00"][i]}<Icon name="check" size={15}/></div></div>)}
      <div className={twAssignBox}><span>{de ? "Kategorie & Konto" : "Category & account"}</span><strong>{de ? "Fremdleistungen · 4900" : "External services · 4900"}</strong></div>
      <span className="mock-button"><Icon name="check" size={17}/>{de ? "Prüfen und speichern" : "Review and save"}</span>
    </div>
  </div>;
}

export function FeatureVisual({ type, locale }: { type: string; locale: "de" | "en" }) {
  if (type === "purchase-invoices") return <InvoiceReviewMockup locale={locale}/>;
  if (type === "mobile") return <MobileAppMockup locale={locale}/>;
  if (type === "cash-register") return <figure className={twCashRegisterProductImage}>
    <Image
      src="/images/product/docelix-austrian-cash-register-rksv.png"
      alt={locale === "de" ? "Docelix Registrierkassen-Einrichtung mit RKSV-Belegdrucker und österreichischem Design" : "Docelix cash-register setup with an RKSV receipt printer and Austrian design"}
      width={1752}
      height={897}
      sizes="(max-width: 900px) 100vw, 1280px"
    />
    <figcaption>{locale === "de" ? "Docelix Registrierkasse · RKSV- und FinanzOnline-Einrichtung" : "Docelix cash register · RKSV and FinanzOnline setup"}</figcaption>
  </figure>;
  return <FeatureScreen type={type} locale={locale}/>;
}
