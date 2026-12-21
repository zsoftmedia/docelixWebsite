/**
 * Plausible web analytics: EU-hosted and cookieless, so it needs no consent and sets nothing in the cookie banner.
 * Visits are counted here; the web app (main.docelix.at) reports finished sign-ups to the same Plausible site, so a
 * sign-up counts toward the source that brought the visitor. Without NEXT_PUBLIC_PLAUSIBLE_DOMAIN nothing loads.
 */
export const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim() || null;
export const plausibleHost = (process.env.NEXT_PUBLIC_PLAUSIBLE_HOST?.trim() || "https://plausible.io").replace(/\/+$/, "");
export const plausibleScriptSrc = `${plausibleHost}/js/script.js`;

/**
 * Google Tag Manager container. Unlike Plausible, the tags it loads (Google Analytics, Google Ads, …) set cookies, so
 * src/components/GoogleTagManager.tsx loads the container only after the visitor consents to analytics or marketing in
 * the cookie banner, and passes the choice on as Google Consent Mode. Set NEXT_PUBLIC_GTM_ID to "off" to disable it.
 */
const gtmSetting = process.env.NEXT_PUBLIC_GTM_ID?.trim();
export const gtmId = gtmSetting === "off" ? null : gtmSetting || "GTM-WZ46RRQK";

/** The disclosure the privacy policy and the cookie policy show while Google Tag Manager is configured. */
export const gtmNotice = {
  de: "Mit Ihrer Einwilligung setzen wir den Google Tag Manager der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland) ein. Er lädt weitere Google-Dienste, je nach Ihrer Auswahl: mit Einwilligung in „Analyse“ etwa Google Analytics zur Auswertung der Website-Nutzung, mit Einwilligung in „Marketing“ etwa Google Ads zur Messung und Personalisierung von Werbung. Diese Dienste setzen Cookies (zum Beispiel _ga, Speicherdauer bis zu 2 Jahre) und verarbeiten Gerätedaten, gekürzte IP-Adressen und Nutzungsdaten. Dabei können Daten an Google LLC in den USA übermittelt werden; Google ist nach dem EU-US Data Privacy Framework zertifiziert. Ohne Ihre Einwilligung wird der Google Tag Manager nicht geladen. Rechtsgrundlage ist Ihre Einwilligung (§ 165 Abs. 3 TKG 2021, Art. 6 Abs. 1 lit. a DSGVO), die Sie jederzeit über „Cookie-Einstellungen“ im Footer mit Wirkung für die Zukunft widerrufen können.",
  en: "With your consent we use Google Tag Manager by Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland). It loads further Google services depending on your choice: with consent to \"Analytics\", for example Google Analytics to evaluate how the website is used; with consent to \"Marketing\", for example Google Ads to measure and personalise advertising. These services set cookies (for example _ga, stored for up to 2 years) and process device data, shortened IP addresses and usage data. Data may be transferred to Google LLC in the USA; Google is certified under the EU-US Data Privacy Framework. Google Tag Manager does not load without your consent. The legal basis is your consent (section 165(3) of the Austrian Telecommunications Act 2021, Article 6(1)(a) GDPR), which you can withdraw at any time with future effect through \"Cookie settings\" in the footer.",
} as const;

/** The analytics provider, for the cookie banner and the privacy texts; null while none is configured. */
export const analyticsProvider = plausibleDomain ? "Plausible Analytics" : null;

/**
 * The disclosure the privacy policy, the cookie policy and the cookie banner show while Plausible is active.
 * Legal text: review it with your data-protection adviser before setting NEXT_PUBLIC_PLAUSIBLE_DOMAIN in production.
 */
export const analyticsNotice = {
  de: "Für die Reichweitenmessung nutzen wir Plausible Analytics (Plausible Insights OÜ, Estland; Server in der EU). Plausible setzt keine Cookies, greift nicht auf Ihr Endgerät zu und erstellt keine Nutzerprofile. Aus IP-Adresse und Browserkennung wird ein täglich wechselnder, anonymer Wert gebildet; die IP-Adresse selbst wird nicht gespeichert. Wir sehen nur zusammengefasste Zahlen, etwa Seitenaufrufe, die Herkunft von Besuchen und wie viele Besuche zu einer Registrierung führen. Rechtsgrundlage ist unser berechtigtes Interesse an einer datensparsamen Reichweitenmessung (Art. 6 Abs. 1 lit. f DSGVO).",
  en: "We use Plausible Analytics (Plausible Insights OÜ, Estonia; servers in the EU) to measure reach. Plausible sets no cookies, does not access your device and builds no user profiles. A daily-changing anonymous value is derived from the IP address and browser identifier; the IP address itself is not stored. We only see aggregated figures, such as page views, where visits come from and how many visits lead to a registration. The legal basis is our legitimate interest in privacy-friendly reach measurement (Article 6(1)(f) GDPR).",
} as const;
