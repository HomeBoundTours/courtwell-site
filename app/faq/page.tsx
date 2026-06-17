import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/sections/FAQ";
import FadeUp from "@/components/ui/FadeUp";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Common questions about backyard renovation in Phoenix — costs, timelines, permits, materials, HOA projects, and more. Answered by Courtwell",
};

export default function FAQPage() {
  return (
    <>
      {/* Page hero */}
      <section
        className="pt-28 pb-16"
        aria-labelledby="faq-page-heading"
        style={{ background: "radial-gradient(130% 110% at 80% -8%, #2F4A40 0%, #253D35 40%, #1B2C25 100%)" }}
      >
        <div className="max-w-[1160px] mx-auto px-6">
          <FadeUp>
            <div className="max-w-[620px]">
              <div className="pb-eyebrow pb-eyebrow-dark mb-5">FAQ</div>
              <h1
                id="faq-page-heading"
                className="font-serif text-[clamp(2rem,5vw,3.6rem)] font-500 tracking-[-0.01em] text-[#F7F4EE] leading-[1.06] mb-5"
              >
                Questions, answered.
              </h1>
              <p className="text-[1.1rem] text-[rgba(206,212,201,0.85)] leading-relaxed max-w-[520px]">
                Everything you want to know before starting a backyard renovation.
                If your question isn&apos;t here, just reach out — we answer every inquiry directly.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FAQ accordion (cream) */}
      <FAQ />

      {/* CTA (navy) */}
      <section
        className="py-20"
        aria-label="Call to action"
        style={{ background: "linear-gradient(135deg, #253D35 0%, #1B2C25 100%)" }}
      >
        <div className="max-w-[1160px] mx-auto px-6 text-center">
          <FadeUp>
            <p className="text-[rgba(178,190,176,0.70)] text-[1.05rem] leading-relaxed mb-3">Still have questions?</p>
            <h2 className="font-serif text-[clamp(1.5rem,3vw,2rem)] font-500 text-[#F7F4EE] mb-6">
              We&apos;re happy to talk through your project — no pressure.
            </h2>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/quote" className="pb-btn-primary inline-flex">
                Request a Free Quote →
              </Link>
              <Link href="/process" className="pb-btn-ghost inline-flex">
                See How We Work
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
