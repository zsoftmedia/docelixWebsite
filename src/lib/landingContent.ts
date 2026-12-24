import type { Locale } from "./site";

/**
 * Extra content for the commercial pages that target a specific search intent (see docs/SEO_KEYWORD_PAGE_MAP.md).
 * Each page keeps one target query: do not reuse a target query on another page.
 *
 * Product claims are limited to what the production backend (docelix `main`) does; the evidence is listed in
 * docs/SEO_NONBRAND_AUDIT.md. Legal statements cite an official source in `sources` and still need professional
 * review before they are published: `review` records that state, it is not shown on the site.
 */
type LandingSection = { heading: string; paragraphs: string[]; bullets?: string[] };
type LandingSource = { title: string; url: string };
export type Landing = {
  /** The search query this page is the single target for. */
  targetQuery: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: LandingSection[];
  /** Legal frame: plain statements, each backed by one of `sources`. */
  legal?: { heading: string; intro: string; items: string[]; note: string };
  sources?: LandingSource[];
  limits: { heading: string; items: string[] };
  faq: Array<[question: string, answer: string]>;
  /** Blog slugs in the page's language; only published posts render. */
  guides: string[];
  review: { status: "pending" | "approved"; reviewer: string };
};

type LandingKey = `features/${string}` | `solutions/${string}`;

const usp = {
  register: { title: "USP.gv.at (BMF): Registrierkassenpflicht", url: "https://www.usp.gv.at/themen/steuern-finanzen/steuerliche-rechte-und-pflichten/registrierkassen.html" },
  invoice: { title: "USP.gv.at (BMF): Formerfordernisse einer Rechnung", url: "https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/formerfordernisse.html" },
  wkoInvoice: { title: "WKO: Erfordernisse einer Rechnung", url: "https://www.wko.at/steuern/rechnung-richtig-ausstellen" },
} as const;

