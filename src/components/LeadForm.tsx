"use client";

import { twButton } from "@/styles/shared";
import { twFieldError, twFormError, twFormNote, twFormRow, twFormSubmit, twFormSuccess, twLeadForm } from "@/styles/LeadForm";
import Link from "next/link";
import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/site";
import { Icon } from "./Icon";

type Field = "firstName" | "lastName" | "email" | "company" | "consent";
const FIELD_ORDER: Field[] = ["firstName", "lastName", "email", "company", "consent"];
type Errors = Partial<Record<Field, string>>;

const copy = {
  de: {
    required: "Pflichtfelder sind mit * markiert.",
    optional: "optional",
    errors: {
      firstName: "Bitte geben Sie Ihren Vornamen ein.",
      lastName: "Bitte geben Sie Ihren Nachnamen ein.",
      email: "Bitte geben Sie eine gültige E-Mail-Adresse ein, z. B. name@unternehmen.at.",
      company: "Bitte geben Sie Ihr Unternehmen ein.",
      consent: "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.",
    },
    summary: (count: number) => count === 1 ? "Bitte prüfen Sie das markierte Feld." : `Bitte prüfen Sie die ${count} markierten Felder.`,
    invalid: "Bitte prüfen Sie Ihre Angaben und die Zustimmung.",
    failed: "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns eine E-Mail.",
    offline: "Verbindung fehlgeschlagen. Bitte prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.",
  },
  en: {
    required: "Required fields are marked with *.",
    optional: "optional",
    errors: {
      firstName: "Please enter your first name.",
      lastName: "Please enter your last name.",
      email: "Please enter a valid email address, e.g. name@company.com.",
      company: "Please enter your company.",
      consent: "Please agree to the processing of your details.",
    },
    summary: (count: number) => count === 1 ? "Please check the highlighted field." : `Please check the ${count} highlighted fields.`,
    invalid: "Please check your details and the consent box.",
    failed: "The request could not be sent. Please try again or email us.",
    offline: "Connection failed. Please check your internet connection and try again.",
  },
} as const;

