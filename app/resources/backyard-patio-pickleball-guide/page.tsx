import type { Metadata } from "next";
import Link from "next/link";
import ResourcesHeader from "@/components/ResourcesHeader";
import PrestigeFooter from "@/components/PrestigeFooter";
import GuideLeadForm from "./GuideLeadForm";
import GuideCTAForm from "./GuideCTAForm";
import { PHONE_DISPLAY, PHONE_NUMBER } from "@/constants";

export const metadata: Metadata = {
  title: "Backyard Pickleball Court Planning Guide | Phoenix AZ",
  description:
    "Planning a backyard pickleball court in Phoenix? Dimensions, cost estimates, surface options, drainage, HOA rules, and installation timelines — built for Arizona conditions.",
  alternates: {
    canonical: "https://courtwell.com/resources/backyard-patio-pickleball-guide",
  },
  openGraph: {
    title: "Backyard Pickleball Court & Patio Planning Guide | Phoenix AZ",
    description:
      "Everything you need to plan a backyard court in Phoenix — dimensions, costs, surfaces, permits, and how to avoid the most expensive mistakes.",
    url: "https://courtwell.com/resources/backyard-patio-pickleball-guide",
    siteName: "Courtwell",
    type: "article",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are the dimensions of a backyard pickleball court?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A standard pickleball court is 20 ft × 44 ft. Including recommended buffer zones, you need a minimum footprint of 30 ft × 60 ft. Most residential backyards can fit a single court if the total yard is at least 50 ft × 70 ft.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a backyard pickleball court cost in Phoenix AZ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In Phoenix, a complete pickleball court with concrete base, sport surface, and fencing typically costs $20,700–$36,800. Lighting adds $4,600–$10,350. Site prep and drainage can add $2,300–$6,900. These are estimates — get a written quote for your specific yard.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a permit for a backyard pickleball court in Arizona?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. In most Arizona municipalities a concrete slab requires a building permit. Lighting needs a separate electrical permit. Fence permits vary by city and height. Your contractor should pull and manage all permits — if they say you don't need them, that's a red flag.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to build a pickleball court?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Active construction takes 10–14 days for a standard court. Total timeline from quote to completion is usually 6–12 weeks, accounting for permitting (2–4 weeks) and HOA approval if applicable (2–8 weeks).",
      },
    },
    {
      "@type": "Question",
      name: "What surface is best for an outdoor pickleball court in Arizona?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cushioned acrylic over a concrete base is the best everyday option for Arizona — it handles UV, heat, and daily play. Modular sport tile is excellent for heat tolerance and low maintenance. Both require a properly graded concrete base.",
      },
    },
    {
      "@type": "Question",
      name: "Can I put a pickleball court in my HOA neighborhood?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most Phoenix-area HOAs allow backyard sport courts, but approval isn't guaranteed. Check your CC&Rs before spending money on design. Submit a formal application with a site plan and material specs. Plan for 2–8 weeks of review time and get everything in writing.",
      },
    },
    {
      "@type": "Question",
      name: "How much space do I need for a backyard pickleball court?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A single pickleball court needs a minimum 30×60 ft footprint with buffer zones. Two courts side by side need 50×64 ft minimum. For a court plus patio and seating, a 60×80 ft backyard is workable. Measure and stake your space before getting quotes.",
      },
    },
    {
      "@type": "Question",
      name: "How long does a pickleball court surface last?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A quality acrylic surface in Phoenix lasts 8–12 years before resurfacing. Modular sport tile lasts 15–20+ years. A properly poured and drained concrete base should last 20–30 years. Budget $2,875–$5,750 for resurfacing when the time comes.",
      },
    },
    {
      "@type": "Question",
      name: "Is a pickleball court a good investment for my Phoenix home?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Phoenix-area appraisers typically value a quality backyard sport court at $11,500–$34,500 in added home value, depending on neighborhood and build quality. The combination of ROI and daily use makes it one of the better backyard investments in this market.",
      },
    },
    {
      "@type": "Question",
      name: "What is the best orientation for a pickleball court?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "East-west orientation keeps the sun to players' sides during morning and afternoon play. North-south puts the sun directly behind one team. If your yard requires north-south, a shade structure or lighting setup helps compensate.",
      },
    },
    {
      "@type": "Question",
      name: "Does a backyard pickleball court add value to my home?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, in the Phoenix market. A professionally installed sport court with fencing, quality surface, and clean design typically adds $11,500–$34,500 in appraised value. The amount varies by neighborhood, court type, and installation quality.",
      },
    },
    {
      "@type": "Question",
      name: "How much does a multi-sport court cost in Phoenix?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A combined pickleball and basketball multi-sport court in Phoenix typically costs $28,750–$51,750 installed. The primary cost driver is the footprint size and whether you're adding fencing, lighting, and custom line striping for multiple sports.",
      },
    },
  ],
};

const CHECKLIST = [
  "Measure available space — minimum 30×60 ft for a single pickleball court",
  "Pull your HOA's CC&Rs and Architectural Guidelines before anything else",
  "Verify setback requirements with your city or county",
  "Get a grading assessment — drainage is non-negotiable in monsoon season",
  "Choose surface type: acrylic, cushioned acrylic, or modular sport tile",
  "Decide on fence height and material (4 ft minimum, 6–10 ft recommended)",
  "Plan lighting orientation to reduce glare — east-west alignment preferred",
  "Budget for electrical conduit even if you're not adding lights immediately",
  "Ask about subsurface drainage options in your contractor quote",
  "Get permits included in your contractor bid — never skip this",
  "Request separate warranties for the base and the surface coating",
  "Set aside 10–15% contingency for site surprises",
];

