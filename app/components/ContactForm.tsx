"use client";

import { FormEvent, useRef, useState } from "react";

type Errors = Record<string, string>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const inquiry = String(data.get("message") ?? "").trim();

    if (!name) nextErrors.name = "Enter your full name.";
    if (!email) nextErrors.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!data.get("interest")) nextErrors.interest = "Select an inquiry type.";
    if (inquiry.length < 15) nextErrors.message = "Enter at least 15 characters so we can understand your inquiry.";
    if (!data.get("consent")) nextErrors.consent = "Confirm that you understand the information limits for this form.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/contact", { method: "POST", body: data });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Your inquiry could not be sent.");
      setStatus("success");
      setMessage(result.message || "Your inquiry was sent.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Your inquiry could not be sent.");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {Object.keys(errors).length > 0 && (
        <div className="error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
          <strong>Please correct the following:</strong>
          <ul>{Object.values(errors).map((error) => <li key={error}>{error}</li>)}</ul>
        </div>
      )}
      <div className="form-grid">
        <div className="field"><label htmlFor="name">Full name <span className="required" aria-hidden="true">*</span></label><input id="name" name="name" autoComplete="name" maxLength={120} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <span className="field-error" id="name-error">{errors.name}</span>}</div>
        <div className="field"><label htmlFor="organization">Organization <span>(optional)</span></label><input id="organization" name="organization" autoComplete="organization" maxLength={160} /></div>
        <div className="field"><label htmlFor="email">Email <span className="required" aria-hidden="true">*</span></label><input id="email" name="email" type="email" autoComplete="email" maxLength={160} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{errors.email && <span className="field-error" id="email-error">{errors.email}</span>}</div>
        <div className="field"><label htmlFor="phone">Phone <span>(optional)</span></label><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} /></div>
        <div className="field field--full"><label htmlFor="interest">I am contacting Freedom about <span className="required" aria-hidden="true">*</span></label><select id="interest" name="interest" required aria-invalid={Boolean(errors.interest)} aria-describedby={errors.interest ? "interest-error" : undefined}><option value="">Select one</option><option>Individual / Family Care</option><option>Healthcare Organization</option><option>Pharmacy / Life Sciences</option><option>Technology / Analytics</option><option>Government / Public Sector</option><option>Research / Workforce</option><option>Other</option></select>{errors.interest && <span className="field-error" id="interest-error">{errors.interest}</span>}</div>
        <div className="field field--full"><label htmlFor="message">Message <span className="required" aria-hidden="true">*</span></label><textarea id="message" name="message" maxLength={3000} required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error message-help" : "message-help"} /><span id="message-help">Do not include diagnoses, medical records, insurance details, Social Security numbers, or other private health information.</span>{errors.message && <span className="field-error" id="message-error">{errors.message}</span>}</div>
        <div className="field field--full consent-field"><label htmlFor="consent"><input id="consent" name="consent" type="checkbox" value="acknowledged" required aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined} /> <span>I understand this form is for general inquiries and is not a secure channel for medical or insurance information. <span className="required" aria-hidden="true">*</span></span></label>{errors.consent && <span className="field-error" id="consent-error">{errors.consent}</span>}</div>
        <div className="honeypot" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" /></div>
      </div>
      <p className="form-note">This form is not an emergency service and does not provide medical advice. In the United States, call 911 for a medical emergency.</p>
      <button className="button button--primary" type="submit" disabled={status === "loading"}>{status === "loading" ? "Sending..." : "Submit inquiry"}</button>
      {status === "success" && <p className="form-status form-status--success" role="status">{message}</p>}
      {status === "error" && <p className="form-status form-status--error" role="alert">{message}</p>}
    </form>
  );
}
