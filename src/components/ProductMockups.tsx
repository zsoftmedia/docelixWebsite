import Image from "next/image";
import { Icon } from "./Icon";

export function DashboardMockup({ locale }: { locale: "de" | "en" }) {
  const de = locale === "de";
  return <figure className="hero-product-image">
    <Image
      src="/images/product/docelix-finance-dashboard.png"
      alt={de ? "Docelix Finanz-Dashboard auf Laptop und mobile Produktvorschau mit synthetischen Daten" : "Docelix finance dashboard on a laptop and mobile product preview with synthetic data"}
      width={1672}
      height={941}
      priority
      sizes="(max-width: 900px) 100vw, 58vw"
    />
    <figcaption>{de ? "Produktvorschau mit synthetischen Daten · Mobile Apps: Demnächst" : "Product preview with synthetic data · Mobile apps: Coming soon"}</figcaption>
  </figure>;
}

export function InvoiceReviewMockup({ locale }: { locale: "de" | "en" }) {
  const de = locale === "de";
  return <div className="invoice-mockup" aria-label={de ? "Beispiel einer Belegprüfung" : "Example of an invoice review"} role="img">
    <div className="invoice-source">
      <div className="source-toolbar"><span>{de ? "Originaldokument" : "Source document"}</span><small>invoice_1048.pdf · 1/1</small></div>
      <div className="paper">
        <div className="paper-brand">NORTH<br/><b>STUDIO</b></div><span className="paper-title">INVOICE</span>
        <div className="paper-meta"><span>Invoice no.<b>1048</b></span><span>Date<b>18.09.2026</b></span></div>
        <div className="paper-lines"><i/><i/><i/><i/></div>
        <div className="paper-total"><span>Total</span><b>€ 1,248.00</b></div>
      </div>
    </div>
    <div className="extract-panel">
      <div className="extract-head"><span className="ai-dot"><Icon name="spark" size={15}/></span><span><strong>{de ? "Erkannte Daten" : "Extracted data"}</strong><small>{de ? "Bereit zur Prüfung" : "Ready for review"}</small></span><em>94%</em></div>
      {[de ? "Lieferant" : "Supplier", de ? "Rechnungsnummer" : "Invoice number", de ? "Rechnungsdatum" : "Invoice date", de ? "Bruttobetrag" : "Gross amount"].map((label, i) => <label key={label}><span>{label}</span><div>{["North Studio GmbH", "1048", "18.09.2026", "€ 1.248,00"][i]}<Icon name="check" size={15}/></div></label>)}
      <div className="assign-box"><span>{de ? "Kategorie & Konto" : "Category & account"}</span><strong>{de ? "Fremdleistungen · 4900" : "External services · 4900"}</strong></div>
      <button type="button"><Icon name="check" size={17}/>{de ? "Prüfen und speichern" : "Review and save"}</button>
    </div>
  </div>;
}

export function FeatureVisual({ type, locale }: { type: string; locale: "de" | "en" }) {
  if (type === "incoming-invoices") return <InvoiceReviewMockup locale={locale}/>;
  if (type === "cash-register") return <figure className="cash-register-product-image">
    <Image
      src="/images/product/docelix-austrian-cash-register-rksv.png"
      alt={locale === "de" ? "Docelix Registrierkassen-Einrichtung mit RKSV-Belegdrucker und österreichischem Design" : "Docelix cash-register setup with an RKSV receipt printer and Austrian design"}
      width={1752}
      height={897}
      sizes="(max-width: 900px) 100vw, 1180px"
    />
    <figcaption>{locale === "de" ? "Docelix Registrierkasse · RKSV- und FinanzOnline-Einrichtung" : "Docelix cash register · RKSV and FinanzOnline setup"}</figcaption>
  </figure>;
  const titles: Record<string, [string, string]> = {
    documents: ["Angebot #AN-2048", "Quote #QT-2048"],
    "e-invoicing": ["E-Rechnung exportieren", "Export e-invoice"],
    "payment-management": ["Fälligkeiten & Mahnungen", "Due dates & reminders"],
    "banking-accounting": ["Transaktionen abstimmen", "Reconcile transactions"],
    finance: ["Finanzübersicht", "Finance overview"],
    tax: ["USt.-Zeitraum Q3", "VAT period Q3"],
    assets: ["Anlagenverzeichnis", "Asset register"],
    "teams-integrations": ["Team, Freigaben & E-Mail", "Team, approvals & email"],
    mobile: ["Mobile Produktvorschau", "Mobile product preview"]
  };
  const title = titles[type]?.[locale === "de" ? 0 : 1] || (locale === "de" ? "Docelix Arbeitsbereich" : "Docelix workspace");
  return <div className={`feature-visual visual-${type}`}>
    <div className="visual-top"><span className="mini-logo">D</span><span>{locale === "de" ? "Beispieldaten" : "Sample data"}</span><i>•••</i></div>
    <div className="visual-body">
      <div className="visual-sidebar"><i/><i/><i/><i/></div>
      <div className="visual-content"><span className="visual-kicker">DOCELIX WORKSPACE · {type === "mobile" || type === "cash-register" ? (locale === "de" ? "KONZEPT" : "CONCEPT") : (locale === "de" ? "SYNTHETISCHE DATEN" : "SYNTHETIC DATA")}</span><h3>{title}</h3><div className="visual-cards"><i/><i/><i/></div><div className="visual-table"><span/><span/><span/><span/></div></div>
    </div>
  </div>;
}
