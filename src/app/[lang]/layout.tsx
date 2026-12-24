import { documentClasses } from "@/styles/document";
import { twSkipLink } from "@/styles/shared";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { CookieConsent } from "@/components/CookieConsent";
import { SiteFooter } from "@/components/SiteFooter";
import { SignupTracking } from "@/components/SignupTracking";
import { SiteHeader } from "@/components/SiteHeader";
import { GoogleTagManager } from "@/components/GoogleTagManager";
import { gtmId, plausibleDomain, plausibleScriptSrc } from "@/lib/analytics";
import { isLocale, locales } from "@/lib/site";
import { getNonce } from "@/lib/nonce";
import { CONSENT_COOKIE } from "@/lib/cookieConsent";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://docelix.at",
  ),
  title: {
    default: "Docelix | Business documents and finance workflows",
    template: "%s · Docelix",
  },
  description:
    "Business documents and financial workflows in one structured workspace.",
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
  // Bing Webmaster Tools ownership (msvalidate.01). Keep it: removing it ends the verification.
  // The same code is in public/BingSiteAuth.xml (Bing's file method).
  verification: {
    other: { "msvalidate.01": "0003B8DE950608BE45431F1DFD0E038D" },
  },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout(props: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { children } = props;
  const params = await props.params;
  if (!isLocale(params.lang)) notFound();
  // Every page renders per request so it can carry the CSP nonce (src/proxy.ts); Next adds it to its scripts.
  const nonce = await getNonce();
  // The banner renders on the server from the request cookie (re-encoded the way the banner writes it), so it is in
  // the first HTML and does not wait for JavaScript to appear.
  const consentCookie = (await cookies()).get(CONSENT_COOKIE)?.value;
  const initialConsent = consentCookie ? encodeURIComponent(consentCookie) : "";
  // suppressHydrationWarning on <html> and <body> only ignores their own attributes, never their content: browser
  // translation (Chrome sets lang and a translated-ltr class) and extensions such as Grammarly (data-gr-*) change them
  // before React hydrates.
  return (
    <html
      className={documentClasses}
      lang={params.lang}
      suppressHydrationWarning
    >
      <head>{gtmId && <GoogleTagManager id={gtmId} nonce={nonce} />}</head>
      <body
        className="m-0 bg-white text-brand-ink antialiased"
        suppressHydrationWarning
      >
        <a className={twSkipLink} href="#main">
          {params.lang === "de" ? "Zum Inhalt springen" : "Skip to content"}
        </a>
        {/* Early in the HTML so the fixed banner paints with the first bytes, not after the whole page has arrived. */}
        <CookieConsent locale={params.lang} initialConsent={initialConsent} />
        <SiteHeader locale={params.lang} />
        <div id="main">{children}</div>
        <SiteFooter locale={params.lang} />
        {plausibleDomain && (
          <>
            <script
              async
              data-domain={plausibleDomain}
              src={plausibleScriptSrc}
              nonce={nonce}
            />
            <SignupTracking />
          </>
        )}
      </body>
    </html>
  );
}
