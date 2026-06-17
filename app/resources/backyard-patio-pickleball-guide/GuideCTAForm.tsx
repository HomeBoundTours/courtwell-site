"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  zipCode: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  preferredContact: string;
  notes: string;
}

const INITIAL: FormData = {
  firstName: "", lastName: "", phone: "", email: "",
  address: "", zipCode: "", projectType: "", budgetRange: "",
  timeline: "", preferredContact: "", notes: "",
};

const PROJECT_TYPES = [
  "Pickleball Court",
  "Tennis Court",
  "Basketball Court",
  "Multi-Sport Court",
  "Backyard Patio / Hardscape",
  "Full Backyard Renovation",
  "Not sure yet — need guidance",
];

const BUDGET_RANGES = [
  "Under $20,000",
  "$20,000–$35,000",
  "$35,000–$60,000",
  "$60,000+",
  "Not sure yet",
];

const TIMELINES = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Just exploring options",
];

const CONTACT_PREFS = ["Phone call", "Text message", "Email"];

function validate(data: FormData): Partial<Record<keyof FormData, string>> {
  const errors: Partial<Record<keyof FormData, string>> = {};
  if (!data.firstName.trim()) errors.firstName = "First name is required.";
  if (!data.lastName.trim()) errors.lastName = "Last name is required.";
  if (!data.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^[\d\s\-().+]{7,20}$/.test(data.phone)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }
  return errors;
}

