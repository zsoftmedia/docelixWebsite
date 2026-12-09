"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/site";
import { type GiftField, type GiftFieldErrors, type GiftPlatform, newSubmissionId, submitWinningGift, WinningGiftError } from "@/lib/winningGift";
import { GiftIllustration } from "./GiftIllustration";

type Details = { full_name: string; email: string; company_name: string; platform: GiftPlatform | "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DISCOUNT_EXAMPLES = ["20%", "30%", "50%"];
const PLATFORMS: Array<{ id: GiftPlatform; name: string }> = [
  { id: "docelix", name: "Docelix" },
  { id: "gosocio", name: "GoSocio" },
];
const FIELD_ORDER: GiftField[] = ["full_name", "email", "company_name", "platform", "winning_discount"];
const platformName = (id: GiftPlatform | "" | null) => PLATFORMS.find((p) => p.id === id)?.name ?? "";

const COPY = {
  en: {
    badge: "Exclusive BerriNex gift",
    title: "Congratulations! Your Gift Awaits! 🎁",
    subtitle: "Choose your platform and submit your winning discount to claim your exclusive BerriNex gift.",
    steps: ["Your details", "Winning discount"],
    stepOf: (n: number) => `Step ${n} of 2: `,
    progress: "Progress",
    detailsHeading: "Your details",
    fullName: "Full Name",
    email: "Email Address",
    company: "Company Name",
    platform: "Platform",
    next: "Next",
    edit: "Edit details",
    summaryEmail: "Email",
    summaryCompany: "Company",
    discountHeading: "Enter Your Winning Discount",
    discount: "Winning Discount",
    discountPlaceholder: "e.g. 30%",
    discountHint: "Enter the discount exactly as you won it, for example",
    back: "Back",
    submit: "Submit My Gift",
    submitting: "Submitting…",
    doneTitle: "Thank You! Your Gift Details Have Been Submitted! 🎉",
    doneBody: (platform: string) => `Your ${platform} winning discount information has been received successfully.`,
    doneNext: "A confirmation is on its way to your inbox. The BerriNex team will review your details and get in touch with you by email.",
    privacy: "Your details are used only to process your gift.",
    privacyLink: "Privacy policy",
    errors: {
      full_name: "Please enter your full name.",
      email: "Please enter a valid email address.",
      company_name: "Please enter your company name.",
      platform: "Please choose a platform.",
      winning_discount: "Please enter your winning discount.",
    } satisfies Record<GiftField, string>,
    network: "We could not reach our server. Please check your connection and try again.",
    rate_limited: "Too many attempts. Please wait a few minutes and try again.",
    invalid: "Please check the highlighted fields.",
    server: "Your details could not be submitted. Please try again.",
  },
  de: {
    badge: "Exklusives BerriNex-Geschenk",
    title: "Herzlichen Glückwunsch! Ihr Geschenk wartet! 🎁",
    subtitle: "Wählen Sie Ihre Plattform und senden Sie Ihren gewonnenen Rabatt, um Ihr exklusives BerriNex-Geschenk einzulösen.",
    steps: ["Ihre Angaben", "Gewonnener Rabatt"],
    stepOf: (n: number) => `Schritt ${n} von 2: `,
    progress: "Fortschritt",
    detailsHeading: "Ihre Angaben",
    fullName: "Vollständiger Name",
    email: "E-Mail-Adresse",
    company: "Unternehmen",
    platform: "Plattform",
    next: "Weiter",
    edit: "Angaben ändern",
    summaryEmail: "E-Mail",
    summaryCompany: "Unternehmen",
    discountHeading: "Gewonnenen Rabatt eingeben",
    discount: "Gewonnener Rabatt",
    discountPlaceholder: "z. B. 30 %",
    discountHint: "Geben Sie den Rabatt genau so ein, wie Sie ihn gewonnen haben, zum Beispiel",
    back: "Zurück",
    submit: "Geschenk absenden",
    submitting: "Wird gesendet …",
    doneTitle: "Vielen Dank! Ihre Angaben wurden übermittelt! 🎉",
    doneBody: (platform: string) => `Ihre Angaben zum gewonnenen ${platform}-Rabatt sind erfolgreich bei uns eingegangen.`,
    doneNext: "Eine Bestätigung ist unterwegs in Ihr Postfach. Das BerriNex-Team prüft Ihre Angaben und meldet sich per E-Mail bei Ihnen.",
    privacy: "Ihre Angaben werden ausschließlich zur Abwicklung Ihres Geschenks verwendet.",
    privacyLink: "Datenschutz",
    errors: {
      full_name: "Bitte geben Sie Ihren vollständigen Namen ein.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      company_name: "Bitte geben Sie Ihr Unternehmen ein.",
      platform: "Bitte wählen Sie eine Plattform.",
      winning_discount: "Bitte geben Sie Ihren gewonnenen Rabatt ein.",
    } satisfies Record<GiftField, string>,
    network: "Unser Server ist gerade nicht erreichbar. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    rate_limited: "Zu viele Versuche. Bitte warten Sie einige Minuten und versuchen Sie es erneut.",
    invalid: "Bitte prüfen Sie die markierten Felder.",
    server: "Ihre Angaben konnten nicht übermittelt werden. Bitte versuchen Sie es erneut.",
  },
};

export function WinningGiftForm({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [step, setStep] = useState<1 | 2 | "done">(1);
  const [details, setDetails] = useState<Details>({ full_name: "", email: "", company_name: "", platform: "" });
  const [discount, setDiscount] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<GiftFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const submissionId = useRef<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Move focus to the new step's heading so keyboard and screen-reader users follow the step change.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const setField = (key: keyof Details, value: string) => {
    setDetails((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const focusFirstError = (e: GiftFieldErrors) => {
    const first = FIELD_ORDER.find((k) => e[k]);
    if (first) requestAnimationFrame(() => document.getElementById(first === "platform" ? "platform-docelix" : `gift-${first}`)?.focus());
  };

  // Error texts always come from this page, so they match the page language.
  const localized = (fields: GiftFieldErrors) => Object.fromEntries(FIELD_ORDER.filter((k) => fields[k]).map((k) => [k, t.errors[k]])) as GiftFieldErrors;

  const next = (event: FormEvent) => {
    event.preventDefault();
    const e: GiftFieldErrors = {};
    if (!details.full_name.trim()) e.full_name = t.errors.full_name;
    if (!EMAIL_RE.test(details.email.trim())) e.email = t.errors.email;
    if (!details.company_name.trim()) e.company_name = t.errors.company_name;
    if (!details.platform) e.platform = t.errors.platform;
    setErrors(e);
    if (Object.keys(e).length) return focusFirstError(e);
    setStep(2);
  };

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setFormError(null);
    if (!discount.trim()) {
      const e = { winning_discount: t.errors.winning_discount };
      setErrors(e);
      return focusFirstError(e);
    }

    submissionId.current ??= newSubmissionId();
    setSubmitting(true);
    try {
      await submitWinningGift({
        submission_id: submissionId.current,
        full_name: details.full_name.trim(),
        email: details.email.trim(),
        company_name: details.company_name.trim(),
        platform: details.platform as GiftPlatform,
        winning_discount: discount.trim(),
        locale,
        website,
      });
      setStep("done");
    } catch (caught) {
      const err = caught instanceof WinningGiftError ? caught : new WinningGiftError("server");
      const fields = localized(err.fields);
      if (Object.keys(fields).length) {
        setErrors(fields);
        // Details belong to step 1; send the visitor back there if the server disagrees.
        if (fields.full_name || fields.email || fields.company_name || fields.platform) setStep(1);
        else focusFirstError(fields);
      }
      setFormError(t[err.kind]);
    } finally {
      setSubmitting(false);
    }
  };

  const error = (field: GiftField) =>
    errors[field] ? (
      <p id={`err-${field}`} className="gift-field-error">
        {errors[field]}
      </p>
    ) : null;

  const input = (field: "full_name" | "email" | "company_name", label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className={field === "full_name" ? "gift-field gift-field--wide" : "gift-field"}>
      <span>{label}</span>
      <input
        id={`gift-${field}`}
        value={details[field]}
        onChange={(e) => setField(field, e.target.value)}
        required
        aria-invalid={Boolean(errors[field]) || undefined}
        aria-describedby={errors[field] ? `err-${field}` : undefined}
        {...props}
      />
      {error(field)}
    </label>
  );

  return (
    <main className="gift-page">
      <header className="gift-hero">
        <div className="gift-hero__inner">
          <span className="gift-logo">
            {/* eslint-disable-next-line @next/next/no-img-element -- small static logo, no optimisation needed */}
            <img src="/images/berrinex-logo.png" alt="BerriNex" width={360} height={243} />
          </span>
          {step === "done" ? null : (
            <>
              <span className="gift-badge">{t.badge}</span>
              <h1>{t.title}</h1>
              <p>{t.subtitle}</p>
            </>
          )}
        </div>
      </header>

      <div className="gift-shell">
        <div className="gift-card">
          {step === "done" ? (
            <section className="gift-done" aria-live="polite">
              <GiftIllustration />
              <h2 ref={headingRef} tabIndex={-1}>
                {t.doneTitle}
              </h2>
              <p>{t.doneBody(platformName(details.platform))}</p>
              <p className="gift-muted">{t.doneNext}</p>
            </section>
          ) : (
            <>
              <ol className="gift-steps" aria-label={t.progress}>
                {t.steps.map((label, i) => {
                  const n = i + 1;
                  const state = n < step ? "done" : n === step ? "current" : "todo";
                  return (
                    <li key={label} className={`gift-step gift-step--${state}`} aria-current={state === "current" ? "step" : undefined}>
                      <b aria-hidden="true">{state === "done" ? "✓" : n}</b>
                      <span>
                        <span className="sr-only">{t.stepOf(n)}</span>
                        {label}
                      </span>
                    </li>
                  );
                })}
              </ol>

              {step === 1 ? (
                <form className="gift-form" onSubmit={next} noValidate>
                  <h2 ref={headingRef} tabIndex={-1}>
                    {t.detailsHeading}
                  </h2>
                  <div className="gift-grid">
                    {input("full_name", t.fullName, { autoComplete: "name", maxLength: 120 })}
                    {input("email", t.email, { type: "email", inputMode: "email", autoComplete: "email", maxLength: 254 })}
                    {input("company_name", t.company, { autoComplete: "organization", maxLength: 160 })}
                  </div>

                  <fieldset className="gift-platforms" aria-describedby={errors.platform ? "err-platform" : undefined}>
                    <legend>{t.platform}</legend>
                    <div>
                      {PLATFORMS.map((p) => (
                        <label
                          key={p.id}
                          htmlFor={`platform-${p.id}`}
                          className={`gift-platform${details.platform === p.id ? " is-selected" : ""}${errors.platform ? " has-error" : ""}`}
                        >
                          <input
                            id={`platform-${p.id}`}
                            type="radio"
                            name="platform"
                            value={p.id}
                            checked={details.platform === p.id}
                            onChange={() => setField("platform", p.id)}
                          />
                          <i aria-hidden="true">{p.name.charAt(0)}</i>
                          <strong>{p.name}</strong>
                          <span className="gift-radio" aria-hidden="true" />
                        </label>
                      ))}
                    </div>
                    {error("platform")}
                  </fieldset>

                  <div className="gift-actions gift-actions--end">
                    <button className="button" type="submit">
                      {t.next} <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              ) : (
                <form className="gift-form" onSubmit={send} noValidate>
                  <div className="gift-summary">
                    <div>
                      <span className="gift-chip">{platformName(details.platform)}</span>
                      <button type="button" className="gift-link" onClick={() => setStep(1)} disabled={submitting}>
                        {t.edit}
                      </button>
                    </div>
                    <dl>
                      {[
                        [t.fullName, details.full_name],
                        [t.summaryEmail, details.email],
                        [t.summaryCompany, details.company_name],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd title={value.trim()}>{value.trim()}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <h2 ref={headingRef} tabIndex={-1}>
                    {t.discountHeading}
                  </h2>
                  <label className="gift-field gift-field--discount">
                    <span>{t.discount}</span>
                    <input
                      id="gift-winning_discount"
                      value={discount}
                      onChange={(e) => {
                        setDiscount(e.target.value);
                        setErrors((x) => ({ ...x, winning_discount: undefined }));
                      }}
                      placeholder={t.discountPlaceholder}
                      maxLength={40}
                      autoComplete="off"
                      required
                      aria-invalid={Boolean(errors.winning_discount) || undefined}
                      aria-describedby={errors.winning_discount ? "err-winning_discount discount-hint" : "discount-hint"}
                    />
                    {error("winning_discount")}
                  </label>
                  <div id="discount-hint" className="gift-hint">
                    <span>{t.discountHint}</span>
                    {DISCOUNT_EXAMPLES.map((v) => (
                      <button
                        key={v}
                        type="button"
                        className="gift-example"
                        onClick={() => {
                          setDiscount(v);
                          setErrors((x) => ({ ...x, winning_discount: undefined }));
                        }}
                      >
                        {v}
                      </button>
                    ))}
                  </div>

                  {/* Honeypot: hidden from people and assistive tech; Docelix ignores submissions that fill it. */}
                  <div className="gift-honeypot" aria-hidden="true">
                    <label htmlFor="gift-website">Website</label>
                    <input id="gift-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                  </div>

                  {formError ? (
                    <p className="gift-form-error" role="alert">
                      {formError}
                    </p>
                  ) : null}

                  <div className="gift-actions">
                    <button type="button" className="button button--secondary" onClick={() => setStep(1)} disabled={submitting}>
                      <span aria-hidden="true">←</span> {t.back}
                    </button>
                    <button type="submit" className="button gift-submit" disabled={submitting} aria-busy={submitting || undefined}>
                      {submitting ? t.submitting : <>🎁 {t.submit}</>}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
        <p className="gift-privacy">
          {t.privacy} <a href={`/${locale}/legal/privacy`}>{t.privacyLink}</a>
        </p>
      </div>
    </main>
  );
}
