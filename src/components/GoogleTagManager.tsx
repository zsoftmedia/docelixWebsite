"use client";

import { useEffect } from "react";
import { readCookiePreferences, type Preferences } from "./CookieConsent";

declare global {
  interface Window { dataLayer?: unknown[] }
}

/** Module state lives as long as the page: client-side navigation keeps it, a full reload starts over. */
let consentDefaultSent = false;

/**
 * Google Tag Manager, gated by the cookie banner. Nothing loads, and no request reaches Google, until the visitor
 * consents to analytics or marketing. Their choice is passed on as Google Consent Mode v2, so tags in the container
 * only run for the categories the visitor allowed; withdrawing consent later switches the categories back to denied.
 *
 * The CSP only runs scripts with the request's nonce: the container script gets it, and 'strict-dynamic' then lets
 * Tag Manager load its own tags. Custom HTML tags in the container read the nonce from this script.
 */
export function GoogleTagManager({ id, nonce }: { id: string; nonce?: string }) {
  useEffect(() => {
    const dataLayer = (window.dataLayer ??= []);
    // Consent Mode needs gtag's own "arguments" object, not an array.
    // eslint-disable-next-line prefer-rest-params
    function gtag(..._args: unknown[]) { dataLayer.push(arguments); }

    // The default must come first and only once per page: switching language remounts the layout, and a second
    // default after the container has loaded would be ignored by Google (and flagged in Tag Assistant).
    if (!consentDefaultSent) {
      consentDefaultSent = true;
      gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }

    const SCRIPT_ID = "gtm-container";
    const apply = (preferences: Pick<Preferences, "analytics" | "marketing">) => {
      const ads = preferences.marketing ? "granted" : "denied";
      gtag("consent", "update", {
        analytics_storage: preferences.analytics ? "granted" : "denied",
        ad_storage: ads,
        ad_user_data: ads,
        ad_personalization: ads,
      });
      // Load once per page, however often the choice is reported (saved choice, banner, settings dialog).
      if (document.getElementById(SCRIPT_ID) || !(preferences.analytics || preferences.marketing)) return;
      dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
      if (nonce) script.nonce = nonce;
      document.head.appendChild(script);
    };

    const saved = readCookiePreferences();
    if (saved) apply(saved);
    const onChange = (event: Event) => apply((event as CustomEvent<Preferences>).detail);
    window.addEventListener("docelix:cookie-consent", onChange);
    return () => window.removeEventListener("docelix:cookie-consent", onChange);
  }, [id, nonce]);

  return null;
}
