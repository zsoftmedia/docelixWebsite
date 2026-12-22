import { documentClasses } from "@/styles/document";
import { twSkipLink } from "@/styles/shared";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteFooter } from "@/components/SiteFooter";
import { SignupTracking } from "@/components/SignupTracking";
import { SiteHeader } from "@/components/SiteHeader";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { gtmId, plausibleDomain, plausibleScriptSrc } from "@/lib/analytics";
import { isLocale, locales } from "@/lib/site";
import { getNonce } from "@/lib/nonce";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://docelix.at"),
  title: { default: "Docelix | Business documents and finance workflows", template: "%s · Docelix" },
  description: "Business documents and financial workflows in one structured workspace.",
  applicationName: "Docelix",
  category: "Business software",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export function generateStaticParams() { return locales.map((lang) => ({ lang })); }

export default async function LocaleLayout(props: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { children } = props;
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  // Every page renders per request so it can carry the CSP nonce (src/proxy.ts); Next adds it to its scripts.
  const nonce = await getNonce();
  return <html className={documentClasses} lang={params.lang}>
    <head>{gtmId && <GoogleTagManager id={gtmId} nonce={nonce}/>}</head>
    <body className="m-0 bg-white text-brand-ink antialiased"><a className={twSkipLink} href="#main">{params.lang === "de" ? "Zum Inhalt springen" : "Skip to content"}</a><SiteHeader locale={params.lang}/><div id="main">{children}</div><SiteFooter locale={params.lang}/><CookieConsent locale={params.lang}/>{plausibleDomain && <><script defer data-domain={plausibleDomain} src={plausibleScriptSrc} nonce={nonce} suppressHydrationWarning/><SignupTracking/></>}</body></html>;
}
