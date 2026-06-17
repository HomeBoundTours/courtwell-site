import Link from "next/link";
import FadeUp from "@/components/ui/FadeUp";

const SERVICES = [
  {
    id: "courts",
    icon: "🏓",
    title: "Sports Courts",
    desc: "Pickleball, tennis, basketball, and multi-sport courts. Professional-grade acrylic surface, regulation lines, fencing, and net systems. HOA projects welcome.",
    detail: "SportMaster certified · 5-year surface warranty",
  },
  {
    id: "patios",
    icon: "🏗️",
    title: "Concrete Patios & Pavers",
    desc: "Custom poured concrete, stamped concrete, exposed aggregate, and interlocking paver systems. We design for drainage, shade, and Arizona's expansion-prone soil.",
    detail: "Stamped, brushed, or exposed aggregate",
  },
  {
    id: "pergolas",
    icon: "🏠",
    title: "Pergolas & Shade Structures",
    desc: "Freestanding and attached pergolas in steel, aluminum, or wood. Shade sails, louvered roofs, and covered patio additions that make your outdoor space livable all year.",
    detail: "Freestanding or attached · louvered options",
  },
  {
    id: "kitchens",
    icon: "🔥",
    title: "Outdoor Kitchens",
    desc: "Custom-built BBQ islands, outdoor bars, pizza ovens, and fire pits. Full gas line hookup, stone or stucco finishes, and weather-resistant cabinetry built for the desert.",
    detail: "Gas line hookup · custom stone or stucco",
  },
  {
    id: "turf",
    icon: "🌿",
    title: "Artificial Turf & Putting Greens",
    desc: "Premium synthetic grass that stays green without water or mowing. Pet-friendly options, custom putting greens, and full yard installations designed for Phoenix heat.",
    detail: "Drought-resistant · pet-friendly options",
  },
  {
    id: "pool-decks",
    icon: "🏊",
    title: "Pool Decks",
    desc: "Cool deck resurfacing, paver installations, and new deck pours around existing pools. Non-slip, heat-resistant finishes that stay comfortable even in 115°F heat.",
    detail: "Cool deck · pavers · new pours",
  },
];

interface ServicesGridProps {
  showCta?: boolean;
  detailed?: boolean;
}

export default function ServicesGrid({ showCta = true, detailed = false }: ServicesGridProps) {
  return (
    <section
      className="py-20 md:py-28 bg-[#F5F1EB]"
      aria-labelledby="services-heading"
      id="services"
    >
      <div className="max-w-[1160px] mx-auto px-6">

        {/* Header */}
        <FadeUp>
          <div className={`${detailed ? "max-w-[680px]" : "text-center max-w-[620px] mx-auto"} mb-14`}>
            <div className="pb-eyebrow">
              What we design
            </div>
            <h2
              id="services-heading"
              className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-500 tracking-[-0.01em] text-[#253D35] leading-[1.10] mb-4"
            >
              {detailed
                ? "Every service we design for — matched to one vetted builder."
                : "Everything your backyard needs."}
            </h2>
            <p className="text-[#7A7062] text-[1.05rem] leading-relaxed">
              {detailed
                ? "We design your concept and honest budget, then match you with a vetted, licensed builder who handles every trade and backs it with their warranty — you contract directly with them."
                : "One vetted builder handles it all — no coordination headaches. Courts to kitchens to turf, designed right and matched to the right team."}
            </p>
          </div>
        </FadeUp>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => (
            <FadeUp key={service.id} delay={i * 0.07}>
              <div
                id={service.id}
                className="pb-card flex flex-col gap-4"
              >
                <div className="text-3xl" aria-hidden="true">{service.icon}</div>
                <div>
                  <h3 className="text-[1.05rem] font-bold text-[#1F2E1A] mb-2">{service.title}</h3>
                  <p className="text-sm text-[#7A7062] leading-relaxed">{service.desc}</p>
                </div>
                <div className="mt-auto pt-4 border-t border-[#E5DDD3] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#8A461F] uppercase tracking-wide">{service.detail}</span>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-xs font-bold text-[#8A461F] hover:text-[#B8622C] transition-colors flex items-center gap-1"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    Details →
                  </Link>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* CTA */}
        {showCta && (
          <FadeUp delay={0.3}>
            <div className="mt-12 text-center">
              <Link
                href="/quote"
                className="pb-btn-primary inline-flex"
              >
                Get a Free Quote on Your Backyard →
              </Link>
              <p className="text-[#9A9082] text-sm mt-4">Free site visit · Detailed written quote · No obligation</p>
            </div>
          </FadeUp>
        )}

      </div>
    </section>
  );
}
