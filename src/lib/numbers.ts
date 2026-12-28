import type { Locale } from "./site";

/**
 * Single place for number, money and percentage formatting on the website.
 *
 * Conventions:
 * - de renders as de-AT ("1.234,50 €" style grouping, "20 %" with a no-break space),
 *   en renders as en-GB ("€1,234.50", "20%").
 * - Money is calculated in integer cents. Euro amounts from the backend are converted
 *   once at the boundary with eurosToCents().
 * - Tax rates are percentages (20, 4.9, 25.5). Calculations use integer basis points
 *   (20 % = 2000) so that 4.9 % or 25.5 % never go through binary floating point.
 */

const intlLocale: Record<Locale, string> = { de: "de-AT", en: "en-GB" };

const cache = new Map<string, Intl.NumberFormat>();

function numberFormat(locale: Locale, options: Intl.NumberFormatOptions) {
  const key = `${locale}|${JSON.stringify(options)}`;
  let format = cache.get(key);
  if (!format) {
    format = new Intl.NumberFormat(intlLocale[locale], options);
    cache.set(key, format);
  }
  return format;
}

/** "auto" hides ",00" on whole amounts (prices like "15 €") and shows two decimals otherwise. */
type MoneyFraction = "auto" | 0 | 2;

type MoneyOptions = { currency?: string; fraction?: MoneyFraction };

export function formatCents(cents: number, locale: Locale, { currency = "EUR", fraction = 2 }: MoneyOptions = {}) {
  if (!Number.isFinite(cents)) return "-";
  const digits = fraction === "auto" ? (Math.round(cents) % 100 === 0 ? 0 : 2) : fraction;
  return numberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Math.round(cents) / 100);
}

/** Formats a euro amount as the backend sends it (e.g. monthlyPriceNet: 15). */
export function formatMoney(amount: number, locale: Locale, options: MoneyOptions = {}) {
  return Number.isFinite(amount) ? formatCents(eurosToCents(amount), locale, options) : "-";
}

/** Converts a backend euro value to integer cents; the only place euros become cents. */
export function eurosToCents(euros: number) {
  // Backend amounts carry at most two decimals; rounding absorbs float noise (1.15 * 100 = 114.999…).
  return Math.round(euros * 100);
}

/** Formats a percentage given as a percent value: formatPercent(20, "de") is "20 %". */
export function formatPercent(percent: number, locale: Locale, maximumFractionDigits = 2) {
  if (!Number.isFinite(percent)) return "-";
  // Intl multiplies by 100; dividing basis points keeps 4.9 exact (490 / 10000).
  return numberFormat(locale, { style: "percent", maximumFractionDigits }).format(rateToBasisPoints(percent) / 10_000);
}

/** 20 → 2000, 4.9 → 490, 25.5 → 2550. Rates on the site have at most two decimals. */
export function rateToBasisPoints(percent: number) {
  return Math.round(percent * 100);
}

/** Integer division rounded half away from zero (the commercial rounding used on invoices). */
function divideRounded(numerator: number, denominator: number) {
  const sign = Math.sign(numerator) * Math.sign(denominator);
  const n = Math.abs(numerator);
  const d = Math.abs(denominator);
  const quotient = Math.floor(n / d);
  const remainder = n - quotient * d;
  return sign * (remainder * 2 >= d ? quotient + 1 : quotient);
}

/** VAT on a net amount, rounded to the cent. */
export function vatFromNetCents(netCents: number, basisPoints: number) {
  return divideRounded(netCents * basisPoints, 10_000);
}

/** Net share of a gross amount, rounded to the cent. Net + VAT always equals gross. */
export function netFromGrossCents(grossCents: number, basisPoints: number) {
  return divideRounded(grossCents * 10_000, 10_000 + basisPoints);
}

/**
 * Parses what a person types into an amount field and returns integer cents, or null
 * when the text is not a non-negative amount. Accepts "1.234,56", "1,234.56", "1234,5",
 * "1 234.56" and "€ 99". With both marks present the later one is the decimal mark.
 * With one mark, the page language decides: the locale's decimal mark ("," in de,
 * "." in en) is always decimal; the other one is grouping when it forms valid groups
 * of three ("1.000" in de, "12,000" in en) and decimal otherwise ("12.5" in de).
 * Extra decimals are rounded half up to the cent.
 */
export function parseAmountToCents(input: string, locale: Locale): number | null {
  const text = input.replace(/[\s\u00a0\u202f€$£']/g, "").replace(/^\+/, "");
  if (!text) return null;
  if (!/^\d[\d.,]*$/.test(text) && !/^[.,]\d+$/.test(text)) return null;

  const lastDot = text.lastIndexOf(".");
  const lastComma = text.lastIndexOf(",");
  let integerPart = text;
  let fractionPart = "";

  if (lastDot >= 0 && lastComma >= 0) {
    // Both present: the later one is the decimal mark, the other must be grouping.
    const decimal = lastDot > lastComma ? "." : ",";
    const grouping = decimal === "." ? "," : ".";
    const cut = text.lastIndexOf(decimal);
    integerPart = text.slice(0, cut);
    fractionPart = text.slice(cut + 1);
    if (fractionPart.includes(grouping) || !isGrouped(integerPart, grouping)) return null;
    integerPart = integerPart.split(grouping).join("");
  } else if (lastDot >= 0 || lastComma >= 0) {
    const separator = lastDot >= 0 ? "." : ",";
    const localeDecimal = locale === "de" ? "," : ".";
    const parts = text.split(separator);
    if (parts.length > 2 || (separator !== localeDecimal && isGrouped(text, separator))) {
      // "1.000.000", or "1.000" in German: grouping. Irregular repeated marks are invalid.
      if (!isGrouped(text, separator)) return null;
      integerPart = parts.join("");
    } else {
      integerPart = parts[0];
      fractionPart = parts[1] ?? "";
    }
  }

  if (!/^\d*$/.test(integerPart) || !/^\d*$/.test(fractionPart)) return null;
  if (!integerPart && !fractionPart) return null;

  const padded = `${fractionPart}000`;
  const cents = Number(integerPart || "0") * 100 + Number(padded.slice(0, 2));
  const roundUp = Number(padded[2]) >= 5 ? 1 : 0;
  const result = cents + roundUp;
  return Number.isSafeInteger(result) ? result : null;
}

function isGrouped(value: string, separator: string) {
  const groups = value.split(separator);
  return /^[1-9]\d{0,2}$/.test(groups[0]) && groups.slice(1).every((group) => /^\d{3}$/.test(group));
}
