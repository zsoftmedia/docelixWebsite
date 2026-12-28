"use client";

import { twEyebrow, twSectionBlock, twSectionShell } from "@/styles/shared";
import {
  twVatCalculator,
  twVatCalculatorPartBreakdown,
  twVatCalculatorPartChoice,
  twVatCalculatorPartControls,
  twVatCalculatorPartDisclaimer,
  twVatCalculatorPartIntro,
  twVatCalculatorPartPanel,
  twVatCalculatorPartResult,
  twVatCalculatorPartResultMain,
  twVatCalculatorPartTabs,
  twVatCalculatorSection,
  twVatField,
  twVatFieldVariantAmount,
} from "@/styles/VatCalculator";
import { useState } from "react";
import type { Locale } from "@/lib/site";
import { formatCents, formatPercent, netFromGrossCents, parseAmountToCents, rateToBasisPoints, vatFromNetCents } from "@/lib/numbers";

type RateKind = "standard" | "reduced" | "super-reduced" | "parking" | "zero";
type VatRate = { value: number; kind: RateKind };
type VatCountry = { code: string; name: string; nameDe: string; currency: "EUR" | "GBP"; rates: VatRate[] };

const vatCountries: VatCountry[] = [
  { code: "AT", name: "Austria", nameDe: "Österreich", currency: "EUR", rates: [{ value: 20, kind: "standard" }, { value: 10, kind: "reduced" }, { value: 13, kind: "reduced" }, { value: 4.9, kind: "reduced" }] },
  { code: "BE", name: "Belgium", nameDe: "Belgien", currency: "EUR", rates: [{ value: 21, kind: "standard" }, { value: 6, kind: "reduced" }, { value: 12, kind: "reduced" }] },
  { code: "BG", name: "Bulgaria", nameDe: "Bulgarien", currency: "EUR", rates: [{ value: 20, kind: "standard" }, { value: 9, kind: "reduced" }] },
  { code: "CY", name: "Cyprus", nameDe: "Zypern", currency: "EUR", rates: [{ value: 19, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 9, kind: "reduced" }, { value: 3, kind: "super-reduced" }] },
  { code: "CZ", name: "Czechia", nameDe: "Tschechien", currency: "EUR", rates: [{ value: 21, kind: "standard" }, { value: 12, kind: "reduced" }, { value: 0, kind: "zero" }] },
  { code: "DE", name: "Germany", nameDe: "Deutschland", currency: "EUR", rates: [{ value: 19, kind: "standard" }, { value: 7, kind: "reduced" }] },
  { code: "DK", name: "Denmark", nameDe: "Dänemark", currency: "EUR", rates: [{ value: 25, kind: "standard" }, { value: 0, kind: "zero" }] },
  { code: "EE", name: "Estonia", nameDe: "Estland", currency: "EUR", rates: [{ value: 24, kind: "standard" }, { value: 9, kind: "reduced" }] },
  { code: "FI", name: "Finland", nameDe: "Finnland", currency: "EUR", rates: [{ value: 25.5, kind: "standard" }, { value: 10, kind: "reduced" }, { value: 13.5, kind: "reduced" }] },
  { code: "FR", name: "France", nameDe: "Frankreich", currency: "EUR", rates: [{ value: 20, kind: "standard" }, { value: 5.5, kind: "reduced" }, { value: 10, kind: "reduced" }, { value: 2.1, kind: "super-reduced" }] },
  { code: "GR", name: "Greece", nameDe: "Griechenland", currency: "EUR", rates: [{ value: 24, kind: "standard" }, { value: 6, kind: "reduced" }, { value: 13, kind: "reduced" }, { value: 17, kind: "reduced" }, { value: 4, kind: "super-reduced" }] },
  { code: "HR", name: "Croatia", nameDe: "Kroatien", currency: "EUR", rates: [{ value: 25, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 13, kind: "reduced" }] },
  { code: "HU", name: "Hungary", nameDe: "Ungarn", currency: "EUR", rates: [{ value: 27, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 18, kind: "reduced" }] },
  { code: "IE", name: "Ireland", nameDe: "Irland", currency: "EUR", rates: [{ value: 23, kind: "standard" }, { value: 9, kind: "reduced" }, { value: 13.5, kind: "reduced" }] },
  { code: "IT", name: "Italy", nameDe: "Italien", currency: "EUR", rates: [{ value: 22, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 10, kind: "reduced" }, { value: 4, kind: "super-reduced" }] },
  { code: "LT", name: "Lithuania", nameDe: "Litauen", currency: "EUR", rates: [{ value: 21, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 12, kind: "reduced" }] },
  { code: "LU", name: "Luxembourg", nameDe: "Luxemburg", currency: "EUR", rates: [{ value: 17, kind: "standard" }, { value: 8, kind: "reduced" }, { value: 3, kind: "super-reduced" }, { value: 14, kind: "parking" }] },
  { code: "LV", name: "Latvia", nameDe: "Lettland", currency: "EUR", rates: [{ value: 21, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 12, kind: "reduced" }] },
  { code: "MT", name: "Malta", nameDe: "Malta", currency: "EUR", rates: [{ value: 18, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 7, kind: "reduced" }, { value: 12, kind: "parking" }] },
  { code: "NL", name: "Netherlands", nameDe: "Niederlande", currency: "EUR", rates: [{ value: 21, kind: "standard" }, { value: 9, kind: "reduced" }] },
  { code: "PL", name: "Poland", nameDe: "Polen", currency: "EUR", rates: [{ value: 23, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 8, kind: "reduced" }] },
  { code: "PT", name: "Portugal", nameDe: "Portugal", currency: "EUR", rates: [{ value: 23, kind: "standard" }, { value: 6, kind: "reduced" }, { value: 13, kind: "reduced" }] },
  { code: "RO", name: "Romania", nameDe: "Rumänien", currency: "EUR", rates: [{ value: 21, kind: "standard" }, { value: 11, kind: "reduced" }] },
  { code: "SE", name: "Sweden", nameDe: "Schweden", currency: "EUR", rates: [{ value: 25, kind: "standard" }, { value: 6, kind: "reduced" }, { value: 12, kind: "reduced" }] },
  { code: "SI", name: "Slovenia", nameDe: "Slowenien", currency: "EUR", rates: [{ value: 22, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 9.5, kind: "reduced" }] },
  { code: "SK", name: "Slovakia", nameDe: "Slowakei", currency: "EUR", rates: [{ value: 23, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 19, kind: "reduced" }] },
  { code: "ES", name: "Spain", nameDe: "Spanien", currency: "EUR", rates: [{ value: 21, kind: "standard" }, { value: 10, kind: "reduced" }, { value: 4, kind: "super-reduced" }] },
  { code: "UK", name: "United Kingdom", nameDe: "Vereinigtes Königreich", currency: "GBP", rates: [{ value: 20, kind: "standard" }, { value: 5, kind: "reduced" }, { value: 0, kind: "zero" }] },
];

