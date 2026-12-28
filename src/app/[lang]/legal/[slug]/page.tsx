import { formatDate } from "@/lib/dates";
import { twEyebrow, twSectionShell } from "@/styles/shared";
import { twLegalPage, twLegalUpdated } from "@/styles/legal";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { analyticsNotice, analyticsProvider, gtmId, gtmNotice } from "@/lib/analytics";
import { isLocale, locales } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const allowed = ["imprint", "privacy", "cookies"];

export function generateStaticParams() {
  return locales.flatMap((lang) => allowed.map((slug) => ({ lang, slug })));
}

export async function generateMetadata(props: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> { const params = await props.params;
  if (!isLocale(params.lang) || !allowed.includes(params.slug)) return {};

  const de = params.lang === "de";
  const titles: Record<string, string> = {
    imprint: de ? "Impressum" : "Imprint",
    privacy: de ? "Datenschutzerklärung" : "Privacy policy",
    cookies: de ? "Cookie-Richtlinie" : "Cookie policy",
  };
  const description = params.slug === "imprint"
    ? de
      ? "Impressum und Unternehmensangaben der Berrinex FlexKapG für das Produkt Docelix."
      : "Imprint and company details of Berrinex FlexKapG for the Docelix product."
    : params.slug === "privacy"
      ? de
        ? "Wie die Berrinex FlexKapG personenbezogene Daten auf docelix.at und in Docelix verarbeitet: Zwecke, Rechtsgrundlagen, Empfänger und Ihre Rechte."
        : "How Berrinex FlexKapG processes personal data on docelix.at and in Docelix: purposes, legal bases, recipients, and your rights."
      : de
        ? "Welche Cookies und ähnlichen Technologien docelix.at verwendet, wofür sie dienen und wie Sie Ihre Einwilligung ändern."
        : "Which cookies and similar technologies docelix.at uses, what they are for, and how you can change your consent.";

  return pageMetadata({ locale: params.lang, path: `/legal/${params.slug}`, title: titles[params.slug], description });
}

function Imprint({ de }: { de: boolean }) {
  return <>
    <p className={twLegalUpdated}>{de ? "Zuletzt aktualisiert" : "Last updated"}: {formatDate("2026-10-15", de ? "de" : "en")}</p>

    <h2>{de ? "Diensteanbieter und Medieninhaber" : "Service provider and media owner"}</h2>
    <p>
      <strong>Berrinex FlexKapG</strong><br/>
      Wienerstraße 11, Stiege 2, Top 1<br/>
      2482 Münchendorf<br/>
      Österreich
    </p>
    <p>{de
      ? "Docelix ist ein Softwareprodukt der Berrinex FlexKapG. Docelix ist keine eigenständige juristische Person; sämtliche Leistungen und Inhalte dieses Webauftritts werden von der Berrinex FlexKapG bereitgestellt."
      : "Docelix is a software product of Berrinex FlexKapG. Docelix is not a separate legal entity; all services and content on this website are provided by Berrinex FlexKapG."
    }</p>

    <h2>{de ? "Unternehmensangaben" : "Company information"}</h2>
    <p>
      {de ? "Rechtsform" : "Legal form"}: {de ? "Flexible Kapitalgesellschaft (FlexKapG)" : "Flexible Company (FlexKapG)"}<br/>
      {de ? "Firmenbuchnummer" : "Commercial register number"}: FN 677337i<br/>
      {de ? "Firmenbuchgericht" : "Commercial register court"}: Landesgericht Wiener Neustadt<br/>
      GISA-{de ? "Zahl" : "number"}: 39619730<br/>
      GLN: 9110039177237<br/>
      {de ? "Geschäftsführer" : "Managing Director"}: Zohaib Ali
    </p>

    <h2>{de ? "Kontakt" : "Contact"}</h2>
    <p>
      {de ? "Telefon" : "Phone"}: <a href="tel:+4367761991832">+43 677 61991832</a><br/>
      E-Mail: <a href="mailto:office@berrinex.com">office@berrinex.com</a><br/>
      Website: <a href="https://berrinex.com" target="_blank" rel="noreferrer">berrinex.com</a>
    </p>

    <h2>{de ? "Gewerbe- und Aufsichtsangaben" : "Trade and regulatory information"}</h2>
    <p>
      {de ? "Unternehmensgegenstand und Gewerbewortlaut" : "Business purpose and trade description"}: {de
        ? "Entwicklung von Software sowie IT-Dienstleistungen, insbesondere künstliche Intelligenz und Webentwicklung; Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik."
        : "Software development and IT services, particularly artificial intelligence and web development; services in automatic data processing and information technology."
      }<br/>
      {de ? "Berufsbezeichnung" : "Professional title"}: IT-{de ? "Dienstleistung" : "services"}<br/>
      {de ? "Verleihungsstaat" : "Country of award"}: Österreich / Austria<br/>
      {de ? "Zuständige Behörde gemäß ECG" : "Competent authority under the Austrian E-Commerce Act"}: Bezirkshauptmannschaft Mödling<br/>
      {de ? "Kammerzugehörigkeit" : "Chamber membership"}: Wirtschaftskammer Niederösterreich, Fachgruppe Unternehmensberatung, Buchhaltung und Informationstechnologie<br/>
      {de ? "Anwendbare Rechtsvorschriften" : "Applicable professional law"}: <a href="https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517" target="_blank" rel="noreferrer">Gewerbeordnung 1994 (GewO)</a>
    </p>

    <h2>{de ? "Grundlegende Richtung des Mediums" : "Editorial purpose"}</h2>
    <p>
      {de ? "Medieninhaber, Herausgeber und Redaktion" : "Media owner, publisher, and editor"}: Berrinex FlexKapG<br/>
      {de ? "Inhaltlich verantwortlich" : "Responsible for content"}: Zohaib Ali
    </p>
    <p>{de
      ? "Information über Docelix, die Produkte und Leistungen der Berrinex FlexKapG sowie über Themen aus den Bereichen Unternehmenssoftware, Rechnungswesen, Automatisierung und Informationstechnologie."
      : "Information about Docelix, the products and services of Berrinex FlexKapG, and topics relating to business software, accounting, automation, and information technology."
    }</p>

    <h2>{de ? "Alternative Streitbeilegung" : "Alternative dispute resolution"}</h2>
    <p>{de
      ? "Die Berrinex FlexKapG ist weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Die frühere Online-Streitbeilegungsplattform der Europäischen Kommission wurde am 20. Juli 2025 eingestellt."
      : "Berrinex FlexKapG is neither obliged nor willing to participate in dispute-resolution proceedings before a consumer arbitration body. The European Commission’s former Online Dispute Resolution platform was discontinued on 20 July 2025."
    }</p>

    <h2>{de ? "Haftungsausschluss" : "Disclaimer"}</h2>
    <h3>{de ? "Inhalte dieses Webauftritts" : "Website content"}</h3>
    <p>{de
      ? "Die Inhalte dieser Website werden mit angemessener Sorgfalt erstellt und regelmäßig aktualisiert. Dennoch können wir keine Gewähr für die Vollständigkeit, Richtigkeit, Aktualität oder dauerhafte Verfügbarkeit unentgeltlich bereitgestellter Informationen übernehmen. Produktbeschreibungen, Statusangaben und Roadmap-Hinweise stellen keine Garantie, Rechts- oder Steuerberatung dar. Zwingende gesetzliche Haftungsbestimmungen bleiben unberührt."
      : "The content of this website is prepared with reasonable care and updated regularly. Nevertheless, we cannot guarantee the completeness, accuracy, timeliness, or continuous availability of information provided free of charge. Product descriptions, availability labels, and roadmap information do not constitute a warranty or legal or tax advice. Mandatory statutory liability remains unaffected."
    }</p>

    <h3>{de ? "Externe Links" : "External links"}</h3>
    <p>{de
      ? "Diese Website kann Links zu externen Websites enthalten. Für deren Inhalt, Datenschutz und Verfügbarkeit sind ausschließlich die jeweiligen Betreiber verantwortlich. Verlinkte Seiten werden bei der erstmaligen Verknüpfung auf erkennbare Rechtsverstöße geprüft. Eine laufende Kontrolle ohne konkreten Hinweis ist nicht zumutbar. Sobald uns ein rechtswidriger oder fehlerhafter Inhalt bekannt wird, prüfen wir den Hinweis und entfernen den Link erforderlichenfalls."
      : "This website may contain links to external websites. Their respective operators are solely responsible for their content, privacy practices, and availability. Linked pages are checked for apparent legal violations when first linked. Continuous monitoring without a specific indication is not reasonably possible. If unlawful or incorrect content is brought to our attention, we will review the notice and remove the link where appropriate."
    }</p>

    <h3>{de ? "Änderungen und Verfügbarkeit" : "Changes and availability"}</h3>
    <p>{de
      ? "Wir behalten uns vor, unentgeltliche Website-Inhalte jederzeit ohne Vorankündigung zu ändern, zu ergänzen oder zu entfernen sowie die Veröffentlichung vorübergehend oder dauerhaft einzustellen. Vertraglich vereinbarte Leistungen und zwingende Verbraucherrechte bleiben davon unberührt."
      : "We may change, supplement, or remove free website content without prior notice and may suspend or discontinue its publication. Contractually agreed services and mandatory consumer rights remain unaffected."
    }</p>

    <h2>{de ? "Urheberrecht" : "Copyright"}</h2>
    <p>{de
      ? "Texte, Grafiken, Bilder, Videos, Software, Marken, Designs, Dokumente und sonstige Inhalte dieses Webauftritts sind urheber-, marken- und kennzeichenrechtlich geschützt. Rechte Dritter bleiben vorbehalten. Die bloße Nennung einer Marke bedeutet nicht, dass sie frei von Rechten Dritter ist."
      : "Text, graphics, images, videos, software, trademarks, designs, documents, and other content on this website are protected by copyright, trademark, and related laws. Third-party rights remain reserved. The mere mention of a trademark does not mean that it is free of third-party rights."
    }</p>
    <p>{de ? "Ohne vorherige schriftliche Zustimmung der Berrinex FlexKapG oder des jeweiligen Rechteinhabers ist es, soweit nicht gesetzlich erlaubt, insbesondere nicht gestattet, Inhalte ganz oder teilweise:" : "Without prior written permission from Berrinex FlexKapG or the respective rights holder, and unless permitted by law, you may not reproduce or use all or part of the content by:"}</p>
    <ul>
      <li>{de ? "zu kopieren, zu vervielfältigen, hochzuladen, erneut zu veröffentlichen, zu verbreiten oder öffentlich zugänglich zu machen;" : "copying, reproducing, uploading, republishing, distributing, or making it publicly available;"}</li>
      <li>{de ? "auf anderen Websites, in Anwendungen oder über automatisierte Werkzeuge zu übernehmen oder nachzubilden;" : "incorporating or replicating it on other websites, in applications, or through automated tools;"}</li>
      <li>{de ? "zu bearbeiten, zu übersetzen oder abgeleitete Werke daraus zu erstellen;" : "modifying or translating it, or creating derivative works;"}</li>
      <li>{de ? "zu verkaufen, zu lizenzieren oder anderweitig an Dritte zu übertragen; oder" : "selling, licensing, or otherwise transferring it to third parties; or"}</li>
      <li>{de ? "Rechte Dritter, insbesondere Urheber-, Marken-, Design-, Patent-, Datenschutz- oder Persönlichkeitsrechte, zu verletzen." : "infringing third-party rights, including copyright, trademark, design, patent, privacy, or personality rights."}</li>
    </ul>

    <h2>{de ? "Datenschutz und unerwünschte Werbung" : "Privacy and unsolicited advertising"}</h2>
    <p>{de
      ? <>Informationen zur Verarbeitung personenbezogener Daten und zu Ihren Rechten finden Sie in unserer <Link href="/de/legal/privacy">Datenschutzerklärung</Link>. Die Veröffentlichung von Post-, Telefon- und E-Mail-Kontaktdaten im Impressum gilt nicht als Einwilligung in die Zusendung unaufgeforderter Werbung. Rechtliche Schritte gegen unzulässige Kontaktaufnahme oder Spam bleiben vorbehalten.</>
      : <>Information about the processing of personal data and your rights is available in our <Link href="/en/legal/privacy">privacy policy</Link>. Publishing postal, telephone, and email contact details in this imprint does not constitute consent to unsolicited advertising. We reserve the right to take legal action against unlawful contact or spam.</>
    }</p>

    <h2>{de ? "Anwendbares Recht und Gerichtsstand" : "Applicable law and jurisdiction"}</h2>
    <p>{de
      ? "Es gilt österreichisches Recht. Für Verbraucher:innen bleiben zwingende Schutzbestimmungen ihres gewöhnlichen Aufenthaltsstaates und die gesetzlichen Gerichtsstände unberührt. Im unternehmerischen Geschäftsverkehr gelten die vertraglich vereinbarten beziehungsweise gesetzlichen Gerichtsstände."
      : "Austrian law applies. Mandatory consumer protections in the consumer’s country of habitual residence and statutory jurisdictions remain unaffected. In business-to-business transactions, the contractually agreed or statutory places of jurisdiction apply."
    }</p>

    <h2>{de ? "Rechtliche Wirksamkeit" : "Legal validity"}</h2>
    <p>{de
      ? "Dieses Impressum und der Haftungsausschluss sind Bestandteil dieses Webauftritts. Sollten einzelne Formulierungen unwirksam oder undurchführbar sein, gelten an ihrer Stelle die gesetzlichen Regelungen; die übrigen Inhalte bleiben im rechtlich zulässigen Umfang unberührt."
      : "This imprint and disclaimer form part of this website. If an individual provision is invalid or unenforceable, the applicable statutory rules take its place; the remaining content remains unaffected to the extent permitted by law."
    }</p>

    <p>{de
      ? "Unternehmensangaben gemäß § 5 ECG, § 14 UGB, § 63 GewO und § 25 MedienG."
      : "Company information provided pursuant to § 5 ECG, § 14 UGB, § 63 GewO, and § 25 MedienG (Austrian Media Act)."
    }</p>
  </>;
}

function PrivacyPolicy({ de }: { de: boolean }) {
  if (de) return <>
    <p className={twLegalUpdated}>Zuletzt aktualisiert: {formatDate("2026-12-21", "de")}</p>
    <p>
      Diese Datenschutzerklärung erläutert, wie die Berrinex FlexKapG personenbezogene Daten bei der Nutzung der
      Docelix-Website und der Docelix-Anwendung verarbeitet. Personenbezogene Daten sind alle Informationen, die sich
      auf eine identifizierte oder identifizierbare natürliche Person beziehen.
    </p>

    <h2>1. Verantwortlicher</h2>
    <p>
      <strong>Berrinex FlexKapG</strong><br/>
      Wienerstraße 11, Stiege 2, Top 1<br/>
      2482 Münchendorf, Österreich<br/>
      E-Mail: <a href="mailto:office@berrinex.com">office@berrinex.com</a><br/>
      Telefon: <a href="tel:+4367761991832">+43 677 61991832</a>
    </p>
    <p>Docelix ist ein Produkt der Berrinex FlexKapG und keine eigenständige juristische Person.</p>

    <h2>2. Geltungsbereich und Rollenverteilung</h2>
    <p>
      Diese Erklärung gilt für die öffentlich zugängliche Website, Kontakt- und Demoanfragen sowie die Nutzung der
      Docelix-Software. Für Konto-, Vertrags-, Abrechnungs- und Supportdaten ist die Berrinex FlexKapG grundsätzlich
      Verantwortliche im Sinne der DSGVO.
    </p>
    <p>
      Soweit Geschäftskund:innen in Docelix Daten eigener Kund:innen, Lieferant:innen, Beschäftigter oder sonstiger
      Personen verarbeiten, entscheidet regelmäßig das jeweilige Unternehmen über Zweck und Mittel dieser Verarbeitung.
      In diesem Fall ist das Unternehmen Verantwortlicher und die Berrinex FlexKapG verarbeitet die Daten als
      Auftragsverarbeiterin auf Grundlage einer Vereinbarung gemäß Art. 28 DSGVO. Kund:innen müssen sicherstellen, dass
      sie zur Eingabe und Verarbeitung dieser Daten berechtigt sind und betroffene Personen ordnungsgemäß informieren.
    </p>

    <h2>3. Besuch der Website und Server-Protokolle</h2>
    <p>
      Beim Aufruf der Website können technisch erforderliche Verbindungsdaten verarbeitet werden, insbesondere
      IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer-URL, Browser, Betriebssystem, Sprache, Geräteinformationen,
      übertragene Datenmenge und HTTP-Status. Die Verarbeitung dient der Bereitstellung, Stabilität, Fehleranalyse und
      Sicherheit der Website. Rechtsgrundlage ist unser berechtigtes Interesse gemäß Art. 6 Abs. 1 lit. f DSGVO.
      Protokolldaten werden nur so lange gespeichert, wie dies für Betrieb und Sicherheit erforderlich ist, und danach
      gelöscht oder anonymisiert, sofern keine konkrete Sicherheitsprüfung oder gesetzliche Pflicht eine längere
      Aufbewahrung erfordert.
    </p>

    <h2>4. Kontakt- und Demoanfragen</h2>
    <p>
      Wenn Sie uns per Formular, E-Mail oder Telefon kontaktieren, verarbeiten wir die von Ihnen angegebenen Daten. Im
      Websiteformular sind dies insbesondere Vor- und Nachname, geschäftliche E-Mail-Adresse, Unternehmen, Teamgröße,
      Nachricht und Einwilligungsnachweis. Wir verwenden diese Daten, um die Anfrage zu bearbeiten, Rückfragen zu stellen
      und vorvertragliche Maßnahmen durchzuführen.
    </p>
    <p>
      Je nach Inhalt der Anfrage sind die Rechtsgrundlagen Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen oder
      Vertrag), Art. 6 Abs. 1 lit. f DSGVO (effiziente Kommunikation und Kund:innenservice) oder Art. 6 Abs. 1 lit. a
      DSGVO (Einwilligung). Anfragedaten werden gelöscht, sobald die Bearbeitung abgeschlossen ist und keine gesetzlichen
      Aufbewahrungspflichten oder berechtigten Gründe, etwa die Abwehr von Rechtsansprüchen, entgegenstehen.
    </p>

    <h2>5. Benutzerkonto, Authentifizierung und Verwaltung</h2>
    <p>
      Für die Einrichtung und Nutzung eines Docelix-Kontos verarbeiten wir insbesondere Namen, E-Mail-Adresse,
      Anmeldeinformationen, Unternehmenszuordnung, Rollen, Berechtigungen, Einstellungen, Einladungen sowie technische
      Sitzungs- und Sicherheitsdaten. Dies ist erforderlich, um Konten bereitzustellen, Nutzer:innen zu authentifizieren,
      Zugriffe zu steuern, Missbrauch zu verhindern und den Vertrag zu erfüllen. Rechtsgrundlagen sind Art. 6 Abs. 1
      lit. b und lit. f DSGVO sowie, soweit erforderlich, Art. 6 Abs. 1 lit. c DSGVO.
    </p>
    <p>
      Für Authentifizierung und zentrale Anwendungsinfrastruktur setzen wir <a href="https://supabase.com/privacy" target="_blank" rel="noreferrer">Supabase</a> ein.
      Wenn Sie „Mit Google fortfahren“ wählen, erhält Docelix die von Google im Einwilligungsdialog freigegebenen
      Profildaten, typischerweise Name, E-Mail-Adresse und eine Konto-ID. Die Verarbeitung erfolgt zur von Ihnen
      gewünschten Anmeldung gemäß Art. 6 Abs. 1 lit. b DSGVO. Es gelten ergänzend die
      <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer"> Datenschutzbestimmungen von Google</a>.
    </p>

    <h3>Anmeldung mit ID Austria</h3>
    <h4>Verarbeitete Daten</h4>
    <p>
      Wenn Sie ID Austria verwenden, verarbeitet Docelix, soweit bei der Authentifizierung bereitgestellt, folgende
      Informationen:
    </p>
    <ul>
      <li>Ihr bereichsspezifisches Personenkennzeichen (bPK);</li>
      <li>Ihr Vor- und Nachname;</li>
      <li>technische Informationen zum Identitätsanbieter, zum Vertrauensniveau und zum Identitätsstatus, insbesondere zur Unterscheidung von Test- und Produktividentitäten; sowie</li>
      <li>technische Transaktions-, Sitzungs- und Sicherheitsinformationen, die für eine sichere Authentifizierung erforderlich sind.</li>
    </ul>
    <p>
      Vor- und Nachname werden insbesondere zur Vorbefüllung Ihres Benutzerprofils verwendet. Ihre geschäftliche
      E-Mail-Adresse erheben wir separat und verifizieren sie über einen Bestätigungslink. Über ID Austria fragen wir
      keine E-Mail-Adresse, kein Geburtsdatum, keine Adresse und keine zusätzlichen Registerinformationen ab.
    </p>
    <p>Ihre ID-Austria-Anmeldedaten werden bei der Authentifizierung nicht an Docelix übermittelt.</p>

    <h4>Schutz Ihres Personenkennzeichens</h4>
    <p>
      Das bPK wird während der Authentifizierung verarbeitet, aber weder dauerhaft im Klartext gespeichert noch in der
      Benutzeroberfläche angezeigt. Um wiederkehrende Nutzer:innen zu erkennen, kombiniert Docelix das bPK mit der
      Kennung des Identitätsanbieters und erzeugt mithilfe eines geheimen Schlüssels einen kryptografisch geschützten
      Abgleichswert.
    </p>
    <p>Dieser Abgleichswert ist mit Ihrem Docelix-Konto verknüpft. Es handelt sich um pseudonymisierte personenbezogene Daten, nicht um anonyme Daten.</p>
    <p>
      ID-Austria-Identitätstoken werden im Docelix-Backend verifiziert und nicht an die Benutzeroberfläche weitergegeben.
      Nach erfolgreicher Verifizierung wird eine reguläre Docelix-Sitzung erstellt.
    </p>

    <h4>Registrierung und Kontoverknüpfung</h4>
    <p>
      Bei der erstmaligen Registrierung werden Sie gebeten, eine geschäftliche E-Mail-Adresse anzugeben und zu
      verifizieren. Vor Abschluss der Registrierung erhalten Sie die erforderlichen Informationen zu den
      Nutzungsbedingungen und zur Verarbeitung Ihrer personenbezogenen Daten.
    </p>
    <p>
      Ein bestehendes Docelix-Konto wird nicht allein deshalb automatisch mit einer ID-Austria-Identität verknüpft,
      weil Namen oder E-Mail-Adressen übereinstimmen. Die Verknüpfung erfolgt über einen separaten Prozess, der von
      einem Konto aus gestartet wird, bei dem Sie bereits angemeldet sind.
    </p>

    <h4>Rechtsgrundlagen</h4>
    <p>
      Die für Ihre gewünschte Registrierung, Anmeldung und Kontoverknüpfung erforderliche Verarbeitung beruht auf
      Art. 6 Abs. 1 lit. b DSGVO, soweit sie erforderlich ist, um den gewünschten Kontozugang bereitzustellen oder
      vorvertragliche Maßnahmen durchzuführen.
    </p>
    <p>
      Die Verarbeitung zur Absicherung der Authentifizierung, zur Verhinderung von Missbrauch und zur Untersuchung
      sicherheitsbezogener Ereignisse beruht auf Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist der Schutz
      von Benutzerkonten, Unternehmensdaten und unserer technischen Infrastruktur.
    </p>
    <p>
      Ihre freiwillige Entscheidung, ID Austria zu verwenden, bedeutet nicht, dass sämtliche damit verbundene
      Verarbeitung datenschutzrechtlich auf einer Einwilligung beruht.
    </p>

    <h4>Empfänger und beteiligte Dienste</h4>
    <p>
      Für die Authentifizierung ist die erforderliche Kommunikation zwischen Ihrem Gerät, dem ID-Austria-System und
      dem Docelix-Backend notwendig. Die Verarbeitung durch die an der Bereitstellung von ID Austria beteiligten
      Organisationen unterliegt außerdem deren jeweiligen Datenschutzinformationen.
    </p>
    <p>
      Auf Seiten von Docelix können die in dieser Datenschutzerklärung beschriebenen Hosting-, Datenbank-,
      Authentifizierungs- und Sicherheitsanbieter einbezogen sein, soweit dies zur Bereitstellung der Funktion
      erforderlich ist. Dazu gehört Supabase zur Verwaltung Ihres Docelix-Kontos und der regulären Anwendungssitzung.
    </p>
    <p>
      Informationen zu möglichen Übermittlungen außerhalb des Europäischen Wirtschaftsraums und den angewandten
      Garantien finden Sie in Abschnitt 13 dieser Datenschutzerklärung.
    </p>

    <h4>Speicherdauer und Sicherheitsprotokolle</h4>
    <p>
      Die Kontoverknüpfung und der pseudonymisierte Abgleichswert werden grundsätzlich so lange gespeichert, wie die
      Verbindung für Ihr Konto aktiv ist. Wenn Sie ID Austria trennen oder Ihr Konto löschen, werden diese Datensätze
      gelöscht, sofern keine konkret anwendbare gesetzliche Pflicht oder ein anderer rechtlich begründeter
      Aufbewahrungsgrund entgegensteht.
    </p>
    <p>
      Unvollständige Authentifizierungs- und Registrierungsdatensätze werden nach Ablauf ihrer technischen Gültigkeit
      durch regelmäßige Bereinigungsprozesse gelöscht. Die Bereinigung erfolgt spätestens nach
      <strong>[tatsächliche Löschfrist einfügen]</strong>.
    </p>
    <p>
      Sicherheitsprotokolle können den Zeitpunkt und das Ergebnis eines Vorgangs, Nutzer- oder Transaktionsreferenzen
      sowie erforderliche technische Informationen enthalten. Registrierungs- und Bestätigungsdatensätze können
      außerdem die IP-Adresse, Browserinformationen und Versionen der bestätigten Rechtshinweise enthalten.
    </p>
    <p>
      Sicherheitsprotokolle werden grundsätzlich für <strong>[tatsächliche Aufbewahrungsfrist einfügen]</strong>
      gespeichert. Nachweise rechtlich relevanter Erklärungen werden für <strong>[Aufbewahrungsfrist oder eindeutige
      Aufbewahrungskriterien einfügen]</strong> aufbewahrt. Eine längere Speicherung erfolgt nur, soweit dies
      erforderlich und gesetzlich zulässig ist, etwa zur Untersuchung eines konkreten Sicherheitsvorfalls oder zur
      Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
    </p>

    <h4>Trennung von ID Austria und Ihre Rechte</h4>
    <p>
      Sie können ID Austria in Ihren Profileinstellungen trennen, sobald eine alternative Anmeldemethode eingerichtet
      ist. Diese Voraussetzung soll verhindern, dass Sie den Zugang zu Ihrem Konto verlieren. Die Trennung von
      ID Austria bei Docelix deaktiviert Ihre ID-Austria-Identität nicht.
    </p>
    <p>
      Ihre Datenschutzrechte, einschließlich Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und
      Widerspruch, soweit anwendbar, bleiben unberührt. Weitere Informationen und unsere Kontaktdaten finden Sie in
      Abschnitt 16 dieser Datenschutzerklärung.
    </p>

    <h2>6. Nutzung von Docelix und Geschäftsdokumente</h2>
    <p>
      Je nach verwendeten Funktionen verarbeiten wir Stammdaten von Unternehmen und Kontaktpersonen, Kund:innen- und
      Lieferant:innendaten, Angebote, Aufträge, Rechnungen, Belege, Buchungs- und Kontodaten, Zahlungsinformationen,
      Steuermerkmale, Dateien, E-Mails, Notizen, Nutzungs- und Aktivitätsprotokolle sowie Supportinhalte. Die Verarbeitung
      erfolgt zur Bereitstellung der vereinbarten Softwarefunktionen, zur Datensicherheit, Fehlerbehebung und Erfüllung
      gesetzlicher Pflichten auf Grundlage von Art. 6 Abs. 1 lit. b, c und f DSGVO.
    </p>
    <p>
      Bitte laden Sie nur Daten hoch, die für den jeweiligen Geschäftszweck erforderlich sind. Docelix ist nicht dafür
      vorgesehen, besondere Kategorien personenbezogener Daten nach Art. 9 DSGVO ohne geeignete Rechtsgrundlage und
      zusätzliche Schutzmaßnahmen zu verarbeiten.
    </p>

    <h2>7. Dokumentenerkennung und KI-gestützte Funktionen</h2>
    <p>
      Wenn Sie Dokumentenerkennung, Extraktion, Klassifizierung oder KI-gestützte Assistenz verwenden, können hochgeladene
      Dokumente, Bilder, extrahierte Texte und Ihre Eingaben verarbeitet werden, um die angeforderte Funktion auszuführen.
      Je nach Funktion können hierfür vertraglich gebundene OCR-, Cloud- oder KI-Dienstleister eingesetzt werden. Die
      Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO; Sicherheits- und Qualitätskontrollen beruhen zusätzlich auf Art. 6
      Abs. 1 lit. f DSGVO. Ergebnisse können fehlerhaft sein und sollten vor einer geschäftlichen, steuerlichen oder
      rechtlichen Verwendung geprüft werden.
    </p>
    <p>
      Docelix trifft auf Grundlage dieser Funktionen keine ausschließlich automatisierten Entscheidungen, die Ihnen
      gegenüber rechtliche Wirkung entfalten oder Sie in ähnlicher Weise erheblich beeinträchtigen, sofern Sie nicht vorab
      gesondert darüber informiert werden.
    </p>

    <h2>8. Optionale E-Mail- und Drittanbieter-Integrationen</h2>
    <p>
      Sie können Docelix freiwillig mit Google Gmail oder Microsoft Outlook/Microsoft 365 verbinden. Nach Ihrer Freigabe
      verarbeitet Docelix die erforderlichen Kontoangaben, OAuth-Berechtigungen und -Token sowie je nach der
      ausgewählten Funktion Nachrichten, Absender:innen, Empfänger:innen, Betreffzeilen, Metadaten und Anhänge. Dies dient
      dem Import geschäftlicher Dokumente sowie dem Senden und Beantworten von E-Mails. Rechtsgrundlage ist Art. 6 Abs. 1
      lit. b DSGVO. Sie können die Verbindung in Docelix und in den Sicherheitseinstellungen Ihres Anbieter-Kontos trennen.
    </p>
    <p>
      Weitere Informationen finden Sie bei <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google</a> und
      <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noreferrer"> Microsoft</a>. Andere
      Integrationen werden nur aktiviert, wenn Sie diese ausdrücklich verbinden; Umfang und Berechtigungen werden vor der
      Verbindung angezeigt.
    </p>

    <h2>9. Abonnements und Zahlungen</h2>
    <p>
      Für kostenpflichtige Abonnements und die Zahlungsabwicklung setzen wir <a href="https://stripe.com/privacy" target="_blank" rel="noreferrer">Stripe</a> ein.
      Dabei können Identitäts- und Kontaktdaten, Unternehmens- und Rechnungsdaten, Abonnementstatus, Zahlungsreferenzen,
      Transaktionsdaten und Betrugspräventionssignale verarbeitet werden. Vollständige Karten- oder Kontodaten werden
      grundsätzlich direkt von Stripe erhoben. Rechtsgrundlagen sind Art. 6 Abs. 1 lit. b DSGVO für Vertragsdurchführung,
      Art. 6 Abs. 1 lit. c DSGVO für gesetzliche Abrechnungs- und Aufbewahrungspflichten sowie Art. 6 Abs. 1 lit. f DSGVO
      für Betrugsprävention und sichere Zahlungsabwicklung.
    </p>

    <h2>10. Registrierkasse, RKSV und FinanzOnline</h2>
    <p>
      Soweit die österreichischen Registrierkassenfunktionen aktiviert sind, verarbeitet Docelix Unternehmens- und
      Steueridentifikatoren, Kassen- und Signaturdaten, Beleg- und Transaktionsdaten, Status- und Prüfprotokolle sowie die
      zur Einrichtung erforderlichen Angaben. Zur gesetzeskonformen Signierung und technischen Kommunikation mit
      FinanzOnline wird <a href="https://www.fiskaly.com/privacy-policy" target="_blank" rel="noreferrer">fiskaly</a> eingesetzt.
      Die Verarbeitung erfolgt zur Vertragsdurchführung und Erfüllung steuer- und kassenrechtlicher Pflichten gemäß Art. 6
      Abs. 1 lit. b und c DSGVO sowie zur Gewährleistung eines sicheren Betriebs gemäß Art. 6 Abs. 1 lit. f DSGVO. Diese
      Daten können aufgrund gesetzlicher Vorgaben langfristig aufzubewahren sein.
    </p>

    <h2>11. Lokale Speicherung, Cookies und ähnliche Technologien</h2>
    {analyticsProvider && <p>{analyticsNotice.de}</p>}
    {gtmId && <p>{gtmNotice.de}</p>}
    <p>
      {gtmId ? "" : analyticsProvider ? "Werbetracker setzt die Marketing-Website nicht ein. " : "Die Marketing-Website setzt derzeit keine optionalen Analyse- oder Werbetracker ein. "}Technisch notwendige Cookies,
      Local Storage oder Session Storage können auf der Website und insbesondere in der Anwendung verwendet werden, um
      Sitzungen und Anmeldungen aufrechtzuerhalten, Sicherheitsabläufe durchzuführen, die Sprache und Einstellungen zu
      speichern sowie die von Ihnen angeforderten Funktionen bereitzustellen. Rechtsgrundlagen sind § 165 Abs. 3 TKG 2021
      und Art. 6 Abs. 1 lit. b beziehungsweise f DSGVO. Analyse- oder Marketingtechnologien, die Cookies setzen oder auf Ihr
      Endgerät zugreifen, werden nur nach Ihrer Einwilligung eingesetzt. Weitere Informationen finden Sie in der <Link href="/de/legal/cookies">Cookie-Richtlinie</Link>.
    </p>

    <h2>12. Empfänger:innen und Auftragsverarbeiter</h2>
    <p>Personenbezogene Daten erhalten nur jene Stellen, die sie für die genannten Zwecke benötigen. Dazu können gehören:</p>
    <ul>
      <li>Hosting-, Datenbank-, Speicher-, Authentifizierungs-, Sicherheits- und Supportdienstleister;</li>
      <li>Zahlungs- und Abrechnungsdienstleister;</li>
      <li>von Ihnen aktivierte E-Mail-, Cloud-, OCR-, KI-, Buchhaltungs- und andere Integrationsanbieter;</li>
      <li>fiskaly und zuständige Behörden bei Nutzung gesetzlicher Registrierkassenfunktionen;</li>
      {gtmId && <li>Google (Google Tag Manager und darüber geladene Dienste) auf der Website, nur mit Ihrer Einwilligung;</li>}
      <li>Steuer-, Rechts- und sonstige professionelle Berater:innen; sowie</li>
      <li>Gerichte, Behörden und sonstige Stellen, soweit eine gesetzliche Pflicht besteht.</li>
    </ul>
    <p>
      Dienstleister werden sorgfältig ausgewählt und, soweit erforderlich, durch Verträge nach Art. 28 DSGVO gebunden.
      Eine aktuelle Übersicht wesentlicher Auftragsverarbeiter kann unter <a href="mailto:office@berrinex.com">office@berrinex.com</a> angefordert werden.
    </p>

    <h2>13. Übermittlungen in Drittländer</h2>
    <p>
      Einige Anbieter oder deren Unterauftragsverarbeiter können Daten außerhalb des Europäischen Wirtschaftsraums
      verarbeiten. In solchen Fällen stützen wir die Übermittlung, soweit erforderlich, auf einen Angemessenheitsbeschluss
      der Europäischen Kommission, Standardvertragsklauseln gemäß Art. 46 DSGVO oder eine andere zulässige Garantie und
      prüfen ergänzende Schutzmaßnahmen. Informationen zu den konkret anwendbaren Garantien können Sie bei uns anfordern.
    </p>

    <h2>14. Speicherdauer</h2>
    <p>
      Wir speichern personenbezogene Daten nur so lange, wie dies für den jeweiligen Zweck, die Vertragsdurchführung,
      Sicherheitsinteressen oder gesetzliche Pflichten erforderlich ist. Konto- und Inhaltsdaten werden grundsätzlich für
      die Dauer des Vertrags und eine angemessene Abwicklungs- und Sicherungsfrist gespeichert. Nach
      <a href="https://ris.bka.gv.at/eli/drgbl/1897/219/P212/" target="_blank" rel="noreferrer"> § 212 Unternehmensgesetzbuch (UGB)</a> sind
      insbesondere Bücher, Inventare, Eröffnungsbilanzen, Jahresabschlüsse und Lageberichte, Konzernabschlüsse und
      Konzernlageberichte, empfangene Geschäftsbriefe, Abschriften abgesendeter Geschäftsbriefe sowie Buchungsbelege
      grundsätzlich sieben Jahre geordnet aufzubewahren. Sie sind darüber hinaus so lange aufzubewahren, wie sie für ein
      anhängiges gerichtliches oder behördliches Verfahren, in dem das Unternehmen Parteistellung hat, von Bedeutung sind.
      Weitere steuer-, registrierkassen-, verjährungs- oder spezialgesetzliche Fristen können ebenfalls gelten. Anschließend
      werden die Daten gelöscht oder anonymisiert, sofern keine weitere Rechtsgrundlage besteht. Sicherungskopien werden im
      Rahmen geregelter Löschzyklen überschrieben.
    </p>

    <h2>15. Datensicherheit</h2>
    <p>
      Wir setzen angemessene technische und organisatorische Maßnahmen ein, um personenbezogene Daten gegen Verlust,
      unbefugten Zugriff, Veränderung und Offenlegung zu schützen. Dazu gehören insbesondere verschlüsselte Übertragung,
      rollenbasierte Zugriffe, Authentifizierung, Protokollierung, Datensicherung und regelmäßige Überprüfung der
      Sicherheitsmaßnahmen. Ein absoluter Schutz kann bei elektronischer Datenübertragung nicht garantiert werden.
    </p>

    <h2>16. Ihre Rechte</h2>
    <p>Unter den gesetzlichen Voraussetzungen haben Sie insbesondere das Recht auf:</p>
    <ul>
      <li>Auskunft über Ihre personenbezogenen Daten (Art. 15 DSGVO);</li>
      <li>Berichtigung unrichtiger oder Vervollständigung unvollständiger Daten (Art. 16 DSGVO);</li>
      <li>Löschung (Art. 17 DSGVO);</li>
      <li>Einschränkung der Verarbeitung (Art. 18 DSGVO);</li>
      <li>Datenübertragbarkeit (Art. 20 DSGVO);</li>
      <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO); und</li>
      <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO).</li>
    </ul>
    <p>
      Zur Ausübung Ihrer Rechte schreiben Sie an <a href="mailto:office@berrinex.com">office@berrinex.com</a>. Zur
      Vermeidung unbefugter Offenlegung können wir einen geeigneten Identitätsnachweis verlangen. Außerdem haben Sie das
      Recht, Beschwerde bei einer Datenschutzaufsichtsbehörde einzulegen, insbesondere bei der
      <a href="https://www.dsb.gv.at/" target="_blank" rel="noreferrer"> Österreichischen Datenschutzbehörde</a>,
      Barichgasse 40-42, 1030 Wien, E-Mail: <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a>.
    </p>

    <h2>17. Änderungen dieser Datenschutzerklärung</h2>
    <p>
      Wir aktualisieren diese Erklärung, wenn sich Funktionen, Dienstleister oder Rechtslage ändern. Die jeweils aktuelle
      Fassung ist auf dieser Seite verfügbar. Über wesentliche Änderungen, die bestehende Konten betreffen, informieren wir
      in geeigneter Form.
    </p>
  </>;

  return <>
    <p className={twLegalUpdated}>Last updated: {formatDate("2026-12-21", "en")}</p>
    <p>
      This privacy policy explains how Berrinex FlexKapG processes personal data when you use the Docelix website and
      application. Personal data means any information relating to an identified or identifiable natural person.
    </p>

    <h2>1. Controller</h2>
    <p>
      <strong>Berrinex FlexKapG</strong><br/>
      Wienerstraße 11, Stiege 2, Top 1<br/>
      2482 Münchendorf, Austria<br/>
      Email: <a href="mailto:office@berrinex.com">office@berrinex.com</a><br/>
      Phone: <a href="tel:+4367761991832">+43 677 61991832</a>
    </p>
    <p>Docelix is a product of Berrinex FlexKapG and is not a separate legal entity.</p>

    <h2>2. Scope and allocation of roles</h2>
    <p>
      This policy applies to the public website, contact and demo requests, and use of the Docelix software. Berrinex
      FlexKapG generally acts as controller for account, contract, billing, and support data.
    </p>
    <p>
      Where business customers enter data concerning their own customers, suppliers, employees, or other persons into
      Docelix, the relevant business normally determines the purposes and means of processing. In that case, the business
      is the controller and Berrinex FlexKapG processes the data as processor under an agreement pursuant to Article 28
      GDPR. Customers must ensure that they are authorised to enter and process this data and that they provide the
      required information to affected persons.
    </p>

    <h2>3. Website visits and server logs</h2>
    <p>
      When you access the website, technically necessary connection data may be processed, including your IP address,
      date and time, requested page, referrer URL, browser, operating system, language, device information, transferred
      data volume, and HTTP status. We use this information to deliver the website and maintain its stability, security,
      and error diagnostics. The legal basis is our legitimate interest under Article 6(1)(f) GDPR. Log data is retained
      only for as long as required for operations and security, then deleted or anonymised unless a specific security
      investigation or legal obligation requires longer retention.
    </p>

    <h2>4. Contact and demo requests</h2>
    <p>
      If you contact us by form, email, or telephone, we process the information you provide. The website form includes
      your first and last name, work email address, company, team size, message, and record of consent. We use this data to
      respond, handle follow-up questions, and take steps before entering into a contract.
    </p>
    <p>
      Depending on the request, the legal basis is Article 6(1)(b) GDPR (contract or pre-contractual steps), Article
      6(1)(f) GDPR (efficient communications and customer service), or Article 6(1)(a) GDPR (consent). We delete inquiry
      data when it has been resolved unless statutory retention duties or legitimate reasons, such as the defence of legal
      claims, require continued retention.
    </p>

    <h2>5. User accounts, authentication, and administration</h2>
    <p>
      To create and operate a Docelix account, we process information such as names, email addresses, login credentials,
      company membership, roles, permissions, settings, invitations, and technical session and security data. This is
      necessary to provide accounts, authenticate users, control access, prevent misuse, and perform our contract. The
      legal bases are Article 6(1)(b) and (f) GDPR and, where required, Article 6(1)(c) GDPR.
    </p>
    <p>
      We use <a href="https://supabase.com/privacy" target="_blank" rel="noreferrer">Supabase</a> for authentication and
      central application infrastructure. If you choose “Continue with Google”, Docelix receives the profile data released
      by Google in the consent screen, typically your name, email address, and an account identifier. We process it to
      perform the login you requested under Article 6(1)(b) GDPR. The
      <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer"> Google Privacy Policy</a> also applies.
    </p>

    <h3>ID Austria sign-in</h3>
    <h4>Data processed</h4>
    <p>
      When you use ID Austria, Docelix processes the following information where provided during authentication:
    </p>
    <ul>
      <li>your sector-specific personal identifier (<em>bereichsspezifisches Personenkennzeichen</em>, or <strong>bPK</strong>);</li>
      <li>your given name and family name;</li>
      <li>technical information about the identity provider, assurance level, and identity status, particularly to distinguish test identities from production identities; and</li>
      <li>technical transaction, session, and security information necessary to complete the authentication process securely.</li>
    </ul>
    <p>
      Your given name and family name are used particularly to prefill your user profile. We collect your business email
      address separately and verify it through a confirmation link. Docelix does not request an email address, date of
      birth, address, or additional register information through ID Austria.
    </p>
    <p>Your ID Austria login credentials are not transmitted to Docelix during authentication.</p>

    <h4>Protection of your personal identifier</h4>
    <p>
      The bPK is processed during authentication but is not permanently stored in plain text or displayed in the user
      interface. To recognise returning users, Docelix combines it with the identity-provider identifier and generates a
      cryptographically protected matching value using a secret key.
    </p>
    <p>This matching value is linked to your Docelix account. It is pseudonymised personal data, not anonymous data.</p>
    <p>
      ID Austria identity tokens are verified on the Docelix backend and are not passed to the user interface. Following
      successful verification, a standard Docelix session is created.
    </p>

    <h4>Registration and account linking</h4>
    <p>
      When registering for the first time, you will be asked to provide and verify a business email address. Before
      completing registration, you will receive the necessary information about the Terms of Use and the processing of
      your personal data.
    </p>
    <p>
      An existing Docelix account is not automatically linked to an ID Austria identity solely because names or email
      addresses match. Linking takes place through a separate process initiated from an account to which you are already
      signed in.
    </p>

    <h4>Legal bases</h4>
    <p>
      Processing necessary to carry out your requested registration, sign-in, and account linking is based on
      Article 6(1)(b) GDPR, insofar as it is necessary to provide the requested account access or take steps before
      entering into a contract.
    </p>
    <p>
      Processing to secure authentication, prevent misuse, and investigate security-related events is based on
      Article 6(1)(f) GDPR. Our legitimate interest is to protect user accounts, company data, and our technical
      infrastructure.
    </p>
    <p>
      Your voluntary choice to use ID Austria does not mean that all associated processing is based on consent under
      data protection law.
    </p>

    <h4>Recipients and services involved</h4>
    <p>
      Authentication involves the necessary communication between your device, the ID Austria system, and the Docelix
      backend. Processing by the organisations involved in providing ID Austria is also subject to their respective
      privacy information.
    </p>
    <p>
      On the Docelix side, the hosting, database, authentication, and security providers described in this Privacy Policy
      may be involved where necessary to provide the feature. This includes Supabase for managing your Docelix account
      and standard application session.
    </p>
    <p>
      Information about possible transfers outside the European Economic Area and the safeguards applied is available
      in Section 13 of this Privacy Policy.
    </p>

    <h4>Retention and security logs</h4>
    <p>
      The account link and pseudonymised matching value are generally retained for as long as the connection remains
      active for your account. When you disconnect ID Austria or delete your account, these records are deleted unless
      a specifically applicable legal obligation or another legally justified retention requirement applies.
    </p>
    <p>
      Incomplete authentication and registration records are deleted through regular cleanup processes after their
      technical validity expires. Cleanup takes place no later than
      <strong>[insert the actual cleanup period]</strong>.
    </p>
    <p>
      Security logs may include the time and outcome of an action, user or transaction references, and necessary
      technical information. Registration and confirmation records may also include the IP address, browser information,
      and versions of the legal notices acknowledged.
    </p>
    <p>
      Security logs are generally retained for <strong>[insert the actual retention period]</strong>. Evidence of
      legally relevant declarations is retained for <strong>[insert the retention period or clear retention
      criteria]</strong>. Longer retention occurs only where necessary and legally permitted, for example to investigate
      a specific security incident or establish, exercise, or defend legal claims.
    </p>

    <h4>Disconnecting ID Austria and your rights</h4>
    <p>
      You may disconnect ID Austria through your profile settings once an alternative sign-in method has been
      configured. This requirement helps prevent you from losing access to your account. Disconnecting ID Austria from
      Docelix does not deactivate your ID Austria identity.
    </p>
    <p>
      Your data protection rights, including access, rectification, erasure, restriction of processing, and objection
      where applicable, remain unaffected. Further information and our contact details are available in Section 16 of
      this Privacy Policy.
    </p>

    <h2>6. Use of Docelix and business documents</h2>
    <p>
      Depending on the features used, we process company and contact master data, customer and supplier information,
      quotes, orders, invoices, receipts, ledger and account data, payment information, tax attributes, files, emails,
      notes, usage and activity logs, and support content. We process this information to provide the agreed software
      functions, secure and troubleshoot the service, and meet legal obligations under Article 6(1)(b), (c), and (f) GDPR.
    </p>
    <p>
      Please upload only data necessary for the relevant business purpose. Docelix is not intended for processing special
      categories of personal data under Article 9 GDPR without a suitable legal basis and additional safeguards.
    </p>

    <h2>7. Document recognition and AI-assisted features</h2>
    <p>
      When you use document recognition, extraction, classification, or AI-assisted features, uploaded documents, images,
      extracted text, and your prompts may be processed to provide the requested function. Depending on the feature, we
      may use contractually bound OCR, cloud, or AI service providers. The legal basis is Article 6(1)(b) GDPR; security
      and quality controls additionally rely on Article 6(1)(f) GDPR. Results may contain errors and should be reviewed
      before business, tax, or legal use.
    </p>
    <p>
      Docelix does not use these functions to make decisions based solely on automated processing that produce legal or
      similarly significant effects for you, unless we separately inform you in advance.
    </p>

    <h2>8. Optional email and third-party integrations</h2>
    <p>
      You may voluntarily connect Docelix to Google Gmail or Microsoft Outlook/Microsoft 365. After you authorise the
      connection, Docelix processes the necessary account information, OAuth permissions and tokens and, depending on the
      selected feature, messages, senders, recipients, subject lines, metadata, and attachments. This supports the import
      of business documents and the sending and replying to emails. The legal basis is Article 6(1)(b) GDPR. You can
      disconnect the integration in Docelix and in your provider account’s security settings.
    </p>
    <p>
      See the privacy information provided by <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google</a> and
      <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noreferrer"> Microsoft</a>. Other
      integrations are activated only when you explicitly connect them; the requested permissions are shown before connection.
    </p>

    <h2>9. Subscriptions and payments</h2>
    <p>
      We use <a href="https://stripe.com/privacy" target="_blank" rel="noreferrer">Stripe</a> for paid subscriptions and
      payment processing. Identity and contact details, company and billing data, subscription status, payment references,
      transaction data, and fraud-prevention signals may be processed. Full card or bank details are generally collected
      directly by Stripe. The legal bases are Article 6(1)(b) GDPR for contract performance, Article 6(1)(c) GDPR for
      statutory billing and retention duties, and Article 6(1)(f) GDPR for fraud prevention and secure payment processing.
    </p>

    <h2>10. Cash register, RKSV, and FinanzOnline</h2>
    <p>
      Where the Austrian cash-register features are activated, Docelix processes company and tax identifiers, register and
      signature data, receipt and transaction data, status and audit logs, and the information required for setup. We use
      <a href="https://www.fiskaly.com/privacy-policy" target="_blank" rel="noreferrer"> fiskaly</a> for legally compliant
      signing and technical communication with FinanzOnline. Processing is necessary to perform the contract and meet tax
      and cash-register obligations under Article 6(1)(b) and (c) GDPR and to operate the service securely under Article
      6(1)(f) GDPR. Statutory rules may require long-term retention of this data.
    </p>

    <h2>11. Local storage, cookies, and similar technologies</h2>
    {analyticsProvider && <p>{analyticsNotice.en}</p>}
    {gtmId && <p>{gtmNotice.en}</p>}
    <p>
      {gtmId ? "" : analyticsProvider ? "The marketing website does not use advertising trackers. " : "The marketing website currently does not use optional analytics or advertising trackers. "}Technically necessary
      cookies, local storage, or session storage may be used on the website and especially in the application to maintain
      sessions and logins, complete security flows, remember language and settings, and provide requested functions. The
      legal bases are section 165(3) of the Austrian Telecommunications Act 2021 and Article 6(1)(b) or (f) GDPR. Analytics
      or marketing technologies that set cookies or access your device will be used only with consent. See our <Link href="/en/legal/cookies">cookie policy</Link> for more information.
    </p>

    <h2>12. Recipients and processors</h2>
    <p>Personal data is available only to recipients who need it for the stated purposes. These may include:</p>
    <ul>
      <li>hosting, database, storage, authentication, security, and support providers;</li>
      <li>payment and billing providers;</li>
      <li>email, cloud, OCR, AI, accounting, and other integration providers you activate;</li>
      <li>fiskaly and competent authorities when statutory cash-register functions are used;</li>
      {gtmId && <li>Google (Google Tag Manager and the services it loads) on the website, only with your consent;</li>}
      <li>tax, legal, and other professional advisers; and</li>
      <li>courts, authorities, and other bodies where disclosure is legally required.</li>
    </ul>
    <p>
      We carefully select providers and, where required, bind them by agreements under Article 28 GDPR. You may request a
      current list of material processors at <a href="mailto:office@berrinex.com">office@berrinex.com</a>.
    </p>

    <h2>13. International transfers</h2>
    <p>
      Some providers or their subprocessors may process data outside the European Economic Area. Where required, we rely
      on an adequacy decision by the European Commission, Standard Contractual Clauses under Article 46 GDPR, or another
      valid safeguard and assess supplementary measures. You may contact us for information about the safeguards that
      apply to a particular transfer.
    </p>

    <h2>14. Retention</h2>
    <p>
      We retain personal data only for as long as required for the relevant purpose, contract performance, security
      interests, or statutory duties. Account and content data is generally retained for the contract term and a reasonable
      wind-down and backup period. Under <a href="https://ris.bka.gv.at/eli/drgbl/1897/219/P212/" target="_blank" rel="noreferrer">section 212 of the Austrian Commercial Code (UGB)</a>,
      books, inventories, opening balance sheets, annual financial statements and management reports, consolidated
      financial statements and group management reports, received business correspondence, copies of sent business
      correspondence, and accounting vouchers generally must be retained in an orderly manner for seven years. They must
      be retained longer where relevant to pending judicial or administrative proceedings in which the business is a
      party. Other tax, cash-register, limitation, or special statutory retention periods may also apply. The data is then
      deleted or anonymised unless another legal basis applies. Backups are overwritten through controlled deletion cycles.
    </p>

    <h2>15. Data security</h2>
    <p>
      We use appropriate technical and organisational measures to protect personal data against loss, unauthorised access,
      alteration, and disclosure. These include encrypted transmission, role-based access, authentication, logging,
      backups, and regular review of security measures. Absolute security cannot be guaranteed for electronic transmission.
    </p>

    <h2>16. Your rights</h2>
    <p>Subject to the statutory conditions, you have the right to:</p>
    <ul>
      <li>access your personal data (Article 15 GDPR);</li>
      <li>correct inaccurate or complete incomplete data (Article 16 GDPR);</li>
      <li>erasure (Article 17 GDPR);</li>
      <li>restriction of processing (Article 18 GDPR);</li>
      <li>data portability (Article 20 GDPR);</li>
      <li>object to processing based on legitimate interests (Article 21 GDPR); and</li>
      <li>withdraw consent with future effect (Article 7(3) GDPR).</li>
    </ul>
    <p>
      To exercise your rights, contact <a href="mailto:office@berrinex.com">office@berrinex.com</a>. To prevent
      unauthorised disclosure, we may request suitable proof of identity. You also have the right to complain to a data
      protection supervisory authority, in particular the
      <a href="https://www.dsb.gv.at/" target="_blank" rel="noreferrer"> Austrian Data Protection Authority</a>,
      Barichgasse 40-42, 1030 Vienna, email: <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a>.
    </p>

    <h2>17. Changes to this privacy policy</h2>
    <p>
      We update this policy when features, providers, or legal requirements change. The current version is available on
      this page. We will provide appropriate notice of material changes affecting existing accounts.
    </p>
  </>;
}

