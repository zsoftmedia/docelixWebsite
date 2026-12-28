import type { Locale } from "./site";

const timeZone = "Europe/Vienna";

function createFormats(locale: string) {
  const formatter = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone });
  return {
    long: formatter({ dateStyle: "long" }),
    medium: formatter({ dateStyle: "medium" }),
    timestamp: formatter({ dateStyle: "medium", timeStyle: "short" }),
    day: formatter({ day: "numeric", month: "short" }),
    month: formatter({ month: "short", year: "numeric" }),
    year: formatter({ year: "numeric" }),
  };
}

const formats = { de: createFormats("de-AT"), en: createFormats("en-GB") };

export function formatDate(value: string | Date, locale: Locale, style: keyof typeof formats.de = "long") {
  // ISO calendar dates represent a day, independent of the host's time zone.
  const date = typeof value === "string" ? new Date(value) : value;
  return Number.isFinite(date.getTime()) ? formats[locale][style].format(date) : "—";
}

const isoParts = new Intl.DateTimeFormat("en-GB", {
  timeZone, year: "numeric", month: "2-digit", day: "2-digit",
});

// Native date inputs and structured data require YYYY-MM-DD in Vienna.
export function viennaDateKey(date: Date) {
  const parts = Object.fromEntries(isoParts.formatToParts(date).map(({ type, value }) => [type, value]));
  return [parts.year, parts.month, parts.day].join("-");
}