export default function GuideCTAForm() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setSubmitError(false);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          phone: form.phone,
          email: form.email,
          address: form.address,
          city: form.zipCode,
          courtType: form.projectType,
          squareFootage: form.budgetRange,
          timeline: form.timeline,
          additionalInfo: [
            form.notes,
            form.preferredContact ? `Preferred contact: ${form.preferredContact}` : "",
          ].filter(Boolean).join(" | "),
          source: "Resources Guide — Full Plan Form",
        }),
      });
      if (!res.ok) throw new Error("Submit failed");
      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-14 h-14 rounded-full bg-[#B8622C]/15 border border-[#B8622C]/30 flex items-center justify-center text-2xl text-[#D4845A] mx-auto mb-5">✓</div>
        <h3 className="text-xl font-bold text-white mb-3">Backyard plan request received.</h3>
        <p className="text-[15px] text-slate-400 max-w-[42ch] mx-auto leading-relaxed">
          Thanks, {form.firstName}. We&apos;ll reach out to {form.phone} within 1 business day to start putting your plan together.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="pb-form bg-white/[0.04] border border-white/[0.09] rounded-2xl p-7"
      noValidate
      aria-label="Get a backyard plan form"
    >
      <div className="pb-form-row">
        <div>
          <label className="pb-label" htmlFor="gcf-firstName">
            First name <span aria-hidden="true" className="text-red-400">*</span>
            <input
              id="gcf-firstName" name="firstName" type="text"
              className={`pb-input${errors.firstName ? " pb-input-error" : ""}`}
              placeholder="Jane" value={form.firstName}
              onChange={handleChange} autoComplete="given-name" aria-required="true"
              aria-describedby={errors.firstName ? "gcf-firstName-err" : undefined}
            />
            {errors.firstName && <span id="gcf-firstName-err" className="pb-error-msg" role="alert">{errors.firstName}</span>}
          </label>
        </div>
        <div>
          <label className="pb-label" htmlFor="gcf-lastName">
            Last name <span aria-hidden="true" className="text-red-400">*</span>
            <input
              id="gcf-lastName" name="lastName" type="text"
              className={`pb-input${errors.lastName ? " pb-input-error" : ""}`}
              placeholder="Smith" value={form.lastName}
              onChange={handleChange} autoComplete="family-name" aria-required="true"
              aria-describedby={errors.lastName ? "gcf-lastName-err" : undefined}
            />
            {errors.lastName && <span id="gcf-lastName-err" className="pb-error-msg" role="alert">{errors.lastName}</span>}
          </label>
        </div>
      </div>

      <div className="pb-form-row">
        <div>
          <label className="pb-label" htmlFor="gcf-phone">
            Phone <span aria-hidden="true" className="text-red-400">*</span>
            <input
              id="gcf-phone" name="phone" type="tel"
              className={`pb-input${errors.phone ? " pb-input-error" : ""}`}
              placeholder="(602) 000-0000" value={form.phone}
              onChange={handleChange} autoComplete="tel" aria-required="true"
              aria-describedby={errors.phone ? "gcf-phone-err" : "gcf-phone-hint"}
            />
            {errors.phone
              ? <span id="gcf-phone-err" className="pb-error-msg" role="alert">{errors.phone}</span>
              : <span id="gcf-phone-hint" className="text-xs text-slate-400 mt-0.5">We&apos;ll call to schedule your free site visit.</span>
            }
          </label>
        </div>
        <div>
          <label className="pb-label" htmlFor="gcf-email">
            Email <span aria-hidden="true" className="text-red-400">*</span>
            <input
              id="gcf-email" name="email" type="email"
              className={`pb-input${errors.email ? " pb-input-error" : ""}`}
              placeholder="jane@example.com" value={form.email}
              onChange={handleChange} autoComplete="email" aria-required="true"
              aria-describedby={errors.email ? "gcf-email-err" : undefined}
            />
            {errors.email && <span id="gcf-email-err" className="pb-error-msg" role="alert">{errors.email}</span>}
          </label>
        </div>
      </div>

      <div>
        <label className="pb-label" htmlFor="gcf-address">
          Property address
          <input
            id="gcf-address" name="address" type="text"
            className="pb-input"
            placeholder="123 Desert View Dr, Scottsdale AZ 85251" value={form.address}
            onChange={handleChange} autoComplete="street-address"
            aria-describedby="gcf-address-hint"
          />
          <span id="gcf-address-hint" className="text-xs text-slate-400 mt-0.5">Used to schedule your free site visit.</span>
        </label>
      </div>

      <div className="pb-form-row">
        <div>
          <label className="pb-label" htmlFor="gcf-projectType">
            Project type
            <select id="gcf-projectType" name="projectType" className="pb-input" value={form.projectType} onChange={handleChange} style={{ cursor: "pointer" }}>
              <option value="">Select a type…</option>
              {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
        </div>
        <div>
          <label className="pb-label" htmlFor="gcf-budgetRange">
            Approximate budget
            <select id="gcf-budgetRange" name="budgetRange" className="pb-input" value={form.budgetRange} onChange={handleChange} style={{ cursor: "pointer" }}>
              <option value="">Select a range…</option>
              {BUDGET_RANGES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="pb-form-row">
        <div>
          <label className="pb-label" htmlFor="gcf-timeline">
            Desired timeline
            <select id="gcf-timeline" name="timeline" className="pb-input" value={form.timeline} onChange={handleChange} style={{ cursor: "pointer" }}>
              <option value="">Select a timeline…</option>
              {TIMELINES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
        </div>
        <div>
          <label className="pb-label" htmlFor="gcf-preferredContact">
            Preferred contact method
            <select id="gcf-preferredContact" name="preferredContact" className="pb-input" value={form.preferredContact} onChange={handleChange} style={{ cursor: "pointer" }}>
              <option value="">No preference</option>
              {CONTACT_PREFS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div>
        <label className="pb-label" htmlFor="gcf-notes">
          Tell us about your project
          <textarea
            id="gcf-notes" name="notes" className="pb-input"
            placeholder="Yard size, existing structures, HOA requirements, what you&apos;re envisioning…"
            value={form.notes} onChange={handleChange}
            rows={3} style={{ resize: "vertical" }}
          />
        </label>
      </div>

      {submitError && (
        <div role="alert" className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
          Something went wrong. Call us at{" "}
          <a href="tel:+19256392446" className="font-bold underline">(925) 639-2446</a>.
        </div>
      )}

      <motion.button
        type="submit" disabled={loading}
        whileTap={{ scale: 0.97 }}
        className="self-start inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-bold px-8 py-3.5 bg-[#B8622C] text-white shadow-[0_8px_24px_rgba(184,98,44,0.25)] hover:bg-[#8A461F] disabled:opacity-50 disabled:pointer-events-none transition-all min-w-[220px] mt-1"
      >
        {loading ? "Submitting…" : "Send My Backyard Plan →"}
      </motion.button>

      <p className="text-xs text-slate-400 mt-2">
        * Required. No spam — ever. We respond within 1 business day.
      </p>
    </form>
  );
}
