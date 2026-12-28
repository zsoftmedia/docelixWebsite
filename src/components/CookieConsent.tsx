"use client";

import { twEyebrow } from "@/styles/shared";
import {
  twBannerAccept,
  twBannerNecessary,
  twCookieAction,
  twCookieActionVariantPrimary,
  twCookieActionVariantSecondary,
  twCookieBanner,
  twCookieBannerPartActions,
  twCookieBannerPartCopy,
  twCookieBannerPartIcon,
  twCookieCurrentStatus,
  twCookieModal,
  twCookieModalBackdrop,
  twCookieModalPartActions,
  twCookieModalPartClose,
  twCookieModalPartLinks,
  twCookiePreference,
  twCookiePreferenceVariantLocked,
  twCookiePreferences,
  twCookieSettingsLink,
  twCookieSwitch,
  twFooterCookieSettings,
} from "@/styles/CookieConsent";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import { analyticsProvider, gtmId } from "@/lib/analytics";
import { CONSENT_COOKIE } from "@/lib/cookieConsent";
import type { Locale } from "@/lib/site";
import { Icon } from "./Icon";

// Increase this whenever an optional provider or processing purpose changes so visitors are asked again.
// 2: Google Tag Manager (analytics and marketing) added.
const CONSENT_VERSION = 2;
const CONSENT_MAX_AGE = 60 * 60 * 24 * 180;
const OPEN_SETTINGS_EVENT = "docelix:open-cookie-settings";

type Preferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

type StoredConsent = Preferences & {
  version: number;
  savedAt: string;
};

const necessaryOnly: Preferences = { necessary: true, analytics: false, marketing: false };

function readRawConsent(): string {
  return document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1) ?? "";
}

function parseConsent(raw: string): StoredConsent | null {
  if (!raw) return null;

  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as StoredConsent;
    if (parsed.version !== CONSENT_VERSION || parsed.necessary !== true) return null;
    return parsed;
  } catch {
    return null;
  }
}

const CONSENT_CHANGE_EVENT = "docelix:cookie-consent";

// The consent cookie as an external store: the cookie's value, "" when there is none. On the server and during
// hydration the layout's copy of the request cookie is used, so the banner is part of the first HTML instead of
// waiting for JavaScript. publishPreferences fires the change event after every save.
function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
}

function publishPreferences(preferences: Preferences) {
  document.documentElement.dataset.cookieAnalytics = String(preferences.analytics);
  document.documentElement.dataset.cookieMarketing = String(preferences.marketing);
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: preferences }));
}

function writeConsent(preferences: Preferences) {
  const stored: StoredConsent = {
    ...preferences,
    version: CONSENT_VERSION,
    savedAt: new Date().toISOString(),
  };
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(stored))}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  publishPreferences(preferences);
}

export function CookieSettingsButton({ locale }: { locale: Locale }) {
  return <button
    className={twFooterCookieSettings}
    type="button"
    onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
  >
    {locale === "de" ? "Cookie-Einstellungen" : "Cookie settings"}
  </button>;
}

