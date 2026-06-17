"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface FormData {
  firstName: string;
  phone: string;
  email: string;
  zipCode: string;
  projectType: string;
  timeline: string;
  notes: string;
}

const INITIAL: FormData = {
  firstName: "", phone: "", email: "", zipCode: "",
  projectType: "", timeline: "", notes: "",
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

const TIMELINES = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Just exploring options",
];

function validate(data: FormData): Partial<Record<keyof FormData, string>> {
  const errors: Partial<Record<keyof FormData, string>> = {};
  if (!data.firstName.trim()) errors.firstName = "Name is required.";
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

export default function GuideLeadForm() {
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
          lastName: "",
          phone: form.phone,
          email: form.email,
          address: form.zipCode ? `Zip: ${form.zipCode}` : "",
          city: "",
          courtType: form.projectType,
          squareFootage: "",
          timeline: form.timeline,
          additionalInfo: form.notes || "",
          source: "Resources Guide — Short Form",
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
      <div className="pb-success">
        <div className="pb-success-icon" aria-hidden="true">✓</div>
        <h3 className="text-xl font-bold text-white">We&apos;ll be in touch!</h3>
        <p className="text-[15px] text-slate-400 max-w-[38ch] text-center leading-relaxed">
          Thanks, {form.firstName}. Expect a call within 1 business day to discuss your project.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="pb-form bg-white/[0.04] border border-white/[0.09] rounded-2xl p-6"
      noValidate
      aria-label="Free quote request form"
    >
      <div className="pb-form-row">
        <div>
          <label className="pb-label" htmlFor="glf-firstName">
            Your name <span aria-hidden="true" className="text-red-400">*</span>
            <input
              id="glf-firstName" name="firstName" type="text"
              className={`pb-input${errors.firstName ? " pb-input-error" : ""}`}
              placeholder="Jane Smith" value={form.firstName}
              onChange={handleChange} autoComplete="name" aria-required="true"
              aria-describedby={errors.firstName ? "glf-firstName-err" : "glf-firstName-hint"}
            />
            {errors.firstName
              ? <span id="glf-firstName-err" className="pb-error-msg" role="alert">{errors.firstName}</span>
              : <span id="glf-firstName-hint" className="text-xs text-slate-400 mt-0.5">First name is fine.</span>
            }
          </label>
        </div>
        <div>
          <label className="pb-label" htmlFor="glf-zipCode">
            Zip code
            <input
              id="glf-zipCode" name="zipCode" type="text" inputMode="numeric"
              className="pb-input"
              placeholder="85251" value={form.zipCode}
              onChange={handleChange} autoComplete="postal-code"
              aria-describedby="glf-zip-hint"
            />
            <span id="glf-zip-hint" className="text-xs text-slate-400 mt-0.5">Confirms service area.</span>
          </label>
        </div>
      </div>

      <div>
        <label className="pb-label" htmlFor="glf-phone">
          Best number to reach you <span aria-hidden="true" className="text-red-400">*</span>
          <input
            id="glf-phone" name="phone" type="tel"
            className={`pb-input${errors.phone ? " pb-input-error" : ""}`}
            placeholder="(602) 000-0000" value={form.phone}
            onChange={handleChange} autoComplete="tel" aria-required="true"
            aria-describedby={errors.phone ? "glf-phone-err" : "glf-phone-hint"}
          />
          {errors.phone
            ? <span id="glf-phone-err" className="pb-error-msg" role="alert">{errors.phone}</span>
            : <span id="glf-phone-hint" className="text-xs text-slate-400 mt-0.5">We call — no automated texts, ever.</span>
          }
        </label>
      </div>

      <div>
        <label className="pb-label" htmlFor="glf-email">
          Email <span aria-hidden="true" className="text-red-400">*</span>
          <input
            id="glf-email" name="email" type="email"
            className={`pb-input${errors.email ? " pb-input-error" : ""}`}
            placeholder="jane@example.com" value={form.email}
            onChange={handleChange} autoComplete="email" aria-required="true"
            aria-describedby={errors.email ? "glf-email-err" : undefined}
          />
          {errors.email && <span id="glf-email-err" className="pb-error-msg" role="alert">{errors.email}</span>}
        </label>
      </div>

      <div className="pb-form-row">
        <div>
          <label className="pb-label" htmlFor="glf-projectType">
            Project type
            <select
              id="glf-projectType" name="projectType" className="pb-input"
              value={form.projectType} onChange={handleChange} style={{ cursor: "pointer" }}
            >
              <option value="">Select a type…</option>
              {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
        </div>
        <div>
          <label className="pb-label" htmlFor="glf-timeline">
            Timeline
            <select
              id="glf-timeline" name="timeline" className="pb-input"
              value={form.timeline} onChange={handleChange} style={{ cursor: "pointer" }}
            >
              <option value="">Select a timeline…</option>
              {TIMELINES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div>
        <label className="pb-label" htmlFor="glf-notes">
          Anything else?
          <textarea
            id="glf-notes" name="notes" className="pb-input"
            placeholder="Yard size, HOA restrictions, existing concrete, anything useful…"
            value={form.notes} onChange={handleChange}
            rows={2} style={{ resize: "vertical" }}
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
        className="self-start inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-bold px-8 py-3.5 bg-[#B8622C] text-white shadow-[0_8px_24px_rgba(184,98,44,0.25)] hover:bg-[#8A461F] disabled:opacity-50 disabled:pointer-events-none transition-all min-w-[200px] mt-1"
      >
        {loading ? "Submitting…" : "Get My Free Quote →"}
      </motion.button>

      <p className="text-xs text-slate-400 mt-2">
        * Required. No spam — ever. We respond within 1 business day.
      </p>
    </form>
  );
}
