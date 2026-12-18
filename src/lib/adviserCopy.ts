import type { AdviserRole, PublicAdviser } from "@/lib/marketingApi";
import type { Locale } from "@/lib/site";

type ProfessionalBody = Exclude<PublicAdviser["professional_body"], "other" | null>;

/** Every text of the tax-adviser directory (list, practice page, card, filters) in one place per language. */
const adviserCopy = {
  de: {
    roles: { tax_adviser: "Steuerberatung", accountant: "Buchhaltung" } satisfies Record<AdviserRole, string>,
    bodies: { ksw: "Mitglied der KSW", stbk: "Mitglied der StBK" } satisfies Record<ProfessionalBody, string>,
    meta: {
      title: "Steuerberater und Buchhalter, die mit Docelix arbeiten",
      description: "Finden Sie eine Steuerberatung oder Buchhaltung, die Docelix kennt: Belege, Buchhaltung und UVA in einem gemeinsamen Arbeitsbereich.",
      practiceNotFound: "Kanzlei nicht gefunden",
      practiceTitle: (name: string, role: string, city: string) => `${name} · ${role} in ${city}`,
      practiceFallbackDescription: (name: string) => `${name} arbeitet mit Docelix.`,
    },
    hero: {
      eyebrow: "Für Steuerberater",
      title: "Steuerberatung und Buchhaltung, die Docelix kennen.",
      lead: "Diese Kanzleien arbeiten mit Docelix. Sie sehen Ihre Belege, Buchungen und UVA-Daten direkt im gemeinsamen Arbeitsbereich, ganz ohne Ordner voller Ausdrucke.",
    },
    directory: {
      label: "Beraterverzeichnis",
      count: (n: number) => `${n} ${n === 1 ? "Kanzlei" : "Kanzleien"}`,
      pageOf: (page: number, pages: number) => `Seite ${page} von ${pages}`,
      clearFilters: "Filter zurücksetzen",
      unavailableTitle: "Das Verzeichnis ist gerade nicht erreichbar.",
      retry: "Bitte versuchen Sie es in ein paar Minuten erneut.",
      emptyTitle: "Die ersten Kanzleien werden gerade eingetragen.",
      emptyText: "Schauen Sie bald wieder vorbei, oder fragen Sie uns nach einer Empfehlung.",
      noMatchTitle: "Keine Kanzlei passt zu Ihrer Suche.",
      noMatchText: "Versuchen Sie einen anderen Ort oder Begriff.",
    },
    pagination: { label: "Seiten", previous: "Zurück", next: "Weiter", page: (n: number) => `Seite ${n}` },
    filters: {
      search: "Suchen",
      searchPlaceholder: "Name, Ort oder Leistung",
      role: "Fachrichtung",
      allRoles: "Alle",
      city: "Ort",
      allCities: "Alle Orte",
    },
    card: {
      services: "Leistungen",
      moreServices: (n: number) => `und ${n} weitere`,
      cta: "Profil und Kontakt",
    },
    practice: {
      back: "Alle Kanzleien",
      unavailableTitle: "Das Profil ist gerade nicht erreichbar.",
      about: "Über die Kanzlei",
      services: "Leistungen",
      contact: "Kontakt",
      website: "Website",
      email: "E-Mail",
      phone: "Telefon",
      disclaimer: "Angaben der Kanzlei. Docelix vermittelt keine Beratung und erhält keine Provision.",
    },
    join: {
      eyebrow: "Sie sind Steuerberater:in oder Buchhalter:in?",
      title: "Lassen Sie Ihre Kanzlei hier eintragen.",
      text: "Kostenlos für Kanzleien mit Docelix-Konto: Unter Profil › Verzeichniseintrag schalten Sie Ihren Eintrag ein, und Sie entscheiden, welche Kanzleidaten sichtbar sind.",
      forPractices: "Docelix für Kanzleien",
      demo: "Demo buchen",
    },
  },
  en: {
    roles: { tax_adviser: "Tax adviser", accountant: "Accountant" } satisfies Record<AdviserRole, string>,
    bodies: { ksw: "KSW member", stbk: "StBK member" } satisfies Record<ProfessionalBody, string>,
    meta: {
      title: "Tax advisers and accountants who work with Docelix",
      description: "Find a tax adviser or accountant who knows Docelix: documents, bookkeeping and VAT returns in one shared workspace.",
      practiceNotFound: "Practice not found",
      practiceTitle: (name: string, role: string, city: string) => `${name} · ${role} in ${city}`,
      practiceFallbackDescription: (name: string) => `${name} works with Docelix.`,
    },
    hero: {
      eyebrow: "For tax advisors",
      title: "Tax advisers and accountants who know Docelix.",
      lead: "These practices work with Docelix. They see your documents, bookings and VAT data directly in a shared workspace, with no folders of printouts.",
    },
    directory: {
      label: "Adviser directory",
      count: (n: number) => `${n} ${n === 1 ? "practice" : "practices"}`,
      pageOf: (page: number, pages: number) => `page ${page} of ${pages}`,
      clearFilters: "Clear filters",
      unavailableTitle: "The directory is not available right now.",
      retry: "Please try again in a few minutes.",
      emptyTitle: "The first practices are being added.",
      emptyText: "Check back soon, or ask us for a recommendation.",
      noMatchTitle: "No practice matches your search.",
      noMatchText: "Try another city or term.",
    },
    pagination: { label: "Pages", previous: "Previous", next: "Next", page: (n: number) => `Page ${n}` },
    filters: {
      search: "Search",
      searchPlaceholder: "Name, city or service",
      role: "Profession",
      allRoles: "All",
      city: "City",
      allCities: "All cities",
    },
    card: {
      services: "Services",
      moreServices: (n: number) => `and ${n} more`,
      cta: "Profile and contact",
    },
    practice: {
      back: "All practices",
      unavailableTitle: "This profile is not available right now.",
      about: "About the practice",
      services: "Services",
      contact: "Contact",
      website: "Website",
      email: "Email",
      phone: "Phone",
      disclaimer: "Details provided by the practice. Docelix does not arrange advice or take a commission.",
    },
    join: {
      eyebrow: "Are you a tax adviser or accountant?",
      title: "Get your practice listed here.",
      text: "Free for practices with a Docelix account: switch it on under Profile › Directory listing, and you decide which practice details are shown.",
      forPractices: "Docelix for practices",
      demo: "Book a demo",
    },
  },
} as const;

export type AdviserCopy = (typeof adviserCopy)[Locale];

export const getAdviserCopy = (locale: Locale): AdviserCopy => adviserCopy[locale];