const landings: Record<Locale, Partial<Record<LandingKey, Landing>>> = {
  de: {
    "features/banking-accounting": {
      targetQuery: "bankdatenimport",
      metaTitle: "Bankdatenimport: Kontoauszüge importieren und abstimmen",
      metaDescription: "Kontoauszüge als CSV, Excel, OFX, XML oder PDF importieren, Duplikate erkennen und Bankbewegungen Rechnungen und Belegen zuordnen.",
      h1: "Bankdatenimport: Kontoauszüge importieren und Zahlungen zuordnen",
      intro: "Laden Sie den Kontoauszug Ihrer Bank in Docelix hoch, prüfen Sie die erkannten Buchungen und ordnen Sie jede Bankbewegung der passenden Rechnung, dem Beleg oder dem Konto zu.",
      sections: [
        {
          heading: "Welche Bankdaten Sie importieren können",
          paragraphs: ["Docelix liest Kontoauszüge in den Formaten, die österreichische Banken im Online-Banking üblicherweise anbieten. Sie wählen das Bankkonto aus, laden die Datei hoch und sehen danach jede erkannte Buchung mit Datum, Betrag und Buchungstext."],
          bullets: ["CSV und Excel (XLS, XLSX) mit Spalten für Datum, Betrag und Buchungstext", "OFX und XML-Kontoauszüge", "PDF-Kontoauszüge, die per Texterkennung ausgelesen werden", "Prüfung der IBAN im Auszug gegen das gewählte Bankkonto"],
        },
        {
          heading: "So läuft der Bankdatenimport ab",
          paragraphs: [
            "Nach dem Upload zeigt Docelix jede Buchung mit einem Status: neu, Duplikat, geändert, zugeordnet, ignoriert oder gebucht. Wurde ein Auszug bereits importiert, erscheinen die bekannten Bewegungen als Duplikat und werden nicht doppelt übernommen.",
            "Danach ordnen Sie Zahlungseingänge offenen Ausgangsrechnungen und Zahlungsausgänge Eingangsrechnungen zu. Für wiederkehrende Bewegungen wie Miete, Versicherung oder Bankspesen legen Sie Bankregeln an, damit Docelix beim nächsten Import das richtige Konto vorschlägt.",
          ],
        },
        {
          heading: "Abstimmen und an die Buchhaltung übergeben",
          paragraphs: ["Sind alle Bewegungen zugeordnet, stimmen Sie den Auszug ab und schließen die Bankabstimmung mit einer Freigabe ab. Die Buchungen landen im Hauptbuch mit Kontenplan und Journalen und lassen sich für Ihre Steuerberatung als DATEV-Buchungsstapel exportieren."],
        },
      ],
      limits: {
        heading: "Gut zu wissen",
        items: [
          "Docelix importiert Kontoauszüge als Datei. Eine automatische Bankanbindung wird schrittweise eingeführt; ob sie für Ihr Konto verfügbar ist, sehen Sie in den Banking-Einstellungen.",
          "Bei PDF-Auszügen hängt die Erkennung von der Qualität der Datei ab. Prüfen Sie Beträge und Datum vor dem Buchen.",
          "Die Zuordnung zu Konten schlägt Docelix vor; die Entscheidung und Freigabe bleiben bei Ihnen.",
        ],
      },
      faq: [
        ["Welche Dateiformate unterstützt der Bankdatenimport?", "CSV, Excel (XLS und XLSX), OFX, XML und PDF. CSV- und Excel-Dateien brauchen Spalten für Datum, Betrag und Buchungstext; PDF-Auszüge werden per Texterkennung ausgelesen."],
        ["Was passiert, wenn ich denselben Kontoauszug zweimal hochlade?", "Bereits importierte Bewegungen werden als Duplikat markiert und nicht ein zweites Mal übernommen."],
        ["Kann ich Bankbewegungen Rechnungen zuordnen?", "Ja. Zahlungseingänge ordnen Sie offenen Ausgangsrechnungen zu, Zahlungsausgänge Eingangsrechnungen. Für wiederkehrende Bewegungen helfen Bankregeln, die beim nächsten Import das passende Konto vorschlagen."],
        ["Gibt es eine direkte Verbindung zu meiner Bank?", "Der Import per Datei funktioniert mit jeder Bank, die einen Auszug in einem der unterstützten Formate anbietet. Eine automatische Bankanbindung wird schrittweise eingeführt; die Verfügbarkeit für Ihr Konto sehen Sie in den Banking-Einstellungen."],
        ["Wie bekommt meine Steuerberatung die Daten?", "Abgestimmte Buchungen stehen im Hauptbuch und können als DATEV-Buchungsstapel exportiert werden. Alternativ laden Sie Ihre Steuerberatung mit eigener Rolle in den Workspace ein."],
      ],
      guides: ["einnahmen-ausgaben-rechnung-oder-bilanz", "umsatzsteuervoranmeldung-oesterreich", "aufbewahrungspflicht-belege-oesterreich"],
      review: { status: "approved", reviewer: "Claude (AI) legal review at the owner's request, 2026-12-24, checked against USP.gv.at and § 11 UStG; no Steuerberater sign-off" },
    },
    "solutions/accountants": {
      targetQuery: "rechnungen digitalisieren beratung",
      metaTitle: "Rechnungen digitalisieren in der Steuerberatung",
      metaDescription: "Belege und Rechnungen von Mandant:innen digital erhalten: E-Mail-Import mit OCR, Sammelupload, Freigaben, Freigabelinks ohne Registrierung und DATEV-Export.",
      h1: "Rechnungen digitalisieren: Belege von Mandant:innen digital statt im Ordner",
      intro: "Docelix hilft Steuerberatungs- und Buchhaltungskanzleien, Rechnungen und Belege ihrer Mandant:innen digital zu erhalten, zu prüfen und strukturiert weiterzuverarbeiten. Die fachliche Beratung bleibt bei Ihrer Kanzlei; Docelix stellt den Arbeitsbereich dafür bereit.",
      sections: [
        {
          heading: "Wie Rechnungen digital in den Arbeitsbereich kommen",
          paragraphs: ["Ihre Mandant:innen müssen keine Papierordner mehr übergeben. Eingangsrechnungen kommen über drei Wege in Docelix, jeweils mit dem Original als Datei:"],
          bullets: ["Weiterleitung an die Firmen-E-Mail, mit OCR-Erkennung von Lieferant, Datum und Beträgen", "Sammelupload von mehr als 100 PDF- oder Bilddateien auf einmal", "Prüfansicht mit Original und erkannten Daten nebeneinander, bevor etwas gespeichert wird"],
        },
        {
          heading: "Zusammenarbeit mit Mandant:innen",
          paragraphs: [
            "Mandant:innen laden Sie mit einer eigenen Rolle in ihren Workspace ein. Welche Bereiche Ihre Kanzlei sieht und bearbeiten darf, legt das Unternehmen fest; Administratorrechte bleiben beim Unternehmen.",
            "Für eine schnelle Übergabe ohne Konto erstellt das Unternehmen einen Freigabelink: Sie erhalten Ausgangsrechnungen, Eingangsrechnungen und Anlagen für einen gewählten Zeitraum, geschützt mit einem per E-Mail gesendeten Code und mit Ablaufdatum. Die Listen lassen sich als Excel oder CSV exportieren.",
          ],
        },
        {
          heading: "Weiterverarbeiten in Ihrer Kanzleisoftware",
          paragraphs: ["Geprüfte Belege werden Konten zugeordnet und im Hauptbuch gebucht. Für die Weiterverarbeitung in Ihrer Kanzleisoftware exportieren Sie die Buchungen als DATEV-Buchungsstapel. Jede Änderung bleibt im Aktivitätsprotokoll nachvollziehbar."],
        },
      ],
      limits: {
        heading: "Was Docelix nicht übernimmt",
        items: [
          "Docelix ist Software und bietet keine Steuer- oder Digitalisierungsberatung an. Die fachliche Beratung erfolgt durch Ihre Kanzlei.",
          "OCR unterstützt die Erfassung; erkannte Werte müssen vor dem Speichern geprüft werden.",
          "Welche Bereiche eine Kanzlei sieht, entscheidet das Unternehmen über Rollen und Berechtigungen.",
        ],
      },
      faq: [
        ["Wie schicken Mandant:innen ihre Rechnungen?", "Per Weiterleitung an die Firmen-E-Mail oder als Sammelupload von PDFs und Bildern. Das Original bleibt neben den erkannten Daten gespeichert."],
        ["Braucht meine Kanzlei ein eigenes Docelix-Konto?", "Für die laufende Mitarbeit laden Mandant:innen Sie mit einer Rolle in ihren Workspace ein. Für eine einmalige Übergabe genügt ein Freigabelink: Er funktioniert ohne Registrierung, mit Code per E-Mail und Ablaufdatum."],
        ["Kann ich die Daten in meine Kanzleisoftware übernehmen?", "Gebuchte Daten lassen sich als DATEV-Buchungsstapel exportieren. Die Listen aus einem Freigabelink gibt es zusätzlich als Excel oder CSV."],
        ["Bietet Docelix Beratung zur Digitalisierung an?", "Nein. Docelix stellt die Software bereit; die steuerliche und organisatorische Beratung übernimmt Ihre Kanzlei."],
      ],
      guides: ["aufbewahrungspflicht-belege-oesterreich", "vorsteuerabzug-oesterreich", "e-rechnung-oesterreich"],
      review: { status: "approved", reviewer: "Claude (AI) legal review at the owner's request, 2026-12-24, checked against USP.gv.at and § 11 UStG; no Steuerberater sign-off" },
    },
    "features/cash-register": {
      targetQuery: "registrierkasse österreich",
      metaTitle: "Registrierkasse Österreich mit RKSV und fiskaly",
      metaDescription: "Registrierkasse für Österreich: Belege mit fiskaly SIGN AT signieren, FinanzOnline einrichten, Monats- und Jahresbelege, DEP-Export und Kassenabschluss in Docelix.",
      h1: "Registrierkasse für Österreich: kassieren mit RKSV-Signatur in Docelix",
      intro: "Die Docelix Registrierkasse verbindet den Verkauf an der Kasse mit Ihren Rechnungen und Finanzen. Belege werden über fiskaly SIGN AT signiert, die FinanzOnline-Schritte sind Teil der Einrichtung.",
      sections: [
        {
          heading: "Was die Registrierkasse in Docelix abdeckt",
          paragraphs: ["Alles, was im Kassenalltag anfällt, findet im selben System statt wie Ihre Rechnungen und Ihre Buchhaltung:"],
          bullets: [
            "Verkauf mit Positionen und Zahlungsart, Beleg ausdrucken oder per E-Mail senden",
            "Signatur jedes Belegs über fiskaly SIGN AT mit QR-Code am Beleg",
            "Kassensitzungen mit Ein- und Auszahlungen und Sitzungsbericht zum Abschluss",
            "Monats- und Jahresbelege sowie Erinnerung an die Prüfung des Jahresbelegs",
            "Storno, Ausfallsbehandlung und Ersatz einer Kasse",
            "DEP-Export des Datenerfassungsprotokolls mit Prüfung",
            "Offene Rechnungen direkt an der Kasse bezahlen lassen",
          ],
        },
        {
          heading: "Einrichtung in wenigen Schritten",
          paragraphs: [
            "Sie hinterlegen die Unternehmensdaten, verbinden fiskaly SIGN AT und autorisieren die Verbindung zu FinanzOnline. Docelix legt die Signaturerstellungseinheit und die Kasse an und zeigt in einer Bereitschaftsübersicht, welche Schritte noch offen sind.",
            "Erst wenn alle Prüfpunkte erfüllt sind, geben Sie die Kasse für den Echtbetrieb frei. Kassierer:innen erhalten eigene Zugänge; jede Kasse hat ein zugeordnetes Kassenkonto.",
          ],
        },
        {
          heading: "Kassenumsätze ohne Medienbruch in den Finanzen",
          paragraphs: ["Geprüfte Kassensitzungen fließen in die Finanzübersicht von Docelix. Sie sehen Kassenumsätze neben Rechnungen, Eingangsbelegen und Bankbewegungen, statt Tagesberichte aus einem zweiten System abzutippen."],
        },
      ],
      legal: {
        heading: "Registrierkassenpflicht in Österreich: die wichtigsten Punkte",
        intro: "Ein kurzer Überblick nach den Angaben des Unternehmensserviceportals des Finanzministeriums. Details und Ausnahmen klären Sie mit Ihrer Steuerberatung.",
        items: [
          "Registrierkassenpflicht besteht ab einem Jahresumsatz von 15.000 Euro je Betrieb, wenn die Barumsätze 7.500 Euro im Jahr übersteigen. Beide Grenzen müssen überschritten sein. Als Barumsätze gelten auch Zahlungen mit Bankomat- oder Kreditkarte (§ 131b Abs. 4 BAO).",
          "Werden die Grenzen erstmals überschritten, gilt die Pflicht ab Beginn des viertfolgenden Monats nach Ablauf des Umsatzsteuer-Voranmeldungszeitraums.",
          "Jede Registrierkasse braucht eine technische Sicherheitseinrichtung; erkennbar ist sie am maschinenlesbaren Code, etwa einem QR-Code, auf dem Beleg. Signaturerstellungseinheit und Kasse werden über FinanzOnline angemeldet, der Startbeleg wird geprüft.",
          "Die Belegerteilungspflicht gilt ab dem ersten Barumsatz, auch ohne Registrierkassenpflicht.",
          "Seit 1. Oktober 2026 dürfen Kassenbelege vereinfacht elektronisch bereitgestellt werden; Kund:innen können weiterhin einen Papierbeleg verlangen, auch nachträglich bis Geschäftsschluss desselben Tages.",
          "Ausnahmen gibt es für bestimmte Umsatzarten, etwa Umsätze im Freien oder in Alm- und Schutzhütten bis 45.000 Euro netto im Jahr, und für Online-Shops ohne Barzahlung direkt an das Unternehmen.",
        ],
        note: "Diese Zusammenfassung ersetzt keine steuerliche Beratung. Maßgeblich sind die verlinkten Quellen in ihrer aktuellen Fassung.",
      },
      sources: [usp.register],
      limits: {
        heading: "Gut zu wissen",
        items: [
          "Die Signatur erfolgt über fiskaly SIGN AT. Für den Betrieb sind eine Verbindung zu fiskaly und eine FinanzOnline-Autorisierung nötig.",
          "Welche Drucker und Geräte Sie nutzen können, hängt von Ihrer Einrichtung ab. Klären Sie das am besten in einer Demo.",
          "Ob und ab wann Ihr Betrieb registrierkassenpflichtig ist, beurteilen Sie gemeinsam mit Ihrer Steuerberatung.",
        ],
      },
      faq: [
        ["Ist die Docelix Registrierkasse RKSV-konform?", "Jeder Beleg wird über fiskaly SIGN AT signiert und trägt den maschinenlesbaren Code. Monats- und Jahresbelege, Ausfallsbehandlung und der DEP-Export sind Teil der Kasse."],
        ["Wie wird die Kasse bei FinanzOnline angemeldet?", "In der Einrichtung autorisieren Sie die Verbindung zu FinanzOnline. Docelix zeigt in der Bereitschaftsübersicht, welche Schritte erledigt sind und welche noch fehlen."],
        ["Kann ich Belege per E-Mail statt auf Papier ausgeben?", "Ja, ein Beleg lässt sich per E-Mail senden. Kund:innen können laut Finanzministerium weiterhin einen Papierbeleg verlangen, auch nachträglich bis Geschäftsschluss desselben Tages."],
        ["Was passiert bei einem Ausfall?", "Ausfälle der Signatur oder der Verbindung werden im Kassenstatus angezeigt und dokumentiert. Die Kasse führt Sie durch die nötigen Schritte, bis wieder normal signiert wird."],
        ["Ab wann brauche ich eine Registrierkasse?", "Laut Unternehmensserviceportal ab 15.000 Euro Jahresumsatz je Betrieb, wenn die Barumsätze 7.500 Euro im Jahr übersteigen. Den genauen Beginn klären Sie mit Ihrer Steuerberatung."],
      ],
      guides: ["registrierkassenpflicht-oesterreich-rksv", "aufbewahrungspflicht-belege-oesterreich", "umsatzsteuersaetze-oesterreich"],
      review: { status: "approved", reviewer: "Claude (AI) legal review at the owner's request, 2026-12-24, checked against USP.gv.at and § 11 UStG; no Steuerberater sign-off" },
    },
    "solutions/austrian-invoicing": {
      targetQuery: "rechnungsprogramm österreich",
      metaTitle: "Rechnungsprogramm für Österreich: Rechnungen nach § 11 UStG",
      metaDescription: "Rechnungsprogramm für österreichische Unternehmen: Angebote, Rechnungen mit Pflichtangaben, Serienrechnungen, Rechnungskorrekturen, Mahnungen und E-Rechnung in einem System.",
      h1: "Rechnungsprogramm für Österreich: vom Angebot bis zur bezahlten Rechnung",
      intro: "Erstellen Sie Angebote und Rechnungen mit den österreichischen Umsatzsteuer-Sätzen, prüfen Sie die Pflichtangaben vor der Ausstellung und behalten Sie offene Beträge im Blick, bis sie bezahlt sind.",
      sections: [
        {
          heading: "Rechnungen schreiben, die zu Österreich passen",
          paragraphs: ["Docelix arbeitet mit den österreichischen Steuersätzen und prüft vor der Ausstellung die Angaben, die eine Rechnung braucht:"],
          bullets: [
            "Fortlaufende Rechnungsnummer und Ausstellungsdatum",
            "UID-Nummer des Unternehmens und, wo nötig, der Kund:innen",
            "Hinweis für Kleinunternehmer:innen und Vermerk bei Reverse Charge",
            "Fälligkeit aus den Zahlungsbedingungen der Kund:innen oder des Unternehmens",
            "PDF nach Ihrer Vorlage, ZUGFeRD, Standard-UBL und PEPPOL UBL für öffentliche Auftraggeber",
          ],
        },
        {
          heading: "Vom Angebot zur Rechnung",
          paragraphs: [
            "Ein Angebot erstellen Sie aus Ihrem Kunden- und Artikelstamm, senden es als PDF und lassen es online mit digitaler Unterschrift annehmen. Auf Wunsch verlangen Sie dabei eine Anzahlung. Aus dem angenommenen Angebot wird die Rechnung.",
            "Für laufende Leistungen legen Sie Serienrechnungen an, die wöchentlich, monatlich oder jährlich entstehen. Fehler korrigieren Sie mit einer Rechnungskorrektur oder einem Storno, ohne die ursprüngliche Rechnung zu verändern.",
          ],
        },
        {
          heading: "Zahlungen im Blick, bis alles bezahlt ist",
          paragraphs: ["Offene, bezahlte und überfällige Rechnungen sehen Sie auf einen Blick. Zahlungserinnerungen und Mahnungen versenden Sie über Ihre Firmen-E-Mail, und Zahlungseingänge aus dem Kontoauszug ordnen Sie direkt der Rechnung zu."],
        },
      ],
      legal: {
        heading: "Pflichtangaben einer Rechnung in Österreich",
        intro: "Nach § 11 UStG muss eine Rechnung an Unternehmen unter anderem folgende Angaben enthalten. Zusammengefasst nach dem Unternehmensserviceportal und der Wirtschaftskammer:",
        items: [
          "Name und Anschrift des leistenden Unternehmens und der Empfänger:innen",
          "Menge und handelsübliche Bezeichnung der Waren oder Art und Umfang der Leistung sowie Liefer- oder Leistungsdatum bzw. Leistungszeitraum",
          "Entgelt, Steuersatz und Steuerbetrag, getrennt nach Steuersätzen; bei einer Steuerbefreiung, etwa als Kleinunternehmer:in, ein Hinweis darauf",
          "Ausstellungsdatum, fortlaufende Rechnungsnummer und die UID-Nummer des leistenden Unternehmens",
          "Die UID-Nummer der Empfänger:innen, wenn der Gesamtbetrag 10.000 Euro übersteigt und an ein Unternehmen geleistet wird",
          "Bei Übergang der Steuerschuld (Reverse Charge) zusätzlich die UID-Nummer der Empfänger:innen und ein Hinweis auf den Übergang der Steuerschuld",
          "Bei Kleinbetragsrechnungen bis 400 Euro inklusive Umsatzsteuer genügen weniger Angaben.",
        ],
        note: "Diese Zusammenfassung ersetzt keine steuerliche Beratung. Sonderfälle wie innergemeinschaftliche Lieferungen klären Sie mit Ihrer Steuerberatung.",
      },
      sources: [usp.invoice, usp.wkoInvoice],
      limits: {
        heading: "Gut zu wissen",
        items: [
          "Docelix prüft Pflichtangaben vor der Ausstellung. Die steuerliche Einordnung einzelner Geschäfte bleibt bei Ihrem Unternehmen und Ihrer Steuerberatung.",
          "E-Rechnungen erzeugt Docelix als Datei, die Sie an Kund:innen senden oder bei öffentlichen Auftraggebern einreichen.",
          "E-Mail-Versand setzt eine verbundene Firmen-E-Mail voraus.",
        ],
      },
      faq: [
        ["Erfüllen Rechnungen aus Docelix die Pflichtangaben nach § 11 UStG?", "Docelix prüft vor der Ausstellung unter anderem Rechnungsnummer, UID-Nummern, Steuersätze, Fälligkeit und Kleinunternehmer-Hinweis. Die steuerliche Beurteilung einzelner Geschäfte bleibt bei Ihnen und Ihrer Steuerberatung."],
        ["Kann ich Serienrechnungen anlegen?", "Ja. Wiederkehrende Rechnungen entstehen wöchentlich, monatlich oder jährlich nach dem Zeitplan, den Sie festlegen."],
        ["Wie korrigiere ich eine falsche Rechnung?", "Ausgestellte Rechnungen werden nicht überschrieben. Sie korrigieren sie mit einer Rechnungskorrektur oder einem Storno, damit der Verlauf nachvollziehbar bleibt."],
        ["Unterstützt Docelix die E-Rechnung an den Bund?", "Docelix erzeugt PEPPOL UBL für öffentliche Auftraggeber sowie ZUGFeRD und Standard-UBL. Die Datei reichen Sie über den vorgesehenen Weg ein."],
        ["Kann ich Angebote online annehmen lassen?", "Ja. Kund:innen öffnen einen sicheren Link, prüfen das Angebot und nehmen es mit digitaler Unterschrift an; auf Wunsch mit Anzahlung."],
      ],
      guides: ["rechnung-schreiben-oesterreich-pflichtangaben", "kleinunternehmerregelung-oesterreich", "rechnung-stornieren-korrigieren"],
      review: { status: "approved", reviewer: "Claude (AI) legal review at the owner's request, 2026-12-24, checked against USP.gv.at and § 11 UStG; no Steuerberater sign-off" },
    },
  },
  en: {
    "features/banking-accounting": {
      targetQuery: "bank statement import austria",
      metaTitle: "Bank statement import and reconciliation",
      metaDescription: "Import bank statements as CSV, Excel, OFX, XML, or PDF, catch duplicates, and match bank transactions to invoices and receipts.",
      h1: "Bank statement import: bring in transactions and match payments",
      intro: "Upload your bank's statement to Docelix, review the transactions it finds, and match every bank movement to the right invoice, receipt, or account.",
      sections: [
        {
          heading: "Which bank data you can import",
          paragraphs: ["Docelix reads statements in the formats Austrian banks usually offer in online banking. Choose the bank account, upload the file, and review every transaction with its date, amount, and booking text."],
          bullets: ["CSV and Excel (XLS, XLSX) with date, amount, and booking-text columns", "OFX and XML statements", "PDF statements, read with text recognition", "A check of the statement IBAN against the selected bank account"],
        },
        {
          heading: "How the import works",
          paragraphs: [
            "After the upload, every transaction has a status: new, duplicate, changed, matched, ignored, or posted. If a statement was imported before, known movements show as duplicates and are not taken over twice.",
            "Then match incoming payments to open sales invoices and outgoing payments to purchase invoices. For recurring movements such as rent, insurance, or bank fees, create bank rules so Docelix suggests the right account on the next import.",
          ],
        },
        {
          heading: "Reconcile and hand over to accounting",
          paragraphs: ["Once every movement is matched, reconcile the statement and sign off the bank reconciliation. Entries go to the ledger with a chart of accounts and journals and can be exported for your tax adviser as a DATEV batch."],
        },
      ],
      limits: {
        heading: "Good to know",
        items: [
          "Docelix imports bank statements as files. An automatic bank connection is being introduced gradually; your banking settings show whether it is available for your account.",
          "Recognition of PDF statements depends on the file quality. Check amounts and dates before posting.",
          "Docelix suggests accounts; the decision and approval stay with you.",
        ],
      },
      faq: [
        ["Which file formats does the bank import support?", "CSV, Excel (XLS and XLSX), OFX, XML, and PDF. CSV and Excel files need date, amount, and booking-text columns; PDF statements are read with text recognition."],
        ["What happens if I upload the same statement twice?", "Movements that were already imported are marked as duplicates and are not taken over again."],
        ["Can I match bank transactions to invoices?", "Yes. Match incoming payments to open sales invoices and outgoing payments to purchase invoices. Bank rules suggest the right account for recurring movements on the next import."],
        ["Is there a direct connection to my bank?", "File import works with any bank that offers a statement in a supported format. An automatic bank connection is being introduced gradually; your banking settings show whether it is available for your account."],
        ["How does my tax adviser get the data?", "Reconciled entries are in the ledger and can be exported as a DATEV batch. You can also invite your tax adviser to the workspace with their own role."],
      ],
      guides: ["cash-basis-or-double-entry-austria", "vat-return-austria-uva", "record-retention-austria"],
      review: { status: "approved", reviewer: "Claude (AI) legal review at the owner's request, 2026-12-24, checked against USP.gv.at and § 11 UStG; no Steuerberater sign-off" },
    },
    "solutions/accountants": {
      targetQuery: "digitise client invoices accountants austria",
      metaTitle: "Digitise client invoices for accounting firms",
      metaDescription: "Receive client invoices and receipts digitally: email import with OCR, bulk upload, approvals, share links without registration, and DATEV export.",
      h1: "Digitise invoices: client receipts in a workspace instead of a folder",
      intro: "Docelix helps tax-advisory and bookkeeping firms receive, review, and process their clients' invoices and receipts digitally. Professional advice stays with your firm; Docelix provides the workspace for it.",
      sections: [
        {
          heading: "How invoices reach the workspace",
          paragraphs: ["Your clients no longer need to hand over paper folders. Purchase invoices reach Docelix in three ways, always with the original file:"],
          bullets: ["Forwarding to the company email, with OCR for supplier, date, and amounts", "Bulk upload of more than 100 PDF or image files at once", "A review screen with the original and the extracted data side by side before anything is saved"],
        },
        {
          heading: "Working with clients",
          paragraphs: [
            "Clients invite you to their workspace with your own role. The business decides which areas your firm can see and edit; administrator rights stay with the business.",
            "For a quick handover without an account, the business creates a share link: you receive sales invoices, purchase invoices, and fixed assets for a chosen period, protected by a code sent by email and with an expiry date. The lists can be exported as Excel or CSV.",
          ],
        },
        {
          heading: "Continue in your practice software",
          paragraphs: ["Reviewed documents are assigned to accounts and posted to the ledger. Export the entries as a DATEV batch to continue in your practice software. Every change stays traceable in the activity log."],
        },
      ],
      limits: {
        heading: "What Docelix does not do",
        items: [
          "Docelix is software and does not offer tax or digitisation consulting. Professional advice comes from your firm.",
          "OCR assists capture; extracted values must be reviewed before they are saved.",
          "The business decides through roles and permissions which areas a firm can see.",
        ],
      },
      faq: [
        ["How do clients send their invoices?", "By forwarding them to the company email or as a bulk upload of PDFs and images. The original stays stored next to the extracted data."],
        ["Does my firm need its own Docelix account?", "For ongoing work, clients invite you to their workspace with a role. For a one-off handover, a share link is enough: it works without registration, with a code by email and an expiry date."],
        ["Can I take the data into my practice software?", "Posted data can be exported as a DATEV batch. The lists from a share link are also available as Excel or CSV."],
        ["Does Docelix offer digitisation consulting?", "No. Docelix provides the software; tax and organisational advice comes from your firm."],
      ],
      guides: ["record-retention-austria", "input-vat-deduction-austria", "e-invoicing-austria"],
      review: { status: "approved", reviewer: "Claude (AI) legal review at the owner's request, 2026-12-24, checked against USP.gv.at and § 11 UStG; no Steuerberater sign-off" },
    },
    "features/cash-register": {
      targetQuery: "cash register austria rksv",
      metaTitle: "Austrian cash register with RKSV and fiskaly",
      metaDescription: "Cash register for Austria: sign receipts with fiskaly SIGN AT, set up FinanzOnline, monthly and annual receipts, DEP export, and session closing in Docelix.",
      h1: "Cash register for Austria: checkout with RKSV signing in Docelix",
      intro: "The Docelix cash register connects checkout with your invoices and finance. Receipts are signed through fiskaly SIGN AT, and the FinanzOnline steps are part of the setup.",
      sections: [
        {
          heading: "What the cash register covers",
          paragraphs: ["Everything that happens at the till runs in the same system as your invoices and accounting:"],
          bullets: [
            "Sales with line items and payment method; print the receipt or send it by email",
            "Every receipt signed through fiskaly SIGN AT with a QR code on the receipt",
            "Cash sessions with cash in and cash out, and a session report at closing",
            "Monthly and annual receipts, plus a reminder to check the annual receipt",
            "Cancellation, outage handling, and register replacement",
            "DEP export of the data collection log with verification",
            "Customers can pay open invoices at the till",
          ],
        },
        {
          heading: "Setup in a few steps",
          paragraphs: [
            "Enter your business details, connect fiskaly SIGN AT, and authorise the FinanzOnline connection. Docelix creates the signature creation unit and the register and shows a readiness overview of what is still open.",
            "You release the register for live use only when every check is met. Cashiers get their own access, and every register has an assigned cash account.",
          ],
        },
        {
          heading: "Cash sales in your finance without retyping",
          paragraphs: ["Reviewed cash sessions flow into the Docelix finance overview. You see cash sales next to invoices, purchase documents, and bank movements instead of copying daily reports from a second system."],
        },
      ],
      legal: {
        heading: "Cash-register obligation in Austria: the key points",
        intro: "A short overview based on the Federal Ministry of Finance's business service portal. Clarify details and exceptions with your tax adviser.",
        items: [
          "A cash register is required from annual revenue of 15,000 euros per business when cash sales exceed 7,500 euros a year. Both thresholds must be exceeded. Debit and credit card payments also count as cash sales (§ 131b (4) BAO).",
          "When the thresholds are exceeded for the first time, the obligation starts at the beginning of the fourth month after the end of the VAT return period.",
          "Every cash register needs a technical security device, recognisable by the machine-readable code, such as a QR code, on the receipt. The signature creation unit and the register are registered through FinanzOnline, and the start receipt is checked.",
          "The obligation to issue receipts applies from the first cash sale, even without a cash-register obligation.",
          "Since 1 October 2026, cash receipts may be provided electronically in a simplified way; customers can still ask for a paper receipt, even afterwards until closing time on the same day.",
          "Exemptions apply to certain types of sales, such as outdoor sales or sales in mountain huts up to 45,000 euros net a year, and to online shops where customers do not pay the business directly in cash.",
        ],
        note: "This summary does not replace tax advice. The linked sources in their current version are authoritative.",
      },
      sources: [usp.register],
      limits: {
        heading: "Good to know",
        items: [
          "Signing runs through fiskaly SIGN AT. Operation requires a fiskaly connection and FinanzOnline authorisation.",
          "Which printers and devices you can use depends on your setup. A demo is the best place to check this.",
          "Whether and from when your business must use a cash register is for you and your tax adviser to assess.",
        ],
      },
      faq: [
        ["Is the Docelix cash register RKSV-compliant?", "Every receipt is signed through fiskaly SIGN AT and carries the machine-readable code. Monthly and annual receipts, outage handling, and the DEP export are part of the register."],
        ["How is the register registered with FinanzOnline?", "During setup you authorise the FinanzOnline connection. The readiness overview shows which steps are done and which are still missing."],
        ["Can I send receipts by email instead of paper?", "Yes, a receipt can be sent by email. According to the Ministry of Finance, customers can still ask for a paper receipt, even afterwards until closing time on the same day."],
        ["What happens during an outage?", "Signature or connection outages are shown in the register status and documented. The register guides you through the necessary steps until signing works normally again."],
        ["When do I need a cash register?", "According to the business service portal, from 15,000 euros annual revenue per business when cash sales exceed 7,500 euros a year. Clarify the exact start with your tax adviser."],
      ],
      guides: ["cash-register-obligation-austria-rksv", "record-retention-austria", "vat-rates-austria"],
      review: { status: "approved", reviewer: "Claude (AI) legal review at the owner's request, 2026-12-24, checked against USP.gv.at and § 11 UStG; no Steuerberater sign-off" },
    },
    "solutions/austrian-invoicing": {
      targetQuery: "invoicing software austria",
      metaTitle: "Invoicing software for Austria: invoices under § 11 UStG",
      metaDescription: "Invoicing software for Austrian businesses: quotations, invoices with the required details, recurring invoices, credit notes, reminders, and e-invoices in one system.",
      h1: "Invoicing software for Austria: from quotation to paid invoice",
      intro: "Create quotations and invoices with Austrian VAT rates, check the required details before issuing, and keep open amounts in view until they are paid.",
      sections: [
        {
          heading: "Invoices that fit Austria",
          paragraphs: ["Docelix works with Austrian VAT rates and checks the details an invoice needs before it is issued:"],
          bullets: [
            "Sequential invoice number and issue date",
            "Your VAT number and, where required, the customer's",
            "Small-business exemption notice and reverse-charge note",
            "Due date from the customer's or company's payment terms",
            "PDF from your template, ZUGFeRD, standard UBL, and PEPPOL UBL for public-sector buyers",
          ],
        },
        {
          heading: "From quotation to invoice",
          paragraphs: [
            "Create a quotation from your customer and item records, send it as a PDF, and let the customer accept it online with a digital signature, with an optional deposit. The accepted quotation becomes the invoice.",
            "For ongoing services, set up recurring invoices that are created weekly, monthly, or yearly. Correct mistakes with a credit note or cancellation without changing the original invoice.",
          ],
        },
        {
          heading: "Payments in view until everything is paid",
          paragraphs: ["See open, paid, and overdue invoices at a glance. Send payment reminders through your company email and match incoming payments from the bank statement directly to the invoice."],
        },
      ],
      legal: {
        heading: "Required invoice details in Austria",
        intro: "Under § 11 UStG, an invoice to a business must include the following, among other details. Summarised from the business service portal and the Austrian Economic Chamber:",
        items: [
          "Name and address of the supplier and the recipient",
          "Quantity and usual trade description of the goods or type and scope of the service, and the date or period of supply",
          "Net amount, VAT rate, and VAT amount, separated by rate; for an exempt supply, for example under the small-business exemption, a note saying so",
          "Issue date, sequential invoice number, and the supplier's VAT number",
          "The recipient's VAT number when the total exceeds 10,000 euros and the supply is to a business",
          "For reverse charge, also the recipient's VAT number and a note that the tax liability passes to the recipient",
          "Small-amount invoices up to 400 euros including VAT need fewer details.",
        ],
        note: "This summary does not replace tax advice. Clarify special cases such as intra-community supplies with your tax adviser.",
      },
      sources: [usp.invoice, usp.wkoInvoice],
      limits: {
        heading: "Good to know",
        items: [
          "Docelix checks required details before issuing. The tax treatment of individual transactions stays with your business and tax adviser.",
          "Docelix creates e-invoices as files that you send to customers or submit to public-sector buyers.",
          "Email delivery requires a connected company email.",
        ],
      },
      faq: [
        ["Do Docelix invoices meet the § 11 UStG requirements?", "Before issuing, Docelix checks the invoice number, VAT numbers, tax rates, due date, and small-business notice, among others. The tax assessment of individual transactions stays with you and your tax adviser."],
        ["Can I create recurring invoices?", "Yes. Recurring invoices are created weekly, monthly, or yearly on the schedule you set."],
        ["How do I correct a wrong invoice?", "Issued invoices are never overwritten. Correct them with a credit note or cancellation so the history stays traceable."],
        ["Does Docelix support e-invoices to the federal government?", "Docelix creates PEPPOL UBL for public-sector buyers as well as ZUGFeRD and standard UBL. You submit the file through the designated channel."],
        ["Can customers accept quotations online?", "Yes. Customers open a secure link, review the quotation, and accept it with a digital signature, with an optional deposit."],
      ],
      guides: ["invoice-requirements-austria", "small-business-exemption-austria", "cancel-correct-invoice-austria"],
      review: { status: "approved", reviewer: "Claude (AI) legal review at the owner's request, 2026-12-24, checked against USP.gv.at and § 11 UStG; no Steuerberater sign-off" },
    },
  },
};