export function CookieConsent({ locale, initialConsent }: { locale: Locale; initialConsent: string }) {
  const de = locale === "de";
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const bannerSettingsRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const raw = useSyncExternalStore(subscribeConsent, readRawConsent, () => initialConsent);
  const stored = useMemo<Preferences | null>(() => {
    const saved = parseConsent(raw);
    return saved ? { necessary: true, analytics: saved.analytics, marketing: saved.marketing } : null;
  }, [raw]);
  // The choice made on this page, in case the browser refuses to store the cookie.
  const [savedNow, setSavedNow] = useState<Preferences | null>(null);
  // Unsaved toggles in the settings dialog; null shows the current choice.
  const [draft, setDraft] = useState<Preferences | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const current = savedNow ?? stored;
  const hasChoice = current !== null;
  const preferences = draft ?? current ?? necessaryOnly;
  const setPreferences = setDraft;

  useEffect(() => {
    const saved = parseConsent(readRawConsent());
    if (saved) publishPreferences({ necessary: true, analytics: saved.analytics, marketing: saved.marketing });

    const openSettings = () => { setDraft(null); setSettingsOpen(true); };
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, []);

  // Modal dialog: focus starts on the heading, Tab stays inside, Escape closes, and focus returns to whatever opened it.
  useEffect(() => {
    if (!settingsOpen) {
      // Runs after the closed state is committed, so the re-mounted banner button exists (the banner is
      // unmounted while the dialog is open). After saving there is no banner; focus then returns to the
      // opener only if it is still on the page, such as the footer's cookie settings link.
      if (!wasOpenRef.current) return;
      wasOpenRef.current = false;
      const opener = openerRef.current;
      openerRef.current = null;
      (opener?.isConnected ? opener : bannerSettingsRef.current)?.focus();
      return;
    }
    wasOpenRef.current = true;
    // Opened from the banner, the button is already unmounted here and focus sits on <body>.
    const active = document.activeElement;
    openerRef.current = active instanceof HTMLElement && active !== document.body ? active : null;
    headingRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSettingsOpen(false);
        return;
      }
      const dialog = dialogRef.current;
      if (event.key !== "Tab" || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [settingsOpen]);

  function save(next: Preferences) {
    writeConsent(next);
    setSavedNow(next);
    setDraft(null);
    setSettingsOpen(false);
  }


  return <>
    {!hasChoice && !settingsOpen && <section className={twCookieBanner} role="dialog" aria-labelledby="cookie-banner-title" aria-describedby="cookie-banner-description">
      <div className={twCookieBannerPartIcon}><Icon name="shield" size={24}/></div>
      <div className={twCookieBannerPartCopy}>
        <h2 id="cookie-banner-title">{de ? "Ihre Privatsphäre, Ihre Entscheidung" : "Your privacy, your choice"}</h2>
        <p id="cookie-banner-description">{de
          ? `Docelix verwendet notwendige Speicherung für Sicherheit und Einstellungen. Optionale Analyse- oder Marketingtechnologien werden nur mit Ihrer Einwilligung aktiviert; ${gtmId ? "dazu zählt der Google Tag Manager mit Diensten von Google." : "derzeit sind keine solchen Tracker eingebunden."}${analyticsProvider ? ` Reichweiten misst ${analyticsProvider} ohne Cookies und ohne Profile.` : ""}`
          : `Docelix uses necessary storage for security and preferences. Optional analytics or marketing technologies activate only with your consent; ${gtmId ? "these include Google Tag Manager with Google services." : "no such trackers are currently integrated."}${analyticsProvider ? ` ${analyticsProvider} measures reach without cookies or profiles.` : ""}`
        } <Link href={`/${locale}/legal/cookies`}>{de ? "Cookie-Richtlinie" : "Cookie policy"}</Link></p>
      </div>
      <div className={twCookieBannerPartActions}>
        <button className={`${twCookieAction} ${twBannerNecessary}`} type="button" onClick={() => save(necessaryOnly)}>{de ? "Nur notwendige" : "Necessary only"}</button>
        <button className={`${twCookieAction} ${twBannerAccept}`} type="button" onClick={() => save({ necessary: true, analytics: true, marketing: true })}>{de ? "Alle akzeptieren" : "Accept all"}</button>
        <button ref={bannerSettingsRef} className={twCookieSettingsLink} type="button" onClick={() => setSettingsOpen(true)}>{de ? "Einstellungen" : "Settings"}</button>
      </div>
    </section>}

    {settingsOpen && <div className={twCookieModalBackdrop} role="presentation">
      <section ref={dialogRef} className={twCookieModal} role="dialog" aria-modal="true" aria-labelledby="cookie-settings-title">
        <button className={twCookieModalPartClose} type="button" onClick={() => setSettingsOpen(false)} aria-label={de ? "Cookie-Einstellungen schließen" : "Close cookie settings"}><Icon name="close" size={20}/></button>
        <span className={twEyebrow}>{de ? "Datenschutz" : "Privacy"}</span>
        <h2 id="cookie-settings-title" ref={headingRef} tabIndex={-1}>{de ? "Cookie-Einstellungen" : "Cookie settings"}</h2>
        <p>{de
          ? "Wählen Sie, welche optionalen Kategorien Docelix verwenden darf. Sie können diese Entscheidung jederzeit über den Link im Footer ändern."
          : "Choose which optional categories Docelix may use. You can change this decision at any time through the footer link."
        }</p>

        <div className={twCookieCurrentStatus}><Icon name="check" size={18}/><span>{[
          analyticsProvider && (de ? `Aktiv ohne Einwilligung: ${analyticsProvider}, cookielos und ohne Profile.` : `Active without consent: ${analyticsProvider}, cookieless and without profiles.`),
          gtmId
            ? (de ? "Nur mit Einwilligung: Google Tag Manager mit Google-Diensten für Analyse und Marketing." : "Only with consent: Google Tag Manager with Google services for analytics and marketing.")
            : (de ? "Derzeit sind keine einwilligungspflichtigen Analyse- oder Marketinganbieter aktiv." : "No analytics or marketing providers requiring consent are currently active."),
        ].filter(Boolean).join(" ")}</span></div>

        <div className={twCookiePreferences}>
          <label className={`${twCookiePreference} ${twCookiePreferenceVariantLocked}`}>
            <span><strong>{de ? "Notwendig" : "Necessary"}</strong><small>{de ? "Sicherheit, Einwilligungsstatus und angeforderte Grundfunktionen." : "Security, consent status, and requested core functions."}</small></span>
            <span className={twCookieSwitch}><input type="checkbox" checked disabled/><i/></span>
          </label>
          <label className={twCookiePreference}>
            <span><strong>{de ? "Analyse" : "Analytics"}</strong><small>{gtmId
              ? (de ? "Hilft zu verstehen, wie die Website genutzt wird, etwa mit Google Analytics über den Google Tag Manager. Setzt Cookies." : "Helps us understand how the website is used, for example with Google Analytics through Google Tag Manager. Sets cookies.")
              : (de ? "Hilft zu verstehen, wie die Website genutzt wird. Derzeit kein einwilligungspflichtiger Anbieter aktiv." : "Helps us understand how the website is used. No provider requiring consent is currently active.")}</small></span>
            <span className={twCookieSwitch}><input type="checkbox" checked={preferences.analytics} onChange={(event) => setPreferences({ ...preferences, analytics: event.target.checked })}/><i/></span>
          </label>
          <label className={twCookiePreference}>
            <span><strong>{de ? "Marketing" : "Marketing"}</strong><small>{gtmId
              ? (de ? "Ermöglicht Kampagnenmessung und personalisierte Werbung, etwa mit Google Ads über den Google Tag Manager. Setzt Cookies." : "Supports campaign measurement and personalised advertising, for example with Google Ads through Google Tag Manager. Sets cookies.")
              : (de ? "Ermöglicht Kampagnenmessung oder personalisierte Werbung. Derzeit kein Anbieter aktiv." : "Supports campaign measurement or personalised advertising. No provider is currently active.")}</small></span>
            <span className={twCookieSwitch}><input type="checkbox" checked={preferences.marketing} onChange={(event) => setPreferences({ ...preferences, marketing: event.target.checked })}/><i/></span>
          </label>
        </div>

        <div className={twCookieModalPartLinks}><Link href={`/${locale}/legal/cookies`}>{de ? "Cookie-Richtlinie" : "Cookie policy"}</Link><Link href={`/${locale}/legal/privacy`}>{de ? "Datenschutzerklärung" : "Privacy policy"}</Link></div>
        <div className={twCookieModalPartActions}>
          <button className={`${twCookieAction} ${twCookieActionVariantSecondary}`} type="button" onClick={() => save(necessaryOnly)}>{de ? "Nur notwendige" : "Necessary only"}</button>
          <button className={`${twCookieAction} ${twCookieActionVariantPrimary}`} type="button" onClick={() => save(preferences)}>{de ? "Auswahl speichern" : "Save selection"}</button>
        </div>
      </section>
    </div>}
  </>;
}
