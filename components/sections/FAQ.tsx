"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const FAQS = [
  {
    q: "How much does a backyard renovation cost in Phoenix?",
    a: "Every project is different — the services you choose, your yard size, existing concrete, and site conditions all affect the price. Instead of guessing, we do a free on-site assessment and give you a detailed written quote within 48 hours. Most clients tell us our quote was more complete and more competitive than anyone else they talked to.",
  },
  {
    q: "How long does a typical project take?",
    a: "A single-service project (one court, patio, or pergola) usually takes 10–14 business days from the start of site work. Larger multi-service renovations may take 3–5 weeks. We give you a clear timeline during the quote visit and stick to it.",
  },
  {
    q: "Do I need a permit for a patio, pergola, or court?",
    a: "It depends on the scope and your city. Attached structures, permanent concrete work, and sports courts generally require permits in the Phoenix metro. Your matched builder handles the entire permit application and HOA submission as part of their scope — you don't have to chase the city.",
  },
  {
    q: "Will the materials hold up in Arizona's summer heat?",
    a: "Yes — everything we spec is chosen for desert climates. Court surfaces are UV-stabilized acrylic rated for 115°F+. Turf is heat-resistant and cool-touch. Concrete gets the right mix and curing for Arizona soil. Your matched builder backs the work with a written warranty.",
  },
  {
    q: "Do you build it, or do I hire a contractor?",
    a: "We design your court and match you with one vetted, independently licensed builder who handles it all — site prep, concrete, surface, fencing, lighting, and permits — and contracts directly with you. We stay your advocate from concept to kickoff, so you're never juggling contractors.",
  },
  {
    q: "Can I fit a pickleball court in my backyard?",
    a: "A regulation pickleball court is 20×44 ft, but you want at least 30×64 ft of clear space for out-of-bounds play and fence clearance. Many Phoenix backyards can accommodate this. If your space is tighter, we can design a modified or practice layout. The site assessment tells you exactly what fits.",
  },
  {
    q: "Do you work with HOAs and community associations?",
    a: "Absolutely. HOA and community projects are a significant part of our business. We have experience navigating approval processes, working with community managers, and coordinating multi-space installations — from 2-court complexes to full amenity builds.",
  },
  {
    q: "What areas of Phoenix do you serve?",
    a: "We serve the entire Phoenix metro — Scottsdale, Mesa, Chandler, Gilbert, Tempe, Glendale, Peoria, Surprise, Queen Creek, and surrounding communities. If you're in Maricopa County, we likely cover your area. Submit a quote request and we'll confirm.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${index}`;

  return (
    <div className="border-b border-[#E5DDD3] first:border-t first:border-[#E5DDD3]">
      <button
        className="w-full flex items-center justify-between gap-4 py-5 text-left bg-transparent border-none cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8622C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1EB] rounded-lg"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-[15.5px] font-semibold text-[#1F2E1A] group-hover:text-[#8A461F] transition-colors leading-snug">
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          className="flex-shrink-0 w-7 h-7 rounded-full bg-[#EFE9DF] border border-[#D8CFC0] group-hover:bg-[rgba(184,98,44,0.18)] flex items-center justify-center transition-colors"
          aria-hidden="true"
        >
          <svg className="w-3.5 h-3.5 text-[#8A461F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="pb-5 text-[15px] text-[#7A7062] leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section
      className="py-24 bg-[#F5F1EB]"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left sticky */}
          <FadeUp>
            <div className="md:sticky md:top-24">
              <SectionHeader
                eyebrow="FAQ"
                title="Common questions about backyard renovation"
                subtitle="Have a question that's not here? Reach out and we'll answer it directly — no sales pressure, no runaround."
                id="faq-heading"
                dark={false}
              />
              <div className="rounded-2xl bg-white border border-[#E5DDD3] p-5 shadow-sm">
                <p className="text-sm font-bold text-[#8A461F] mb-1">Serving all of Phoenix metro</p>
                <p className="text-sm text-[#7A7062] leading-relaxed">
                  Scottsdale · Mesa · Chandler · Gilbert · Tempe · Glendale · Peoria · Surprise · Queen Creek
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Right accordion */}
          <FadeUp delay={0.1}>
            <dl>
              {FAQS.map((faqItem, i) => (
                <FAQItem key={faqItem.q} q={faqItem.q} a={faqItem.a} index={i} />
              ))}
            </dl>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