export function getLanding(locale: Locale, key: LandingKey): Landing | undefined {
  return landings[locale][key];
}

/**
 * Blog article → the product page that does the work it describes, plus closely related articles. Each topic is one
 * German/English article pair. Keyed by slug, so an unpublished post simply drops out at render time.
 */
type ProductLink = { path: string; label: string };
type BlogTopic = { product: ProductLink; related: string[] };
type Product = { path: string; de: string; en: string };

const product = {
  invoicing: { path: "/solutions/austrian-invoicing", de: "Rechnungsprogramm für Österreich", en: "Invoicing software for Austria" },
  purchases: { path: "/features/purchase-invoices", de: "Eingangsrechnungen erfassen und prüfen", en: "Capture and review purchase invoices" },
  banking: { path: "/features/banking-accounting", de: "Bankdatenimport und Abstimmung", en: "Bank statement import and reconciliation" },
  register: { path: "/features/cash-register", de: "Registrierkasse für Österreich", en: "Cash register for Austria" },
  tax: { path: "/features/tax", de: "Umsatzsteuer vorbereiten", en: "Prepare VAT" },
  eInvoicing: { path: "/features/e-invoicing", de: "E-Rechnungen: ZUGFeRD, UBL und PEPPOL", en: "E-invoicing: ZUGFeRD, UBL and PEPPOL" },
  quotations: { path: "/solutions/quotations", de: "Angebote mit digitaler Annahme und Anzahlung", en: "Quotations with digital acceptance and deposits" },
  reminders: { path: "/features/payment-management", de: "Zahlungen und Mahnungen im Blick", en: "Track payments and reminders" },
  freelancers: { path: "/solutions/freelancers", de: "Docelix für Freelancer:innen", en: "Docelix for freelancers" },
  assets: { path: "/features/assets", de: "Anlagen und Fuhrpark verwalten", en: "Manage assets and vehicles" },
} satisfies Record<string, Product>;

