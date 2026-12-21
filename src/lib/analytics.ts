/**
 * Plausible web analytics: EU-hosted and cookieless, so it needs no consent and sets nothing in the cookie banner.
 * Visits are counted here; the web app (main.docelix.at) reports finished sign-ups to the same Plausible site, so a
 * sign-up counts toward the source that brought the visitor. Without NEXT_PUBLIC_PLAUSIBLE_DOMAIN nothing loads.
 */
export const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim() || null;
export const plausibleHost = (process.env.NEXT_PUBLIC_PLAUSIBLE_HOST?.trim() || "https://plausible.io").replace(/\/+$/, "");
export const plausibleScriptSrc = `${plausibleHost}/js/script.js`;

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
