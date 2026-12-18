import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isLocale, locales } from "@/lib/site";
import { getNonce } from "@/lib/nonce";
import "../globals.css";
import "@/components/subscriptionPlans/billingExtras.css";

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

export default function LocaleLayout({ children, params }: { children: React.ReactNode; params: { lang: string } }) {
  if (!isLocale(params.lang)) notFound();
  // Every page renders per request so it can carry the CSP nonce (src/middleware.ts); Next adds it to its scripts.
  getNonce();
  // The only web font; preloading it lets text render in Figtree without waiting for the stylesheet to request it.
  preload("/fonts/figtree/Figtree-Variable.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <html lang={params.lang}><body><a className="skip-link" href="#main">{params.lang === "de" ? "Zum Inhalt springen" : "Skip to content"}</a><SiteHeader locale={params.lang}/><div id="main">{children}</div><SiteFooter locale={params.lang}/><CookieConsent locale={params.lang}/></body></html>;
}