/** [German slug, English slug, product page, related topics by German slug]. */
const topicPairs: Array<[string, string, Product, string[]]> = [
  ["umsatzsteuersaetze-oesterreich", "vat-rates-austria", product.invoicing, ["kleinunternehmerregelung-oesterreich", "rechnung-schreiben-oesterreich-pflichtangaben"]],
  ["vorsteuerabzug-oesterreich", "input-vat-deduction-austria", product.purchases, ["rechnung-schreiben-oesterreich-pflichtangaben", "reverse-charge-oesterreich"]],
  ["einzelunternehmen-gruenden-oesterreich", "start-sole-proprietorship-austria", product.freelancers, ["kleinunternehmerregelung-oesterreich", "einnahmen-ausgaben-rechnung-oder-bilanz"]],
  ["kilometergeld-taggeld-oesterreich", "mileage-allowance-austria", product.assets, ["aufbewahrungspflicht-belege-oesterreich", "einnahmen-ausgaben-rechnung-oder-bilanz"]],
  ["anzahlungsrechnung-schlussrechnung", "deposit-final-invoice-austria", product.quotations, ["angebot-schreiben-oesterreich", "rechnung-schreiben-oesterreich-pflichtangaben"]],
  ["einnahmen-ausgaben-rechnung-oder-bilanz", "cash-basis-or-double-entry-austria", product.banking, ["umsatzsteuervoranmeldung-oesterreich", "aufbewahrungspflicht-belege-oesterreich"]],
  ["umsatzsteuervoranmeldung-oesterreich", "vat-return-austria-uva", product.tax, ["vorsteuerabzug-oesterreich", "umsatzsteuersaetze-oesterreich"]],
  ["reverse-charge-oesterreich", "reverse-charge-austria", product.purchases, ["vorsteuerabzug-oesterreich", "rechnung-schreiben-oesterreich-pflichtangaben"]],
  ["rechnung-stornieren-korrigieren", "cancel-correct-invoice-austria", product.invoicing, ["rechnung-schreiben-oesterreich-pflichtangaben", "anzahlungsrechnung-schlussrechnung"]],
  ["kleinunternehmerregelung-oesterreich", "small-business-exemption-austria", product.invoicing, ["umsatzsteuersaetze-oesterreich", "einzelunternehmen-gruenden-oesterreich"]],
  ["aufbewahrungspflicht-belege-oesterreich", "record-retention-austria", product.purchases, ["registrierkassenpflicht-oesterreich-rksv", "e-rechnung-oesterreich"]],
  ["e-rechnung-oesterreich", "e-invoicing-austria", product.eInvoicing, ["rechnung-schreiben-oesterreich-pflichtangaben", "aufbewahrungspflicht-belege-oesterreich"]],
  ["rechnung-schreiben-oesterreich-pflichtangaben", "invoice-requirements-austria", product.invoicing, ["kleinunternehmerregelung-oesterreich", "rechnung-stornieren-korrigieren"]],
  ["angebot-schreiben-oesterreich", "writing-quotations-austria", product.quotations, ["anzahlungsrechnung-schlussrechnung", "rechnung-schreiben-oesterreich-pflichtangaben"]],
  ["mahnung-schreiben-oesterreich", "payment-reminders-austria", product.reminders, ["rechnung-schreiben-oesterreich-pflichtangaben", "rechnung-stornieren-korrigieren"]],
  ["registrierkassenpflicht-oesterreich-rksv", "cash-register-obligation-austria-rksv", product.register, ["aufbewahrungspflicht-belege-oesterreich", "umsatzsteuersaetze-oesterreich"]],
];

