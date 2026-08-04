"use client";

import { FormEvent, useState } from "react";

type QuoteFormProps = {
  recipient: string;
  formName: string;
  submitLabel: string;
  sendingLabel: string;
  successMessage: string;
  errorMessage: string;
  fields: {
    name: string;
    email: string;
    inquiryType: string;
    propertyType: string;
    propertyAddress: string;
    units: string;
    message: string;
  };
  inquiryTypes: readonly string[];
  propertyTypes: readonly string[];
};

type FormStatus = "idle" | "sending" | "success" | "error";

export function QuoteForm({
  recipient,
  formName,
  submitLabel,
  sendingLabel,
  successMessage,
  errorMessage,
  fields,
  inquiryTypes,
  propertyTypes,
}: QuoteFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("_honey")) {
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("sending");

    try {
      const payload = Object.fromEntries(formData.entries());
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...payload,
            _subject: formName,
            _template: "table",
            _captcha: "false",
          }),
        },
      );
      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success === false) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="formSuccess" role="status" aria-live="polite">
        <span aria-hidden="true">Thank you</span>
        <p>{successMessage}</p>
        <button type="button" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      className="quoteForm"
      action={`https://formsubmit.co/${recipient}`}
      method="POST"
      onSubmit={handleSubmit}
    >
      <input
        className="honeypot"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="formField">
        <label htmlFor="contact-name">{fields.name}</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="formField">
        <label htmlFor="contact-email">{fields.email}</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>
      <div className="formField">
        <label htmlFor="inquiry-type">{fields.inquiryType}</label>
        <select id="inquiry-type" name="inquiry_type" defaultValue="" required>
          <option value="" disabled>
            Select an inquiry
          </option>
          {inquiryTypes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="formField">
        <label htmlFor="property-type">{fields.propertyType}</label>
        <select id="property-type" name="property_type" defaultValue="">
          <option value="">Select a property type</option>
          {propertyTypes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="formField formFieldWide">
        <label htmlFor="property-address">{fields.propertyAddress}</label>
        <input
          id="property-address"
          name="property_address"
          type="text"
          autoComplete="street-address"
        />
      </div>
      <div className="formField">
        <label htmlFor="property-units">{fields.units}</label>
        <input id="property-units" name="number_of_units" type="number" min="1" inputMode="numeric" />
      </div>
      <div className="formField formFieldMessage">
        <label htmlFor="contact-message">{fields.message}</label>
        <textarea id="contact-message" name="message" rows={4} required />
      </div>
      <label className="formConsent">
        <input name="consent" type="checkbox" value="Yes" required />
        <span>
          I agree to be contacted by email about this request. No marketing calls or phone
          contact will be made.
        </span>
      </label>
      <div className="formSubmitRow">
        <button className="formSubmit" type="submit" disabled={status === "sending"}>
          <span>{status === "sending" ? sendingLabel : submitLabel}</span>
          <span aria-hidden="true">↗</span>
        </button>
        <p>Typical response time: one business day.</p>
      </div>
      {status === "error" ? (
        <p className="formError" role="alert">
          {errorMessage} <a href={`mailto:${recipient}`}>{recipient}</a>
        </p>
      ) : null}
    </form>
  );
}
