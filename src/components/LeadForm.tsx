"use client";

import { twButton } from "@/styles/shared";
import { twFormError, twFormRow, twFormSubmit, twFormSuccess, twLeadForm } from "@/styles/LeadForm";
import { FormEvent, useState } from "react";
import type { Locale } from "@/lib/site";
import { Icon } from "./Icon";

export function LeadForm({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const de = locale === "de";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setErrorMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(typeof result.error === "string" ? result.error : (de ? "Die Anfrage konnte nicht gesendet werden." : "The request could not be sent."));
      setState("done"); form.reset();
    } catch (cause) {
      setErrorMessage(cause instanceof Error ? cause.message : (de ? "Verbindung fehlgeschlagen. Bitte versuchen Sie es erneut." : "Connection failed. Please try again."));
      setState("error");
    }
  }
  if (state === "done") return <div className={twFormSuccess}><span><Icon name="check" size={26}/></span><h3>{de ? "Vielen Dank!" : "Thank you!"}</h3><p>{de ? "Ihre Anfrage wurde erfasst. Wir melden uns in Kürze." : "Your request has been received. We’ll be in touch shortly."}</p></div>;
  return <form className={`${twLeadForm} ${compact ? "lead-form--compact" : ""}`} onSubmit={submit}>
    <div className={twFormRow}><label><span>{de ? "Vorname" : "First name"}</span><input name="firstName" required autoComplete="given-name" placeholder={de ? "Anna" : "Alex"}/></label><label><span>{de ? "Nachname" : "Last name"}</span><input name="lastName" required autoComplete="family-name" placeholder="Muster"/></label></div>
    <label><span>{de ? "Geschäftliche E-Mail" : "Work email"}</span><input type="email" name="email" required autoComplete="email" placeholder="name@unternehmen.at"/></label>
    <label><span>{de ? "Unternehmen" : "Company"}</span><input name="company" required autoComplete="organization" placeholder={de ? "Unternehmen GmbH" : "Company Ltd"}/></label>
    {!compact && <><label><span>{de ? "Teamgröße" : "Team size"}</span><select name="teamSize" defaultValue=""><option value="" disabled>{de ? "Bitte auswählen" : "Please select"}</option><option value="1-5">{de ? "1 bis 5" : "1 to 5"}</option><option value="6-20">{de ? "6 bis 20" : "6 to 20"}</option><option value="21-50">{de ? "21 bis 50" : "21 to 50"}</option><option>51+</option></select></label><label><span>{de ? "Was möchten Sie mit Docelix verbessern?" : "What would you like to improve with Docelix?"}</span><textarea name="message" rows={4} placeholder={de ? "Erzählen Sie uns kurz von Ihren Abläufen …" : "Tell us briefly about your workflow …"}/></label></>}
    <label className="checkbox"><input type="checkbox" name="consent" required/><span>{de ? "Ich stimme zu, dass Docelix meine Angaben zur Bearbeitung der Anfrage verwendet. Weitere Informationen im Datenschutz." : "I agree that Docelix may use my details to handle this request. More information is available in the privacy policy."}</span></label>
    <button className={`${twButton} ${twFormSubmit}`} type="submit" disabled={state === "loading"}>{state === "loading" ? (de ? "Wird gesendet …" : "Sending …") : (de ? "Anfrage absenden" : "Send request")}<Icon name="arrow" size={18}/></button>
    {state === "error" && <p className={twFormError} role="alert">{errorMessage || (de ? "Das hat leider nicht funktioniert. Bitte versuchen Sie es erneut." : "That didn’t work. Please try again.")}</p>}
  </form>;
}