export function LeadForm({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const successRef = useRef<HTMLHeadingElement>(null);
  const uid = useId();
  const de = locale === "de";
  const t = copy[locale];
  const id = (name: string) => `${uid}-${name}`;
  const loading = state === "loading";

  // The success message replaces the form; move focus to it so keyboard and screen-reader users are not left on <body>.
  useEffect(() => {
    if (state === "done") successRef.current?.focus();
  }, [state]);

  // Messages come from this page (not the browser's built-in bubbles), so they match the page language and stay visible.
  function validate(form: HTMLFormElement): Errors {
    const found: Errors = {};
    for (const field of FIELD_ORDER) {
      const element = form.elements.namedItem(field);
      if (element instanceof HTMLInputElement && !element.validity.valid) found[field] = t.errors[field];
    }
    return found;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    const form = event.currentTarget;
    const found = validate(form);
    setErrors(found);
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) {
      setFormError(t.summary(Object.keys(found).length));
      setState("error");
      document.getElementById(id(first))?.focus();
      return;
    }
    setState("loading");
    setFormError("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      // Server messages are English and technical; visitors see a message in the page language.
      if (!response.ok) throw new Error(response.status === 400 ? t.invalid : t.failed);
      setState("done");
      form.reset();
    } catch (cause) {
      setFormError(cause instanceof TypeError ? t.offline : cause instanceof Error ? cause.message : t.failed);
      setState("error");
    }
  }

  const clear = (field: Field) => () => setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));

  const describedBy = (field: Field, hint?: string) => [errors[field] ? id(`${field}-error`) : "", hint ?? ""].filter(Boolean).join(" ") || undefined;

  // aria-hidden keeps the message out of the label's accessible name (it sits inside the <label>); the field still
  // reads it once, as its description, through aria-describedby.
  const fieldError = (field: Field) => errors[field]
    ? <span id={id(`${field}-error`)} className={twFieldError} aria-hidden="true">{errors[field]}</span>
    : null;

  const label = (text: string, required: boolean): ReactNode => <span>
    {text}{required ? <span aria-hidden="true"> *</span> : <span className="font-medium"> ({t.optional})</span>}
  </span>;

  const textInput = (field: Exclude<Field, "consent">, text: string, props: React.InputHTMLAttributes<HTMLInputElement>) => <label htmlFor={id(field)}>
    {label(text, true)}
    <input id={id(field)} name={field} required aria-required="true" aria-invalid={Boolean(errors[field]) || undefined} aria-describedby={describedBy(field)} onInput={clear(field)} {...props}/>
    {fieldError(field)}
  </label>;

  if (state === "done") return <div className={twFormSuccess} role="status">
    <span><Icon name="check" size={26}/></span>
    <h3 ref={successRef} tabIndex={-1} className="outline-none">{de ? "Vielen Dank!" : "Thank you!"}</h3>
    <p>{de ? "Ihre Anfrage wurde erfasst. Wir melden uns in Kürze." : "Your request has been received. We’ll be in touch shortly."}</p>
  </div>;

  return <form className={`${twLeadForm} ${compact ? "lead-form--compact" : ""}`} onSubmit={submit} noValidate aria-busy={loading || undefined}>
    <p className={twFormNote}>{t.required}</p>
    <div className={twFormRow}>
      {textInput("firstName", de ? "Vorname" : "First name", { autoComplete: "given-name", maxLength: 80, placeholder: de ? "Anna" : "Alex" })}
      {textInput("lastName", de ? "Nachname" : "Last name", { autoComplete: "family-name", maxLength: 80, placeholder: "Muster" })}
    </div>
    {textInput("email", de ? "Geschäftliche E-Mail" : "Work email", { type: "email", inputMode: "email", autoComplete: "email", maxLength: 254, placeholder: de ? "name@unternehmen.at" : "name@company.com" })}
    {textInput("company", de ? "Unternehmen" : "Company", { autoComplete: "organization", maxLength: 160, placeholder: de ? "Unternehmen GmbH" : "Company Ltd" })}
    {!compact && <>
      <label htmlFor={id("teamSize")}>{label(de ? "Teamgröße" : "Team size", false)}<select id={id("teamSize")} name="teamSize" defaultValue=""><option value="">{de ? "Bitte auswählen" : "Please select"}</option><option value="1-5">{de ? "1 bis 5" : "1 to 5"}</option><option value="6-20">{de ? "6 bis 20" : "6 to 20"}</option><option value="21-50">{de ? "21 bis 50" : "21 to 50"}</option><option>51+</option></select></label>
      <label htmlFor={id("message")}>{label(de ? "Was möchten Sie mit Docelix verbessern?" : "What would you like to improve with Docelix?", false)}<textarea id={id("message")} name="message" rows={4} maxLength={2000} placeholder={de ? "Erzählen Sie uns kurz von Ihren Abläufen …" : "Tell us briefly about your workflow …"}/></label>
    </>}
    <div>
      <div className="checkbox">
        <input id={id("consent")} type="checkbox" name="consent" required aria-required="true" aria-invalid={Boolean(errors.consent) || undefined} aria-describedby={describedBy("consent")} onChange={clear("consent")}/>
        <label htmlFor={id("consent")}>{de ? "Ich stimme zu, dass Docelix meine Angaben zur Bearbeitung der Anfrage verwendet." : "I agree that Docelix may use my details to handle this request."}<b aria-hidden="true"> *</b></label>
      </div>
      <p className={twFormNote}>{de ? "Weitere Informationen in der " : "More information in the "}<Link href={`/${locale}/legal/privacy`}>{de ? "Datenschutzerklärung" : "privacy policy"}</Link>.</p>
      {fieldError("consent")}
    </div>
    <button className={`${twButton} ${twFormSubmit}`} type="submit" aria-disabled={loading || undefined}>{loading ? (de ? "Wird gesendet …" : "Sending …") : (de ? "Anfrage absenden" : "Send request")}<Icon name="arrow" size={18}/></button>
    <p className={twFormError} role="alert">{state === "error" ? formError : ""}</p>
  </form>;
}