const INTERNAL_LINKS = [
  { anchor: "Backyard Patio Installation in Phoenix", desc: "Concrete, pavers, and hardscape design for outdoor living spaces.", slug: "/patio-installation" },
  { anchor: "Pergola & Shade Structure Installation", desc: "Alumawood, wood, and steel pergolas engineered for Arizona summers.", slug: "/shade-structures" },
  { anchor: "Outdoor & Court Lighting Installation", desc: "Landscape, court, and ambient lighting design for backyard spaces.", slug: "/outdoor-lighting" },
  { anchor: "Artificial Turf & Desert Landscaping", desc: "Low-maintenance turf and drought-tolerant landscape design.", slug: "/turf-landscaping" },
  { anchor: "Outdoor Kitchen & BBQ Installation", desc: "Built-in grills, countertops, and outdoor cooking spaces.", slug: "/outdoor-kitchens" },
  { anchor: "Yard Grading & Drainage Solutions", desc: "French drains, regrading, and storm drainage for Arizona yards.", slug: "/drainage-grading" },
  { anchor: "Sport Court & Pickleball Installation", desc: "Court design + matched licensed builder: concrete base, surface coating, fencing.", slug: "/pickleball-courts" },
  { anchor: "Privacy Fencing & Screen Installation", desc: "Block walls, vinyl fencing, and privacy screens.", slug: "/privacy-fencing" },
  { anchor: "Fire Pit & Fire Feature Installation", desc: "Gas fire pits, fire tables, and fire bowl installations.", slug: "/fire-features" },
  { anchor: "Seating Walls & Hardscape Design", desc: "Concrete and stone seating walls, steps, and decorative borders.", slug: "/seating-walls-hardscape" },
];

const FAQS = [
  {
    q: "What are the dimensions of a backyard pickleball court?",
    a: "A standard pickleball court is 20 ft × 44 ft. With recommended buffer zones, you need a minimum 30 ft × 60 ft footprint. Most Phoenix-area backyards can fit a single court if the total yard is at least 50 ft × 70 ft. Stake it out before you do anything else.",
  },
  {
    q: "How much does a backyard pickleball court cost in Phoenix AZ?",
    a: "A complete court with concrete base, sport surface coating, and fencing typically runs $20,700–$36,800. Add $4,600–$10,350 for lighting. Site prep and drainage add $2,300–$6,900 depending on your yard. These are market estimates — get a written quote for your specific site.",
  },
  {
    q: "Do I need a permit for a pickleball court in Arizona?",
    a: "Yes. A concrete slab of any size requires a building permit in most Arizona municipalities. Electrical for lighting needs a separate permit. Fence permits vary by city and height. Your contractor should pull and manage all permits as part of the scope. If they say you don't need permits, walk away.",
  },
  {
    q: "How long does it take to build a pickleball court?",
    a: "Active construction is 10–14 days for a standard court. Total project timeline from initial quote to completion is usually 6–12 weeks — permitting takes 2–4 weeks and HOA approval (if required) takes 2–8 weeks. Start the HOA process as early as possible.",
  },
  {
    q: "What surface is best for a pickleball court in Arizona?",
    a: "Cushioned acrylic over concrete is the best everyday option — it handles UV exposure, heat, and regular play well. Modular sport tile is excellent for heat tolerance and low maintenance. Both require a properly graded concrete base. Don't use surfaces not rated for high UV and heat cycling.",
  },
  {
    q: "Can I build a pickleball court in an HOA neighborhood?",
    a: "Most Phoenix-area HOAs allow backyard sport courts, but it's not automatic. Pull your CC&Rs and Architectural Guidelines before spending any money. Submit a formal application with a site plan, material specs, and contractor info. Allow 2–8 weeks for review and get all approvals in writing.",
  },
  {
    q: "How much space do I need for a backyard pickleball court?",
    a: "Single court: 30×60 ft minimum. Two courts side by side: 50×64 ft minimum. Court plus patio and seating: 60×80 ft is workable for most configurations. Stake out the footprint in your yard before you get quotes — it clarifies everything.",
  },
  {
    q: "How long does a pickleball court surface last?",
    a: "A quality acrylic surface in Phoenix lasts 8–12 years before resurfacing. Modular sport tile lasts 15–20+ years. A properly poured and drained concrete base should last 20–30 years. Budget $2,875–$5,750 for resurfacing when the time comes.",
  },
  {
    q: "Is a pickleball court worth the investment in Phoenix?",
    a: "Yes. Phoenix-area appraisers typically value a quality backyard sport court at $11,500–$34,500 in added home value, depending on neighborhood and build quality. You also get a court you can use every day — the lifestyle value compounds over time.",
  },
  {
    q: "What orientation is best for a pickleball court?",
    a: "East-west orientation keeps the sun to players' sides during morning and afternoon play. North-south puts the sun directly behind one team. If your yard only works north-south, a good shade structure on the south end makes a significant difference.",
  },
  {
    q: "How do I deal with neighbor noise concerns?",
    a: "The pop of paddle on ball is distinct but attenuates quickly with distance. If your neighbor's nearest window is 50+ ft from your court, most people won't find it intrusive. Wind-screen fabric on chain link fencing reduces perceived noise. Avoid playing before 7 AM or after 9 PM. Talk to your neighbors before you build.",
  },
  {
    q: "What's the biggest mistake people make when building a backyard court?",
    a: "Skipping drainage assessment. If your yard retains water, a flat court will too. Fix drainage before you pour or you'll be resurfacing within five years. The second biggest mistake is using a general concrete contractor who hasn't built courts before — the slope tolerances and cure requirements are specific.",
  },
];

