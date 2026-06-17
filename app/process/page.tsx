import type { Metadata } from "next";
import Link from "next/link";
import FadeUp from "@/components/ui/FadeUp";
import SectionHeader from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "See how Courtwell takes your backyard from bare ground to finished project — every step, handled in-house with full transparency.",
};

const STEPS = [
  {
    num: "01",
    title: "Free Site Assessment & Consultation",
    desc: "We come to your property, measure every inch, evaluate grading, drainage, soil conditions, and existing structures. You'll have a detailed written quote within 48 hours — no vague ballparks, no pressure.",
    detail: "Typically 60–90 min · free, no obligation",
  },
  {
    num: "02",
    title: "Design & Material Selection",
    desc: "Choose your services, surfaces, finishes, colors, and add-ons. We walk you through every material with real samples and give you a clear picture of what your finished backyard will look like.",
    detail: "3D mockups available · full material samples",
  },
  {
    num: "03",
    title: "Permits & HOA Coordination",
    desc: "We handle permit applications, city submissions, and HOA approval processes in full. You don't make a single call to a government office. We track approvals and keep you updated.",
    detail: "All permits in-house · HOA approval management",
  },
  {
    num: "04",
    title: "Site Prep & Installation",
    desc: "Your matched builder handles demolition, grading, base prep, pours, framing, and all trade work in the correct sequence — one accountable team, no handoffs, no gaps.",
    detail: "Single crew · daily site cleanup",
  },
  {
    num: "05",
    title: "Finishing & Handover",
    desc: "Your builder completes final surface work, line painting, lighting, and trim-out. We stay involved through the walkthrough, and your builder provides the written warranty.",
    detail: "builder's written warranty · owner walkthrough",
  },
];

const TIMELINES = [
  { service: "Sports Court (single)", time: "10–14 business days" },
  { service: "Concrete Patio", time: "7–12 business days" },
  { service: "Pergola or Shade Structure", time: "5–10 business days" },
  { service: "Outdoor Kitchen", time: "10–18 business days" },
  { service: "Artificial Turf", time: "3–7 business days" },
  { service: "Pool Deck Resurfacing", time: "5–10 business days" },
  { service: "Full Backyard (multiple services)", time: "3–6 weeks" },
];

export default function ProcessPage() {
  return (
    <>
      {/* Page hero */}
      <section
        className="pt-28 pb-20"
        aria-labelledby="process-page-heading"
        style={{ background: "radial-gradient(130% 110% at 80% -8%, #2F4A40 0%, #253D35 40%, #1B2C25 100%)" }}
      >
        <div className="max-w-[1160px] mx-auto px-6">
          <FadeUp>
            <div className="max-w-[680px]">
              <div className="pb-eyebrow pb-eyebrow-dark mb-5">How it works</div>
              <h1
                id="process-page-heading"
                className="font-serif text-[clamp(2rem,5vw,3.6rem)] font-500 tracking-[-0.01em] text-[#F7F4EE] leading-[1.06] mb-5"
              >
                From bare backyard{" "}
                <em className="text-[#D4845A] not-italic">to finished project.</em>
              </h1>
              <p className="text-[1.1rem] text-[rgba(206,212,201,0.85)] leading-relaxed mb-8 max-w-[560px]">
                Every step is handled by your matched builder — one accountable team, no relay of information,
                no gaps in communication. Here&apos;s exactly how we work.
              </p>
              <Link href="/quote" className="pb-btn-primary inline-flex">
                Start with a Free Assessment →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 5-step process (cream) */}
      <section className="py-24 bg-[#F5F1EB]" aria-labelledby="steps-heading">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <FadeUp>
              <div className="md:sticky md:top-24">
                <SectionHeader
                  eyebrow="The process"
                  title="Five steps from quote to walkthrough."
                  subtitle="Most clients are surprised how smooth it is when one vetted builder manages every piece."
                  id="steps-heading"
                  dark={false}
                />
                <div className="rounded-2xl bg-white border border-[#E5DDD3] p-5 shadow-sm">
                  <p className="text-sm font-bold text-[#8A461F] mb-1">Average timeline</p>
                  <p className="text-sm text-[#7A7062] leading-relaxed">
                    Most single-service projects wrap in 10–14 business days. Multi-service builds run 3–6 weeks
                    depending on scope. We commit to a timeline at quote time and stick to it.
                  </p>
                </div>
              </div>
            </FadeUp>

            <div className="pb-steps-wrap" role="list" aria-label="Process steps">
              {STEPS.map((step, i) => (
                <FadeUp key={step.num} delay={i * 0.1}>
                  <div className="pb-step-row" role="listitem">
                    <div className="pb-step-left" aria-hidden="true">
                      <div className="pb-step-num">{step.num}</div>
                      {i < STEPS.length - 1 && <div className="pb-step-line" />}
                    </div>
                    <div className="pb-step-content">
                      <h3 className="text-[1.05rem] font-bold text-[#1F2E1A] mb-1.5">{step.title}</h3>
                      <p className="text-[15px] text-[#7A7062] leading-relaxed mb-2">{step.desc}</p>
                      <span className="text-[11px] font-semibold text-[#8A461F] uppercase tracking-wide">{step.detail}</span>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline reference (white) */}
      <section className="py-20 md:py-28 bg-white" aria-labelledby="timeline-heading">
        <div className="max-w-[1160px] mx-auto px-6">
          <FadeUp>
            <div className="text-center max-w-[560px] mx-auto mb-12">
              <div className="pb-eyebrow justify-center">Typical timelines</div>
              <h2 id="timeline-heading" className="font-serif text-[clamp(1.75rem,3.5vw,2.4rem)] font-500 tracking-[-0.01em] text-[#253D35] leading-[1.10] mb-4">
                How long does each service take?
              </h2>
              <p className="text-[#7A7062] text-[1.05rem] leading-relaxed">
                These are typical install windows from start of site work to finished handover. Weather, permit timing, and custom scope can affect exact dates.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="max-w-[620px] mx-auto divide-y divide-[#E5DDD3] border border-[#E5DDD3] rounded-2xl overflow-hidden bg-white">
              {TIMELINES.map((row) => (
                <div key={row.service} className="flex items-center justify-between gap-4 px-6 py-4">
                  <span className="text-[15px] text-[#1F2E1A]">{row.service}</span>
                  <span className="text-sm font-bold text-[#8A461F] flex-shrink-0">{row.time}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CTA (navy) */}
      <section
        className="py-20"
        aria-label="Call to action"
        style={{ background: "linear-gradient(135deg, #253D35 0%, #1B2C25 100%)" }}
      >
        <div className="max-w-[1160px] mx-auto px-6 text-center">
          <FadeUp>
            <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-500 tracking-[-0.01em] text-[#F7F4EE] leading-[1.10] mb-4">
              Ready to get started?
            </h2>
            <p className="text-[rgba(178,190,176,0.85)] text-[1.05rem] leading-relaxed mb-8 max-w-[480px] mx-auto">
              Step one is a free site visit. We come to you, measure everything, and build you a detailed quote.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/quote" className="pb-btn-primary inline-flex">
                Request a Free Quote →
              </Link>
              <Link href="/services" className="pb-btn-ghost inline-flex">
                See All Services
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