const officialRatesUrl = "https://europa.eu/youreurope/business/finance-and-tax/vat/vat-rules-rates/index_en.htm";
const sourceForCountry = (code: string) => code === "DE"
    ? "https://www.gesetze-im-internet.de/ustg_1980/__12.html"
    : code === "UK"
      ? "https://www.gov.uk/vat-rates"
      : officialRatesUrl;

export function VatCalculator({ locale }: { locale: Locale }) {
  const de = locale === "de";
  const [countryCode, setCountryCode] = useState("AT");
  const [rate, setRate] = useState(20);
  const [mode, setMode] = useState<"invoice" | "payable">("invoice");
  const [calculation, setCalculation] = useState<"add" | "extract">("add");
  const [amount, setAmount] = useState("1000");
  const [inputVat, setInputVat] = useState("0");
  const country = vatCountries.find((item) => item.code === countryCode) || vatCountries[0];
  const selectedRate = country.rates.find((item) => rateToBasisPoints(item.value) === rateToBasisPoints(rate)) || country.rates[0];
  // All arithmetic runs in integer cents and basis points, rounded once per line like an
  // invoice, so net + VAT always equals gross on screen.
  const amountCents = parseAmountToCents(amount, locale);
  const inputVatCents = parseAmountToCents(inputVat, locale);
  const amountValue = amountCents ?? 0;
  const inputVatValue = inputVatCents ?? 0;
  const basisPoints = rateToBasisPoints(selectedRate.value);
  const invoiceNet = calculation === "add" ? amountValue : netFromGrossCents(amountValue, basisPoints);
  const invoiceVat = calculation === "add" ? vatFromNetCents(amountValue, basisPoints) : amountValue - invoiceNet;
  const invoiceGross = invoiceNet + invoiceVat;
  const outputVat = vatFromNetCents(amountValue, basisPoints);
  const vatDue = outputVat - inputVatValue;
  const money = (cents: number) => formatCents(cents, locale, { currency: country.currency });
  const percent = (value: number) => formatPercent(value, locale);
  const countryName = de ? country.nameDe : country.name;
  const invalidHint = de ? "Bitte einen gültigen Betrag eingeben, z. B. 1.250,50" : "Please enter a valid amount, e.g. 1,250.50";
  const invalid = (text: string, cents: number | null) => cents === null && text.trim() !== "";
  const rateKind = (kind: RateKind) => ({
    standard: de ? "Regelsteuersatz" : "Standard rate",
    reduced: de ? "Ermäßigter Satz" : "Reduced rate",
    "super-reduced": de ? "Stark ermäßigter Satz" : "Super-reduced rate",
    parking: de ? "Übergangssatz" : "Parking rate",
    zero: de ? "Nullsatz" : "Zero rate",
  })[kind];

  return <section className={`${twVatCalculatorSection} ${twSectionBlock}`} aria-labelledby="vat-calculator-title">
    <div className={`${twVatCalculator} ${twSectionShell}`}>
      <header className={twVatCalculatorPartIntro} data-reveal>
        <span className={twEyebrow}>{de ? "Kostenloses Finanz-Tool" : "Free finance tool"}</span>
        <h2 id="vat-calculator-title">{de ? "Umsatzsteuer einfach berechnen." : "Calculate VAT with clarity."}</h2>
        <p>{de ? "Land und Steuersatz auswählen, Betrag eingeben und sofort eine Orientierung zu Rechnung und möglicher Zahllast erhalten." : "Choose a country and rate, enter an amount, and get an instant estimate for your invoice or possible VAT due."}</p>
      </header>

      <div className={twVatCalculatorPartPanel} data-reveal>
        <div className={twVatCalculatorPartTabs} role="group" aria-label={de ? "Berechnungsart" : "Calculation type"}>
          <button type="button" className={mode === "invoice" ? "is-active" : ""} aria-pressed={mode === "invoice"} onClick={() => setMode("invoice")}>{de ? "Rechnung berechnen" : "Calculate an invoice"}</button>
          <button type="button" className={mode === "payable" ? "is-active" : ""} aria-pressed={mode === "payable"} onClick={() => setMode("payable")}>{de ? "Voraussichtliche Zahllast" : "Estimate VAT due"}</button>
        </div>

        <div className={twVatCalculatorPartControls}>
          <label className={twVatField}><span>{de ? "Land" : "Country"}</span><select name="vat-country" value={countryCode} onChange={(event) => {
            const nextCountry = vatCountries.find((item) => item.code === event.target.value) || vatCountries[0];
            setCountryCode(nextCountry.code);
            setRate(nextCountry.rates.find((item) => item.kind === "standard")?.value || nextCountry.rates[0].value);
          }}>{vatCountries.map((item) => <option value={item.code} key={item.code}>{de ? item.nameDe : item.name}</option>)}</select></label>
          <label className={twVatField}><span>{de ? "Umsatzsteuersatz" : "VAT rate"}</span><select name="vat-rate" value={String(rateToBasisPoints(selectedRate.value))} onChange={(event) => setRate(Number(event.target.value) / 100)}>{country.rates.map((item) => <option value={rateToBasisPoints(item.value)} key={item.value}>{rateKind(item.kind)} · {percent(item.value)}</option>)}</select></label>
        </div>

        {mode === "invoice" ? <>
          <div className={twVatCalculatorPartChoice} role="group" aria-label={de ? "Rechenweg" : "Calculation direction"}>
            <button type="button" className={calculation === "add" ? "is-active" : ""} aria-pressed={calculation === "add"} onClick={() => setCalculation("add")}>{de ? "USt. aufschlagen · Netto zu Brutto" : "Add VAT · Net to gross"}</button>
            <button type="button" className={calculation === "extract" ? "is-active" : ""} aria-pressed={calculation === "extract"} onClick={() => setCalculation("extract")}>{de ? "USt. herausrechnen · Brutto zu Netto" : "Extract VAT · Gross to net"}</button>
          </div>
          <label className={`${twVatField} ${twVatFieldVariantAmount}`}><span>{calculation === "add" ? (de ? "Nettobetrag" : "Net amount") : (de ? "Bruttobetrag" : "Gross amount")} ({country.currency})</span><input name="vat-amount" type="text" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} aria-invalid={invalid(amount, amountCents) || undefined} aria-describedby="vat-amount-hint"/><small id="vat-amount-hint">{invalid(amount, amountCents) ? invalidHint : calculation === "add" ? (de ? "Betrag vor Umsatzsteuer" : "Amount before VAT") : (de ? "Betrag inklusive Umsatzsteuer" : "Amount including VAT")}</small></label>
          <div className={twVatCalculatorPartResult} aria-live="polite">
            <div className={twVatCalculatorPartResultMain}><span>{de ? "Umsatzsteuer" : "VAT amount"}</span><strong className="value-pop" key={`${mode}-${money(invoiceVat)}`}>{money(invoiceVat)}</strong><small>{money(invoiceGross)} {de ? "brutto" : "including VAT"}</small></div>
            <dl className={twVatCalculatorPartBreakdown}><div><dt>{de ? "Netto" : "Net"}</dt><dd>{money(invoiceNet)}</dd></div><div><dt>{de ? "USt." : "VAT"} · {percent(selectedRate.value)}</dt><dd>{money(invoiceVat)}</dd></div><div><dt>{de ? "Brutto" : "Gross"}</dt><dd>{money(invoiceGross)}</dd></div></dl>
          </div>
        </> : <>
          <label className={`${twVatField} ${twVatFieldVariantAmount}`}><span>{de ? "Steuerpflichtiger Nettoumsatz" : "Taxable net sales"} ({country.currency})</span><input name="vat-net-sales" type="text" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} aria-invalid={invalid(amount, amountCents) || undefined} aria-describedby="vat-net-sales-hint"/><small id="vat-net-sales-hint">{invalid(amount, amountCents) ? invalidHint : de ? "Umsatz vor Umsatzsteuer für den betrachteten Zeitraum" : "Sales before VAT for the period you are estimating"}</small></label>
          <label className={`${twVatField} ${twVatFieldVariantAmount}`}><span>{de ? "Abziehbare Vorsteuer laut Eingangsbelegen" : "Deductible input VAT from purchase invoices"} ({country.currency})</span><input name="vat-input-tax" type="text" inputMode="decimal" value={inputVat} onChange={(event) => setInputVat(event.target.value)} aria-invalid={invalid(inputVat, inputVatCents) || undefined} aria-describedby="vat-input-tax-hint"/><small id="vat-input-tax-hint">{invalid(inputVat, inputVatCents) ? invalidHint : de ? "Nur Vorsteuer eintragen, die für Ihr Unternehmen abzugsfähig ist." : "Enter only input VAT that is deductible for your business."}</small></label>
          <div className={twVatCalculatorPartResult} aria-live="polite">
            <div className={twVatCalculatorPartResultMain}><span>{vatDue >= 0 ? (de ? "Geschätzte Zahllast" : "Estimated VAT due") : (de ? "Geschätzter Vorsteuerüberschuss" : "Estimated VAT credit")}</span><strong className="value-pop" key={`${mode}-${money(vatDue)}`}>{money(Math.abs(vatDue))}</strong><small>{de ? "Vor weiteren Korrekturen und Sonderregeln" : "Before further adjustments and special rules"}</small></div>
            <dl className={twVatCalculatorPartBreakdown}><div><dt>{de ? "Umsatzsteuer auf Verkäufe" : "VAT on sales"}</dt><dd>{money(outputVat)}</dd></div><div><dt>{de ? "Abziehbare Vorsteuer" : "Deductible input VAT"}</dt><dd>− {money(inputVatValue)}</dd></div><div><dt>{de ? "Geschätzter Saldo" : "Estimated balance"}</dt><dd>{money(vatDue)}</dd></div></dl>
          </div>
        </>}

        <p className={twVatCalculatorPartDisclaimer}>{de ? `Orientierungswert für ${countryName}: Der richtige Satz hängt von Ware oder Leistung, Ort und Art des Umsatzes ab. Ermäßigte Sätze gelten nur für bestimmte Fälle. Grenzüberschreitende Umsätze, Reverse Charge, Befreiungen, Vorsteuerkorrekturen und Sonderregeln sind nicht berücksichtigt.` : `Estimate for ${countryName}: the correct rate depends on the goods or service, place, and nature of the transaction. Reduced rates apply only to eligible cases. Cross-border sales, reverse charge, exemptions, input-tax adjustments, and special schemes are not included.`} <a href={sourceForCountry(country.code)} target="_blank" rel="noreferrer noopener">{de ? "Offizielle Steuersatz-Informationen ansehen" : "See official rate information"} ↗</a></p>
      </div>
    </div>
  </section>;
}
