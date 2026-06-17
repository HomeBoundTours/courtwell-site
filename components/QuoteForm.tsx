"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FadeUp from "@/components/ui/FadeUp";

interface FormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  serviceType: string;
  timeline: string;
  additionalInfo: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  address?: string;
}

const INITIAL: FormData = {
  firstName: "", lastName: "", phone: "", email: "",
  address: "", city: "", serviceType: "", timeline: "", additionalInfo: "",
};

const SERVICE_TYPES = [
  "Sports Court (pickleball, tennis, basketball)",
  "Concrete Patio or Pavers",
  "Pergola or Shade Structure",
  "Outdoor Kitchen or BBQ Island",
  "Artificial Turf or Putting Green",
  "Pool Deck (new or resurfacing)",
  "Full Backyard Renovation (multiple services)",
  "Not sure yet — need guidance",
];

const TIMELINES = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "Just exploring options for now",
];

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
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
  if (!data.address.trim()) errors.address = "Property address is required.";
  return errors;
}

const PERKS = [
  "We come to your property for a free site visit",
  "Detailed written quote — no vague estimates",
  "Permit-ready plans included",
  "No obligation. No pressure.",
];

export default function QuoteForm() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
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
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Submit failed");
      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      className="py-24"
      id="quote"
      aria-labelledby="quote-heading"
      style={{ background: "linear-gradient(135deg, #253D35 0%, #1B2C25 100%)" }}
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left: copy */}
          <FadeUp>
            <div className="pb-eyebrow pb-eyebrow-dark mb-5">
              Free site visit &amp; estimate
            </div>
            <h2 id="quote-heading" className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-500 tracking-[-0.01em] text-[#F7F4EE] leading-[1.10] mb-4">
              Get your free backyard quote
            </h2>
            <p className="text-[1.05rem] text-[rgba(206,212,201,0.85)] leading-relaxed mb-8">
              Fill out the form and we&apos;ll schedule a free site visit at your property. We&apos;ll measure, assess,
              and give you a detailed written quote — typically within 48 hours of the visit.
            </p>

            <ul className="space-y-3 mb-8">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[rgba(184,98,44,0.16)] border border-[rgba(212,132,90,0.30)] flex items-center justify-center text-[#D4845A] text-[10px] font-black" aria-hidden="true">
                    ✓
                  </span>
                  <span className="text-[15px] text-[rgba(206,212,201,0.85)]">{perk}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-[rgba(184,98,44,0.10)] border border-[rgba(212,132,90,0.22)] p-5">
              <p className="text-sm font-bold text-[#D4845A] mb-1">Serving all of Phoenix metro</p>
              <p className="text-sm text-[rgba(178,190,176,0.80)] leading-relaxed">
                Scottsdale · Mesa · Chandler · Gilbert · Tempe · Glendale · Peoria · Surprise · Queen Creek · and surrounding areas
              </p>
            </div>
          </FadeUp>

          {/* Right: form */}
          <FadeUp delay={0.1}>
            {submitted ? (
              <div className="pb-success">
                <div className="pb-success-icon" aria-hidden="true">✓</div>
                <h3 className="text-xl font-bold text-[#F7F4EE]">Quote request received!</h3>
                <p className="text-[15px] text-[rgba(178,190,176,0.85)] max-w-[38ch] text-center leading-relaxed">
                  Thanks, {form.firstName}. We&apos;ll reach out to{" "}
                  {form.phone || "the number you provided"}{" "}
                  within 1 business day to schedule your free site visit.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="pb-form bg-white/[0.06] border border-white/[0.10] rounded-2xl p-7"
                noValidate
                aria-label="Quote request form"
              >
                <div className="pb-form-row">
                  <div>
                    <label className="pb-label" htmlFor="firstName">
                      First name <span aria-hidden="true" className="text-red-400">*</span>
                      <input
                        id="firstName" name="firstName" type="text"
                        className={`pb-input${errors.firstName ? " pb-input-error" : ""}`}
                        placeholder="Jane" value={form.firstName}
                        onChange={handleChange} autoComplete="given-name"
                        aria-required="true"
                        aria-describedby={errors.firstName ? "firstName-err" : undefined}
                      />
                      {errors.firstName && (
                        <span id="firstName-err" className="pb-error-msg" role="alert">{errors.firstName}</span>
                      )}
                    </label>
                  </div>
                  <div>
                    <label className="pb-label" htmlFor="lastName">
                      Last name <span aria-hidden="true" className="text-red-400">*</span>
                      <input
                        id="lastName" name="lastName" type="text"
                        className={`pb-input${errors.lastName ? " pb-input-error" : ""}`}
                        placeholder="Smith" value={form.lastName}
                        onChange={handleChange} autoComplete="family-name"
                        aria-required="true"
                        aria-describedby={errors.lastName ? "lastName-err" : undefined}
                      />
                      {errors.lastName && (
                        <span id="lastName-err" className="pb-error-msg" role="alert">{errors.lastName}</span>
                      )}
                    </label>
                  </div>
                </div>

                <div>
                  <label className="pb-label" htmlFor="phone">
                    Best number to reach you <span aria-hidden="true" className="text-red-400">*</span>
                    <input
                      id="phone" name="phone" type="tel"
                      className={`pb-input${errors.phone ? " pb-input-error" : ""}`}
                      placeholder="(602) 000-0000" value={form.phone}
                      onChange={handleChange} autoComplete="tel"
                      aria-required="true"
                      aria-describedby={errors.phone ? "phone-err" : "phone-hint"}
                    />
                    {errors.phone ? (
                      <span id="phone-err" className="pb-error-msg" role="alert">{errors.phone}</span>
                    ) : (
                      <span id="phone-hint" className="text-xs text-[rgba(178,190,176,0.65)] mt-0.5">We&apos;ll call to schedule your free site visit.</span>
                    )}
                  </label>
                </div>

                <div>
                  <label className="pb-label" htmlFor="email">
                    Email <span aria-hidden="true" className="text-red-400">*</span>
                    <input
                      id="email" name="email" type="email"
                      className={`pb-input${errors.email ? " pb-input-error" : ""}`}
                      placeholder="jane@example.com" value={form.email}
                      onChange={handleChange} autoComplete="email"
                      aria-required="true"
                      aria-describedby={errors.email ? "email-err" : undefined}
                    />
                    {errors.email && (
                      <span id="email-err" className="pb-error-msg" role="alert">{errors.email}</span>
                    )}
                  </label>
                </div>

                <div>
                  <label className="pb-label" htmlFor="address">
                    Property address <span aria-hidden="true" className="text-red-400">*</span>
                    <input
                      id="address" name="address" type="text"
                      className={`pb-input${errors.address ? " pb-input-error" : ""}`}
                      placeholder="123 Desert View Dr, Scottsdale, AZ 85251" value={form.address}
                      onChange={handleChange} autoComplete="street-address"
                      aria-required="true"
                      aria-describedby={errors.address ? "address-err" : "address-hint"}
                    />
                    {errors.address ? (
                      <span id="address-err" className="pb-error-msg" role="alert">{errors.address}</span>
                    ) : (
                      <span id="address-hint" className="text-xs text-[rgba(178,190,176,0.65)] mt-0.5">We use this to schedule the site visit.</span>
                    )}
                  </label>
                </div>

                <div className="pb-form-row">
                  <div>
                    <label className="pb-label" htmlFor="serviceType">
                      Service interested in
                      <select id="serviceType" name="serviceType" className="pb-input" value={form.serviceType} onChange={handleChange} style={{ cursor: "pointer" }}>
                        <option value="">Select a service…</option>
                        {SERVICE_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </label>
                  </div>
                  <div>
                    <label className="pb-label" htmlFor="timeline">
                      Desired timeline
                      <select id="timeline" name="timeline" className="pb-input" value={form.timeline} onChange={handleChange} style={{ cursor: "pointer" }}>
                        <option value="">Select a timeline…</option>
                        {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="pb-label" htmlFor="additionalInfo">
                    Anything else we should know?
                    <textarea
                      id="additionalInfo" name="additionalInfo"
                      className="pb-input"
                      placeholder="Existing concrete, HOA approval needed, specific materials, rough dimensions, etc."
                      value={form.additionalInfo}
                      onChange={handleChange}
                      rows={3}
                      style={{ resize: "vertical" }}
                    />
                  </label>
                </div>

                {submitError && (
                  <div role="alert" className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
                    Something went wrong. Please try again or call us at{" "}
                    <a href="tel:+19256392446" className="font-bold underline">(925) 639-2446</a>.
                  </div>
                )}

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileTap={{ scale: 0.97 }}
                  className="pb-btn-primary self-start min-w-[200px] mt-1 disabled:opacity-50 disabled:pointer-events-none"
                  aria-label={loading ? "Submitting…" : "Request a free quote"}
                >
                  {loading ? "Submitting…" : "Request a Free Quote →"}
                </motion.button>

                <p className="text-xs text-[rgba(178,190,176,0.65)]">
                  * Required. We&apos;ll call you to schedule your free site visit — no automated spam, ever.
                </p>
              </form>
            )}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