/* ─────────────────────────────────────────────────────────────────────────
   Reusable separator components
───────────────────────────────────────────────────────────────────────── */
function DarkSep() {
  return <div className="guide-sep" aria-hidden="true" />;
}

function LightSep() {
  return <div className="guide-sep-light" aria-hidden="true" />;
}

function SectionLabelStrip({ label }: { label: string }) {
  return (
    <div className="guide-section-label-strip" aria-hidden="true">
      <span className="w-4 h-px bg-[#B8622C]/40 flex-shrink-0" />
      <span>{label}</span>
      <span className="flex-1 h-px bg-[#B8622C]/10" />
    </div>
  );
}

export default function BackyardPickleballGuidePage() {
  return (
    <div className="min-h-screen bg-[#16211C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <ResourcesHeader />

      <main>

        {/* ══════════════════════════════════════════════════════════════
            SECTION A — Above the fold: hero + short lead form
        ══════════════════════════════════════════════════════════════ */}
        <section className="pt-32 pb-20 md:pt-40 md:pb-28 bg-[#16211C] relative overflow-hidden" aria-labelledby="guide-h1">
          <div
            className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
            style={{ background: "radial-gradient(ellipse, rgba(184,98,44,0.10) 0%, transparent 70%)", filter: "blur(60px)" }}
            aria-hidden="true"
          />
          <div
            className="absolute top-0 inset-x-0 h-px pointer-events-none"
            style={{ background: "linear-gradient(to right, transparent 10%, rgba(184,98,44,0.25) 50%, transparent 90%)" }}
            aria-hidden="true"
          />

          <div className="max-w-[1160px] mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-start">

              {/* Left: copy */}
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase rounded-full px-3.5 py-1.5 mb-6 bg-white/10 text-[#E0A07E] border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4845A] animate-pulse-pb" aria-hidden="true" />
                  Free planning guide · Phoenix AZ
                </div>

                <h1
                  id="guide-h1"
                  className="text-[clamp(2rem,4.5vw,3.2rem)] font-black tracking-[-0.04em] leading-[1.06] text-white mb-5"
                >
                  How to Plan a Backyard Pickleball Court in Phoenix
                  <span
                    className="block"
                    style={{
                      background: "linear-gradient(130deg, #B8622C 0%, #D4845A 60%, #E8B896 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    (The Complete Guide)
                  </span>
                </h1>

                <p className="text-[1.05rem] text-slate-300 leading-relaxed mb-4">
                  Building a court in Phoenix isn&apos;t like building one in a milder climate. The heat,
                  UV, and soil conditions here will punish a cheap installation within two seasons. This
                  guide covers what actually matters — dimensions, surfaces, drainage, costs, and the
                  planning mistakes that cost homeowners the most money.
                </p>

                <ul className="space-y-2.5 mb-8">
                  {[
                    "Exact space requirements for pickleball, tennis, and multi-sport setups",
                    "Realistic Phoenix-area cost estimates for materials, installation, and add-ons",
                    "A checklist for HOA rules and permits before you spend a dollar",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-5 h-5 mt-0.5 rounded-full bg-[#B8622C]/12 border border-[#B8622C]/22 flex items-center justify-center text-[#D4845A] text-[10px] font-black" aria-hidden="true">✓</span>
                      <span className="text-[15px] text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 mb-8">
                  <Link
                    href="#get-a-plan"
                    className="inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-bold px-7 py-3 bg-[#B8622C] text-white shadow-[0_8px_24px_rgba(184,98,44,0.25)] hover:bg-[#8A461F] transition-all"
                  >
                    Get a Free Site Quote →
                  </Link>
                  <a
                    href={PHONE_NUMBER}
                    className="inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-semibold px-7 py-3 bg-white/[0.06] text-white border border-white/15 hover:bg-white/10 transition-all"
                  >
                    Call {PHONE_DISPLAY}
                  </a>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                  {["200+ courts built in AZ", "Free site visit included", "Licensed & insured"].map((t, i) => (
                    <span key={t} className="flex items-center gap-2">
                      {i > 0 && <span className="w-1 h-1 rounded-full bg-slate-700" aria-hidden="true" />}
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: short lead form */}
              <div>
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#B8622C] mb-3">
                  Skip the reading — get your quote
                </p>
                <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                  Fill this out and we&apos;ll schedule a free site visit. We measure, assess, and give
                  you a detailed written quote — typically within 48 hours of the visit.
                </p>
                <GuideLeadForm />
              </div>
            </div>
          </div>
        </section>

        <SectionLabelStrip label="Quick summary &amp; pre-build checklist" />

        {/* ══════════════════════════════════════════════════════════════
            SECTION B — TL;DR + Checklist
        ══════════════════════════════════════════════════════════════ */}
        <section className="py-16 bg-[#16211C]" aria-label="Quick summary">
          <div className="max-w-[900px] mx-auto px-6">

            <div className="rounded-2xl border border-[#B8622C]/20 bg-[#B8622C]/[0.05] p-6 md:p-8 mb-10">
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#D4845A] mb-3">TL;DR</p>
              <p className="text-[1.05rem] text-slate-200 leading-relaxed">
                A standard pickleball court needs a <strong className="text-white">30×60 ft minimum footprint</strong> (the
                playing surface is 20×44 ft). In Phoenix, budget <strong className="text-white">$20,700–$36,800</strong> for a
                complete installation with fencing — more if you add lighting. Permits are required.
                HOA approval can take 2–8 weeks. Plan for 10–14 days of active construction.
                The biggest cost driver isn&apos;t the surface — <strong className="text-white">it&apos;s site prep</strong>.
              </p>
            </div>

            <h2 className="text-xl font-bold text-white mb-5">Pre-Build Checklist</h2>
            <ul className="space-y-3" role="list">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 mt-0.5 rounded border border-[#B8622C]/40 bg-[#B8622C]/10 flex items-center justify-center" aria-hidden="true">
                    <span className="w-2 h-2 rounded-sm bg-[#B8622C]/50" />
                  </span>
                  <span className="text-[15px] text-slate-300 leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SectionLabelStrip label="The complete planning guide — 9 chapters" />

        {/* ══════════════════════════════════════════════════════════════
            SECTION C — Full Long-Form Guide
        ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-[#F5F1EB]" aria-labelledby="guide-heading">
          <div className="max-w-[820px] mx-auto px-6">
            <div className="prose-guide">

              {/* ── Chapter 1 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">1</span>
                <h2 id="patio-fundamentals" className="guide-chapter-title">Patio &amp; Base Fundamentals You Can&apos;t Skip</h2>
              </div>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-4">
                Most people planning a backyard court underestimate how much the base design affects
                everything downstream. A cheap or improperly graded slab is the single most expensive
                mistake in court construction — you can resurface a bad surface coating, but you
                can&apos;t easily fix a bad slab without tearing it out.
              </p>

              <h3 className="text-[1.05rem] font-bold text-gray-800 mt-6 mb-2 flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#D4845A] flex-shrink-0" />
                Layout and Orientation
              </h3>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-3">
                If you&apos;re combining a patio and a court, orient the court first — it&apos;s the largest
                fixed element. For pickleball, <strong>east-west orientation reduces afternoon glare</strong>.
                Leave at least 8–10 ft of clearance on each end and 5–7 ft on each side for safe
                recreational play.
              </p>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-5">
                A 12×16 ft covered patio adjacent to the court gives you room for seating without
                crowding the playing zone. Orient shade structures to block the 2–4 PM western sun —
                that&apos;s the angle that matters most in Phoenix summers.
              </p>

              <h3 className="text-[1.05rem] font-bold text-gray-800 mt-6 mb-2 flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#D4845A] flex-shrink-0" />
                Drainage
              </h3>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-3">
                Arizona doesn&apos;t get a lot of rain, but monsoon season (June–September) can drop an
                inch in 20 minutes. If your yard retains water, a flat court becomes a pool.
              </p>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-5">
                Your concrete base needs to slope at least 1% away from structures — about 1/8 inch
                per foot. In low-lying yards or yards with clay soil, you may need French drains or
                dry wells. <strong>Budget $1,725–$4,600 for drainage work</strong> if your yard needs it.
                Skipping this assessment is the single most expensive mistake I see.
              </p>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th>Material</th>
                      <th>Typical Use</th>
                      <th>Est. Cost (Phoenix)</th>
                      <th>Longevity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Broom-finish concrete", "Court base, patios", "$7–$12/sq ft", "20–30 years"],
                      ["Stamped/decorative concrete", "Patio surround", "$14–$21/sq ft", "15–25 years"],
                      ["Concrete pavers", "Patio, pathways", "$16–$25/sq ft", "20–30 years"],
                      ["Decomposed granite", "Pathways, borders", "$3.50–$7/sq ft", "Ongoing maintenance"],
                    ].map(([mat, use, cost, life]) => (
                      <tr key={mat}>
                        <td className="font-medium">{mat}</td>
                        <td className="td-note">{use}</td>
                        <td className="td-cost">{cost}</td>
                        <td className="td-note">{life}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={4}>Estimates for Phoenix-area material and labor. Site conditions vary. Get a written quote for your project.</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <LightSep />

              {/* ── Chapter 2 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">2</span>
                <h2 className="guide-chapter-title">Pickleball Court Dimensions &amp; Space Planning</h2>
              </div>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-5">
                Pickleball courts are smaller than most people think — about the size of a large two-car
                garage. That&apos;s part of why they work so well for residential properties.
              </p>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th>Configuration</th>
                      <th>Playing Surface</th>
                      <th>Min. Footprint w/ Buffers</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Single pickleball court", "20×44 ft", "30×60 ft"],
                      ["Two pickleball courts (side by side)", "40×44 ft", "50×64 ft"],
                      ["Tennis court (full)", "36×78 ft", "60×120 ft"],
                      ["Half basketball court", "30×25 ft", "35×30 ft"],
                      ["Multi-sport (pickleball + basketball)", "~40×60 ft", "~50×70 ft"],
                    ].map(([config, surface, footprint]) => (
                      <tr key={config}>
                        <td className="font-medium">{config}</td>
                        <td className="td-note">{surface}</td>
                        <td className="td-cost">{footprint}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="guide-do-dont">
                <div className="guide-do">
                  <p className="guide-do-label">Do this</p>
                  <p>Measure your yard and mark the footprint with stakes before getting quotes. Contractors will appreciate it and you&apos;ll have a clear picture of what fits before anyone digs.</p>
                </div>
                <div className="guide-dont">
                  <p className="guide-dont-label">Don&apos;t do this</p>
                  <p>Assume your lot can fit a tennis court. Most residential Phoenix lots can&apos;t without major site work, and full tennis courts start around $46,000–$80,500 here.</p>
                </div>
              </div>

              <h3 className="text-[1.05rem] font-bold text-gray-800 mt-6 mb-3 flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#D4845A] flex-shrink-0" />
                Surface Options
              </h3>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-4">
                This is where quality separates a court that lasts from one that doesn&apos;t.
              </p>
              <div className="space-y-4 mb-5">
                {[
                  {
                    title: "Acrylic Sport Surface",
                    body: "Applied over a cured concrete base. Industry standard. Premium coatings handle Phoenix UV well — budget coatings fade and chip in 3–4 years. Good installs with quality coatings last 8–12 years. Cost over base: $3,450–$8,050.",
                  },
                  {
                    title: "Cushioned Acrylic",
                    body: "Same as acrylic but with a rubberized layer underneath. Easier on joints, preferred for daily play. Adds $1,725–$3,450 over standard acrylic. Recommended for backyard courts you plan to use frequently.",
                  },
                  {
                    title: "Modular Sport Tile",
                    body: "Interlocking polypropylene tiles placed over concrete. Easier to repair, handles thermal expansion better, and lasts 15–20+ years. Higher upfront cost ($9–$16/sq ft for tile alone) but lower long-term maintenance. Worth considering in Phoenix specifically because the tiles flex with heat.",
                  },
                ].map((opt) => (
                  <div key={opt.title} className="border-l-[3px] border-[#D4845A] pl-4 py-1">
                    <p className="font-bold text-gray-800 mb-1">{opt.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{opt.body}</p>
                  </div>
                ))}
              </div>

              <div className="guide-rec">
                <p className="guide-rec-label">What I&apos;d recommend</p>
                <p>For a Phoenix backyard court you plan to use daily, <strong>cushioned acrylic is the best value</strong>. Modular tile is worth the premium if you want low maintenance and don&apos;t mind the higher upfront cost.</p>
              </div>

              <LightSep />

              {/* ── Chapter 3 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">3</span>
                <h2 className="guide-chapter-title">Planning a Multi-Use Backyard Layout</h2>
              </div>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-4">
                If you&apos;re combining a court with a patio, seating, and pathways, layout sequence matters.
              </p>

              <div className="space-y-3 mb-6">
                {[
                  ["Court first", "Largest fixed element. Orient it, then build everything else around it."],
                  ["Shade and seating", "A covered patio or pergola on the north or east side gives shade without blocking play."],
                  ["Pathways", "At minimum, a 4 ft wide concrete path from the back door to the court."],
                  ["Lighting zones", "Court lights are functional; patio lights are ambient. Put them on separate circuits."],
                  ["Landscaping buffers", "Desert gravel + drought-tolerant plants along fence lines add visual depth without maintenance burden."],
                ].map(([label, desc], i) => (
                  <div key={label} className="flex gap-3 py-2 border-b border-gray-100 last:border-0">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#F6E3D6] text-[#6E3717] text-xs font-black flex items-center justify-center">{i + 1}</span>
                    <div>
                      <span className="font-bold text-gray-800">{label} — </span>
                      <span className="text-[15px] text-gray-600">{desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th colSpan={3}>Example Layout — 75×80 ft Yard</th>
                    </tr>
                    <tr>
                      <th>Zone</th>
                      <th>Size</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Pickleball court", "30×60 ft", "Oriented east-west"],
                      ["Covered patio", "16×20 ft", "North side of court, shade structure"],
                      ["Main pathway", "4 ft wide", "Connects house to court"],
                      ["Landscaping buffer", "3–5 ft per side", "Gravel + drought-tolerant plants"],
                      ["Flexible open yard", "Remaining", "Play area, lawn, future use"],
                    ].map(([zone, size, note]) => (
                      <tr key={zone}>
                        <td className="font-medium">{zone}</td>
                        <td className="td-cost">{size}</td>
                        <td className="td-note">{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <LightSep />

              {/* ── Chapter 4 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">4</span>
                <h2 className="guide-chapter-title">Lighting — Functional and Aesthetic</h2>
              </div>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-4">
                Court lighting extends your usable hours by 4–6 per day in Phoenix. Summer evening
                play is how most people actually use their courts. Here&apos;s what to know.
              </p>

              <h3 className="text-[1.05rem] font-bold text-gray-800 mt-5 mb-2 flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#D4845A] flex-shrink-0" />
                Court Lighting
              </h3>
              <ul className="space-y-2 mb-5">
                {[
                  "You need 30–50 foot-candles on the playing surface for recreational play",
                  "Pole height: 18–20 ft for proper coverage without excessive glare",
                  "Typical setup: 4 poles (one per corner) with LED fixtures",
                  "Cost: $4,600–$10,350 installed, including trenching and electrical",
                  "LED handles heat better long-term and costs significantly less to run than metal halide",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[15px] text-gray-600">
                    <span className="text-[#B8622C] mt-1 flex-shrink-0 font-black">·</span>{point}
                  </li>
                ))}
              </ul>

              <div className="guide-do-dont">
                <div className="guide-do">
                  <p className="guide-do-label">Do this</p>
                  <p>Ask your contractor to pre-run conduit during the base pour even if you&apos;re not adding lights yet. It costs $345–$575 extra and saves $1,725–$2,300 on a future lighting retrofit.</p>
                </div>
                <div className="guide-dont">
                  <p className="guide-dont-label">Don&apos;t do this</p>
                  <p>Install residential deck lights and expect them to work for court play. You&apos;ll get shadows, glare, and poor visibility. Court lighting is a completely separate category.</p>
                </div>
              </div>

              <LightSep />

              {/* ── Chapter 5 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">5</span>
                <h2 className="guide-chapter-title">Sound and Neighbor Considerations</h2>
              </div>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-4">
                Pickleball has a reputation for noise — the pop of paddle on ball is distinctive.
                For a backyard court, here&apos;s the practical take.
              </p>
              <ul className="space-y-2 mb-5">
                {[
                  "Distance attenuates the sound quickly. If your neighbor's nearest window is 50+ ft from the court, most people won't find it intrusive.",
                  "Wind-screen fencing (fabric inserts on chain link) reduces perceived noise from outside your yard.",
                  "Avoid playing before 7 AM or after 9 PM — most municipalities have noise ordinances in that range anyway.",
                  "Quiet Bounce or padded netting on fence perimeter reduces impact noise if sound is a genuine concern.",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[15px] text-gray-600">
                    <span className="text-[#B8622C] mt-1 flex-shrink-0 font-black">·</span>{point}
                  </li>
                ))}
              </ul>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-4">
                There&apos;s no structural fix that completely eliminates the sound. Honest communication
                with neighbors before you build goes a long way.
              </p>

              <LightSep />

              {/* ── Chapter 6 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">6</span>
                <h2 className="guide-chapter-title">HOA and Permits</h2>
              </div>
              <p className="text-xs text-gray-400 italic mb-4">
                General guidance only — verify specifics with your city and HOA directly.
              </p>

              <h3 className="text-[1.05rem] font-bold text-gray-800 mb-2 flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#D4845A] flex-shrink-0" />
                HOA Checklist
              </h3>
              <ul className="space-y-2 mb-6">
                {[
                  "Pull CC&Rs and Architectural Guidelines before spending money on design",
                  "Most Phoenix HOAs have rules on: surface colors, fence height and material, lighting spillover, and shade structure materials",
                  "Submit your application with a site plan, material samples, and contractor info",
                  "Budget 2–8 weeks for HOA review and approval",
                  "Get all approvals in writing — verbal board approvals aren't binding",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[15px] text-gray-600">
                    <span className="text-[#B8622C] mt-1 flex-shrink-0 font-black">·</span>{point}
                  </li>
                ))}
              </ul>

              <h3 className="text-[1.05rem] font-bold text-gray-800 mb-2 flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#D4845A] flex-shrink-0" />
                Permits
              </h3>
              <ul className="space-y-2 mb-5">
                {[
                  "A concrete slab of any size typically requires a building permit in Arizona municipalities",
                  "Electrical for lighting requires a separate electrical permit",
                  "Fence permits vary by city and height",
                  "Your contractor should pull and manage permits — if they won't, that's a red flag",
                  "Permit costs in Phoenix metro: typically $345–$1,380 for a standard court project",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[15px] text-gray-600">
                    <span className="text-[#B8622C] mt-1 flex-shrink-0 font-black">·</span>{point}
                  </li>
                ))}
              </ul>

              <div className="guide-dont" style={{ marginBottom: "32px" }}>
                <p className="guide-dont-label">Don&apos;t do this</p>
                <p>Build without permits hoping for forgiveness later. Unpermitted improvements create problems at resale and may require removal at your expense. It&apos;s not worth the risk.</p>
              </div>

              <LightSep />

              {/* ── Chapter 7 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">7</span>
                <h2 className="guide-chapter-title">Planning Mistakes That Cost the Most Money</h2>
              </div>
              <div style={{ marginBottom: "32px" }}>
                {[
                  {
                    title: "Skipping drainage assessment",
                    body: "If your yard retains water, a flat court will too. Fix drainage first or you'll be resurfacing within five years.",
                  },
                  {
                    title: "Undersizing the footprint",
                    body: "A 20×44 ft court with no buffer zones is technically correct but unplayable — balls fly out on every shot. The buffer zones aren't optional.",
                  },
                  {
                    title: "Choosing the cheapest surface coating",
                    body: "In Phoenix UV, budget acrylic fades and chips in 3–4 years. The price difference between cheap and quality coating is $1,725–$3,450. It's always worth paying for quality here.",
                  },
                  {
                    title: "Not pre-running conduit",
                    body: "If there's any chance you'll add lighting later, run conduit during the pour. $345–$575 now saves $1,725–$2,300 later.",
                  },
                  {
                    title: "Waiting on HOA approval",
                    body: "Start the HOA process the day you decide to build. Approval timelines are outside your control — don't let them delay your construction window.",
                  },
                  {
                    title: "Using a general contractor who hasn't built courts",
                    body: "Court construction has specific requirements — slope tolerances, surface prep, coating cure times — that most residential concrete contractors don't know. Use a specialist.",
                  },
                ].map((mistake, i) => (
                  <div key={mistake.title} className="guide-mistake">
                    <span className="guide-mistake-num">{i + 1}</span>
                    <div>
                      <p className="font-bold text-gray-800 mb-1">{mistake.title}</p>
                      <p className="text-[15px] text-gray-600 leading-relaxed">{mistake.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <LightSep />

              {/* ── Chapter 8 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">8</span>
                <h2 className="guide-chapter-title">Maintenance and Longevity</h2>
              </div>
              <p className="text-[1rem] text-gray-600 leading-relaxed mb-5">
                A properly built court in Phoenix should last 15–25 years before any major work is needed.
                The biggest factor is the base — a properly graded and poured slab with adequate drainage
                will last a generation. A thin slab over poorly graded soil will crack. It&apos;s that simple.
              </p>

              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Frequency</th>
                      <th>Est. Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Power wash + surface inspection", "Annual", "DIY or $175–$345"],
                      ["Crack repair (if any)", "As needed", "$230–$920 per crack"],
                      ["Repaint / recoat surface", "Every 6–10 years", "$2,875–$5,750"],
                      ["Net replacement", "Every 3–5 years", "$92–$345"],
                      ["Fence inspection", "Annual", "DIY"],
                      ["LED fixture check", "Annual", "DIY or minimal cost"],
                    ].map(([task, freq, cost]) => (
                      <tr key={task}>
                        <td className="font-medium">{task}</td>
                        <td className="td-note">{freq}</td>
                        <td className="td-cost">{cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <LightSep />

              {/* ── Chapter 9 ── */}
              <div className="guide-chapter-head">
                <span className="guide-chapter-num">9</span>
                <h2 className="guide-chapter-title">Realistic Project Timeline</h2>
              </div>
              <div style={{ marginBottom: "8px" }}>
                {[
                  ["Week 1–2", "Initial consultation, site visit, written quote"],
                  ["Week 2–5", "HOA application submitted and under review (if applicable)"],
                  ["Week 3–6", "Permit application filed and processed"],
                  ["Week 4–8", "Project scheduled once permits and approvals are in hand"],
                  ["Week 6–10", "Active construction: 10–14 days"],
                  ["Week 8–12", "Surface cure time, line striping, net installation, final inspection"],
                ].map(([period, task]) => (
                  <div key={period} className="guide-timeline-row">
                    <span className="guide-timeline-badge">{period}</span>
                    <p className="text-[15px] text-gray-600">{task}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        <SectionLabelStrip label="Backyard upgrade menu — 10 project categories" />

        {/* ══════════════════════════════════════════════════════════════
            SECTION D — Internal Linking Hub
        ══════════════════════════════════════════════════════════════ */}
        <section className="py-16 md:py-20 bg-[#16211C]" aria-labelledby="upgrade-hub-heading">
          <div className="max-w-[1160px] mx-auto px-6">
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#B8622C] mb-3 text-center">
              Full Backyard Upgrade Menu
            </p>
            <h2
              id="upgrade-hub-heading"
              className="text-[clamp(1.5rem,3vw,2rem)] font-black tracking-tight text-white text-center mb-2"
            >
              Everything else that goes with a backyard court
            </h2>
            <p className="text-slate-400 text-center text-sm mb-10 max-w-[520px] mx-auto">
              A court is the centerpiece. These are the projects that complete the backyard.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {INTERNAL_LINKS.map((link) => (
                <Link
                  key={link.slug}
                  href={link.slug}
                  className="group flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.07] hover:border-[#B8622C]/30 transition-all"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-[#B8622C]/10 border border-[#B8622C]/20 flex items-center justify-center text-[#D4845A] text-xs font-black mt-0.5">→</span>
                  <div>
                    <p className="text-[14px] font-semibold text-white group-hover:text-[#E0A07E] transition-colors leading-snug mb-1">{link.anchor}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{link.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <SectionLabelStrip label="Get a written quote — free site visit included" />

        {/* ══════════════════════════════════════════════════════════════
            SECTION E — Mid-page CTA + Full Form
        ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-[#16211C]" id="get-a-plan" aria-labelledby="plan-cta-heading">
          <div className="max-w-[1160px] mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-start">

              {/* Left: copy */}
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase rounded-full px-3.5 py-1.5 mb-5 bg-white/10 text-[#E0A07E] border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4845A] animate-pulse-pb" aria-hidden="true" />
                  Free site visit &amp; written quote
                </div>
                <h2 id="plan-cta-heading" className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-extrabold tracking-tight text-white leading-tight mb-4">
                  Get a real backyard plan — not a ballpark
                </h2>
                <p className="text-[1.05rem] text-slate-300 leading-relaxed mb-7">
                  We come to your property, take real measurements, and give you a detailed written
                  quote within 48 hours of the site visit. No vague estimates. No surprise charges later.
                </p>

                <ul className="space-y-3 mb-7">
                  {[
                    { text: "Free site visit — we come to you", trust: false },
                    { text: "Permit-ready plans included in the quote", trust: false },
                    { text: "Detailed written scope — no ambiguous line items", trust: false },
                    { text: "200+ courts installed across Phoenix metro", trust: true },
                    { text: "5-year written warranty on surface and installation", trust: true },
                  ].map((item) => (
                    <li key={item.text} className="flex items-center gap-3">
                      <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${!item.trust ? "bg-[#B8622C]/12 border border-[#B8622C]/22 text-[#D4845A]" : "bg-white/5 border border-white/15 text-slate-400"}`} aria-hidden="true">✓</span>
                      <span className={`text-[15px] ${!item.trust ? "text-slate-200" : "text-slate-400"}`}>{item.text}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl bg-[#B8622C]/[0.07] border border-[#B8622C]/20 p-5 mb-5">
                  <p className="text-sm font-bold text-[#D4845A] mb-1">Not ready yet?</p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    That&apos;s fine. Call or text <a href={PHONE_NUMBER} className="text-[#D4845A] hover:text-[#E0A07E] font-semibold transition-colors">{PHONE_DISPLAY}</a> and
                    we can talk through your project without any pressure. Most people call before
                    they&apos;re fully ready — that&apos;s what the call is for.
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-800/50 border border-white/[0.07] p-5">
                  <p className="text-sm font-bold text-slate-300 mb-1">Serving all of Phoenix metro</p>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    Scottsdale · Mesa · Chandler · Gilbert · Tempe · Glendale · Peoria · Surprise · Queen Creek · and surrounding areas
                  </p>
                </div>
              </div>

              {/* Right: long form */}
              <div>
                <GuideCTAForm />
              </div>
            </div>
          </div>
        </section>

        <SectionLabelStrip label="Frequently asked questions" />

        {/* ══════════════════════════════════════════════════════════════
            SECTION F — FAQ
        ══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-[#F5F1EB]" aria-labelledby="faq-heading">
          <div className="max-w-[820px] mx-auto px-6">
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#8A461F] mb-3 text-center">
              Frequently Asked Questions
            </p>
            <h2
              id="faq-heading"
              className="text-[clamp(1.6rem,3vw,2.2rem)] font-black tracking-tight text-gray-900 text-center mb-12"
            >
              Questions we get every week
            </h2>
            <div className="space-y-0">
              {FAQS.map((faq, i) => (
                <div
                  key={faq.q}
                  className="py-6 border-b border-gray-200 last:border-0"
                >
                  <div className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#F6E3D6] border border-[#E8B896] text-[#6E3717] text-[11px] font-black flex items-center justify-center mt-0.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[1rem] font-bold text-gray-900 mb-2">{faq.q}</h3>
                      <p className="text-[15px] text-gray-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <DarkSep />

        {/* ══════════════════════════════════════════════════════════════
            SECTION G — Final CTA
        ══════════════════════════════════════════════════════════════ */}
        <section className="py-24 md:py-32 bg-[#16211C] relative overflow-hidden" aria-label="Get started">
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(ellipse, rgba(184,98,44,0.14) 0%, rgba(184,98,44,0.06) 40%, transparent 70%)", filter: "blur(40px)" }}
            aria-hidden="true"
          />
          <div
            className="absolute top-0 inset-x-0 h-px pointer-events-none"
            style={{ background: "linear-gradient(to right, transparent 10%, rgba(184,98,44,0.25) 50%, transparent 90%)" }}
            aria-hidden="true"
          />

          <div className="max-w-[680px] mx-auto px-6 text-center relative z-10">
            <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-black tracking-[-0.04em] leading-[1.06] text-white mb-5">
              If you want this done right,<br />
              <span
                style={{
                  background: "linear-gradient(130deg, #B8622C 0%, #D4845A 60%, #E8B896 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                start with a site visit.
              </span>
            </h2>
            <p className="text-[1.05rem] text-slate-400 leading-relaxed mb-10 max-w-[520px] mx-auto">
              Every good court starts with someone standing in your yard with a tape measure. We do
              that for free. No commitment, no pressure — just a real assessment and a detailed
              written quote you can actually use.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <Link
                href="/#quote"
                className="inline-flex items-center justify-center gap-2 rounded-full text-[16px] font-bold px-10 py-4 bg-[#B8622C] text-white shadow-[0_8px_32px_rgba(184,98,44,0.30)] hover:bg-[#8A461F] transition-all"
              >
                Request a Free Site Visit →
              </Link>
              <a
                href={PHONE_NUMBER}
                className="inline-flex items-center justify-center gap-2 rounded-full text-[16px] font-semibold px-10 py-4 bg-white/[0.06] text-white border border-white/15 hover:bg-white/10 transition-all"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>

            {/* What happens next */}
            <div className="flex flex-col sm:flex-row items-start justify-center gap-6">
              {[
                { step: "1", title: "Fill out the form", body: "Takes 60 seconds. Tell us your address and project type." },
                { step: "2", title: "We schedule a visit", body: "We call within 1 business day and set a time that works." },
                { step: "3", title: "You get a written quote", body: "Detailed scope, real numbers. Typically within 48 hrs of the visit." },
              ].map((s) => (
                <div key={s.step} className="flex gap-3 max-w-[200px] text-left">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#B8622C]/15 border border-[#B8622C]/30 text-[#D4845A] text-xs font-black flex items-center justify-center">{s.step}</span>
                  <div>
                    <p className="text-sm font-bold text-white mb-1">{s.title}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <PrestigeFooter />
    </div>
  );
}