function CookiePolicy({ de }: { de: boolean }) {
  return <>
    <p className={twLegalUpdated}>{de ? "Zuletzt aktualisiert" : "Last updated"}: {formatDate("2026-12-21", de ? "de" : "en")}</p>
    <h2>{de ? "Technisch notwendige Speicherung" : "Technically necessary storage"}</h2>
    <p>{de
      ? "Docelix verwendet Cookies sowie Local Storage und Session Storage nur, soweit dies für Anmeldung, Sicherheit, Spracheinstellungen, Benutzereinstellungen und die von Ihnen angeforderten Anwendungsfunktionen erforderlich ist. Session-Daten werden beim Ende der Sitzung entfernt; dauerhaft gespeicherte Einstellungen bleiben bis zur Löschung im Browser oder bis zur Abmeldung beziehungsweise Kontolöschung erhalten."
      : "Docelix uses cookies, local storage, and session storage only where needed for sign-in, security, language preferences, user settings, and application features you request. Session data is removed when the session ends; persistent preferences remain until removed in the browser or until sign-out or account deletion, as applicable."
    }</p>
    <h2>{de ? "Cookie-Einwilligung" : "Cookie consent"}</h2>
    <p>{de
      ? <>Wir speichern Ihre Auswahl im technisch notwendigen First-Party-Cookie <strong>docelix_cookie_consent</strong>. Es enthält die Einwilligungsversion, Ihre Auswahl für notwendige, Analyse- und Marketingkategorien sowie den Zeitpunkt der Speicherung. Das Cookie wird nach 180 Tagen gelöscht, sofern Sie es nicht vorher über den Browser entfernen oder Ihre Auswahl ändern. Ihre Einstellungen können Sie jederzeit über „Cookie-Einstellungen“ im Footer erneut öffnen und mit Wirkung für die Zukunft ändern.</>
      : <>We store your selection in the technically necessary first-party cookie <strong>docelix_cookie_consent</strong>. It contains the consent version, your choices for necessary, analytics, and marketing categories, and the time the choice was saved. The cookie expires after 180 days unless you remove it through your browser or change your selection earlier. You can reopen “Cookie settings” in the footer at any time and change your preferences with future effect.</>
    }</p>
    {analyticsProvider && <>
      <h2>{de ? "Cookielose Reichweitenmessung" : "Cookieless reach measurement"}</h2>
      <p>{de ? analyticsNotice.de : analyticsNotice.en}</p>
    </>}
    {gtmId ? <>
      <h2>{de ? "Google Tag Manager (nur mit Einwilligung)" : "Google Tag Manager (consent only)"}</h2>
      <p>{de ? gtmNotice.de : gtmNotice.en}</p>
    </> : <>
      <h2>{de ? "Keine optionalen Cookies auf der Marketing-Website" : "No optional cookies on the marketing website"}</h2>
      <p>{de
        ? "Die Docelix-Marketing-Website setzt derzeit keine optionalen Analyse-, Marketing- oder Werbecookies ein. Sollten wir künftig solche Technologien einführen, werden sie erst nach Ihrer Einwilligung geladen und hier mit Anbieter, Zweck und Speicherdauer beschrieben."
        : "The Docelix marketing website currently does not use optional analytics, marketing, or advertising cookies. If we introduce such technologies in the future, they will load only after your consent and will be described here with their provider, purpose, and duration."
      }</p>
    </>}
    <h2>{de ? "Browser-Einstellungen und weitere Informationen" : "Browser controls and further information"}</h2>
    <p>{de
      ? <>Sie können gespeicherte Daten in Ihren Browser-Einstellungen anzeigen und löschen. Das Blockieren technisch notwendiger Speicherung kann dazu führen, dass Anmeldung und Anwendungsfunktionen nicht funktionieren. Weitere Angaben zur Datenverarbeitung und zu Ihren Rechten finden Sie in der <Link href="/de/legal/privacy">Datenschutzerklärung</Link>.</>
      : <>You can view and delete stored data in your browser settings. Blocking technically necessary storage may prevent sign-in and application features from working. For more information about processing and your rights, see the <Link href="/en/legal/privacy">privacy policy</Link>.</>
    }</p>
  </>;
}

export default async function Page(props: { params: Promise<{ lang: string; slug: string }> }) { const params = await props.params;
  if (!isLocale(params.lang) || !allowed.includes(params.slug)) notFound();

  const de = params.lang === "de";
  const titles: Record<string, string> = {
    imprint: de ? "Impressum" : "Imprint",
    privacy: de ? "Datenschutzerklärung" : "Privacy policy",
    cookies: de ? "Cookie-Einstellungen" : "Cookie policy",
  };

  return <main>
    <article className={`${twLegalPage} ${twSectionShell}`}>
      <span className={twEyebrow}>{de ? "Rechtliches" : "Legal"}</span>
      <h1>{titles[params.slug]}</h1>
      {params.slug === "imprint" ? <Imprint de={de}/> : params.slug === "privacy" ? <PrivacyPolicy de={de}/> : <CookiePolicy de={de}/>}
    </article>
  </main>;
}