const englishSlug = new Map(topicPairs.map(([de, en]) => [de, en]));
const blogTopics: Record<Locale, Map<string, BlogTopic>> = {
  de: new Map(topicPairs.map(([de, , item, related]) => [de, { product: { path: item.path, label: item.de }, related }])),
  en: new Map(topicPairs.map(([, en, item, related]) => [en, { product: { path: item.path, label: item.en }, related: related.map((slug) => englishSlug.get(slug) ?? slug) }])),
};

export function getBlogTopic(locale: Locale, slug: string): BlogTopic | undefined {
  return blogTopics[locale].get(slug);
}

/** Pages that no article names as its product page, but that articles still explain (German slugs). */
const secondaryGuides: Record<string, string[]> = {
  "/features/documents": ["rechnung-schreiben-oesterreich-pflichtangaben", "angebot-schreiben-oesterreich", "anzahlungsrechnung-schlussrechnung"],
  "/features/finance": ["einnahmen-ausgaben-rechnung-oder-bilanz", "umsatzsteuervoranmeldung-oesterreich"],
  "/features/teams-integrations": ["aufbewahrungspflicht-belege-oesterreich"],
  "/features/mobile": ["aufbewahrungspflicht-belege-oesterreich", "vorsteuerabzug-oesterreich"],
  "/solutions/business-owners": ["einzelunternehmen-gruenden-oesterreich", "einnahmen-ausgaben-rechnung-oder-bilanz"],
  "/solutions/finance-teams": ["umsatzsteuervoranmeldung-oesterreich", "vorsteuerabzug-oesterreich"],
  "/solutions/tax-adviser-collaboration": ["umsatzsteuervoranmeldung-oesterreich", "aufbewahrungspflicht-belege-oesterreich"],
  "/solutions/consultants": ["angebot-schreiben-oesterreich", "rechnung-schreiben-oesterreich-pflichtangaben"],
  "/solutions/saas-online-sales": ["reverse-charge-oesterreich", "e-rechnung-oesterreich"],
};

/** Articles that explain the work a product page does (a feature or solution path), in the page's language; at most 3. */
export function guidesForPath(locale: Locale, path: string): string[] {
  const primary = Array.from(blogTopics[locale]).filter(([, topic]) => topic.product.path === path).map(([slug]) => slug);
  const secondary = (secondaryGuides[path] ?? []).map((slug) => (locale === "de" ? slug : englishSlug.get(slug) ?? slug));
  return Array.from(new Set(primary.concat(secondary))).slice(0, 3);
}
