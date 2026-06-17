import type { Metadata } from "next";
import Link from "next/link";
import ServicesGrid from "@/components/sections/ServicesGrid";
import TrustBar from "@/components/sections/TrustBar";
import FadeUp from "@/components/ui/FadeUp";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Courtwell designs your backyard court and matches you with vetted, licensed builders across Phoenix — for sports courts, patios, pergolas, outdoor kitchens, turf, and pool decks.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page hero — navy gradient matches main hero */}
      <section
        className="pt-28 pb-20"
        aria-labelledby="services-page-heading"
        style={{ background: "radial-gradient(130% 110% at 80% -8%, #2F4A40 0%, #253D35 40%, #1B2C25 100%)" }}
      >
        <div className="max-w-[1160px] mx-auto px-6">
          <FadeUp>
            <div className="max-w-[680px]">
              <div className="pb-eyebrow pb-eyebrow-dark mb-5">
                What we design
              </div>
              <h1
                id="services-page-heading"
                className="font-serif text-[clamp(2rem,5vw,3.6rem)] font-500 tracking-[-0.01em] text-[#F7F4EE] leading-[1.06] mb-5"
              >
                Every backyard court,{" "}
                <em className="text-[#D4845A] not-italic">one trusted match.</em>
              </h1>
              <p className="text-[1.1rem] text-[rgba(206,212,201,0.85)] leading-relaxed mb-8 max-w-[560px]">
                We design your concept and an honest budget, then match you with a vetted,
                licensed builder who handles the build and backs it with their warranty.
              </p>
              <Link href="/quote" className="pb-btn-primary inline-flex">
                Get a Free Quote →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Services grid (light cream) */}
      <ServicesGrid showCta={false} detailed={true} />

      {/* Why one crew matters (light alt) */}
      <section className="py-20 md:py-28 bg-white" aria-labelledby="why-heading">
        <div className="max-w-[1160px] mx-auto px-6">
          <FadeUp>
            <div className="text-center max-w-[640px] mx-auto mb-14">
              <div className="pb-eyebrow justify-center">Why Courtwell</div>
              <h2 id="why-heading" className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-500 tracking-[-0.01em] text-[#253D35] leading-[1.10] mb-4">
                The difference between us and everyone else.
              </h2>
              <p className="text-[#7A7062] text-[1.05rem] leading-relaxed">
                Most outdoor contractors do one thing and refer out the rest. We do it all — which means better coordination, faster timelines, and one warranty to call when anything needs attention.
              </p>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: "🔧",
                title: "Everything in-house",
                desc: "Concrete, framing, turf, fencing, gas, lighting — your matched builder does all of it. One accountable team, no dropped balls mid-project.",
              },
              {
                icon: "📋",
                title: "We handle permits",
                desc: "Permit applications, HOA submissions, inspections — we manage the paperwork so you never have to call a city office.",
              },
              {
                icon: "📅",
                title: "On-time delivery",
                desc: "We give you a realistic timeline and stick to it. Most single-service projects finish in 10–14 business days.",
              },
              {
                icon: "🌡️",
                title: "Built for Arizona",
                desc: "Every material we spec is chosen for 115°F summers, extreme UV, and soil that moves. Not just what looks good in a showroom.",
              },
              {
                icon: "📝",
                title: "Written warranty",
                desc: "Your matched builder backs the surface and workmanship with a written warranty — you know exactly what's covered.",
              },
              {
                icon: "💬",
                title: "One point of contact",
                desc: "You deal with one person start to finish. No getting passed between crews, subs, or sales reps.",
              },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.07}>
                <div className="pb-card flex flex-col gap-3 h-full">
                  <div className="text-2xl" aria-hidden="true">{item.icon}</div>
                  <h3 className="text-base font-bold text-[#1F2E1A]">{item.title}</h3>
                  <p className="text-sm text-[#7A7062] leading-relaxed">{item.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (white) */}
      <TrustBar />

      {/* Final CTA (navy) */}
      <section
        className="py-20"
        aria-label="Call to action"
        style={{ background: "linear-gradient(135deg, #253D35 0%, #1B2C25 100%)" }}
      >
        <div className="max-w-[1160px] mx-auto px-6 text-center">
          <FadeUp>
            <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.5rem)] font-500 tracking-[-0.01em] text-[#F7F4EE] leading-[1.10] mb-4">
              Ready to see what&apos;s possible?
            </h2>
            <p className="text-[rgba(178,190,176,0.85)] text-[1.05rem] leading-relaxed mb-8 max-w-[480px] mx-auto">
              We come to your property, measure everything, and give you a detailed written quote — free, no obligation.
            </p>
            <Link href="/quote" className="pb-btn-primary inline-flex">
              Request Your Free Site Assessment →
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
