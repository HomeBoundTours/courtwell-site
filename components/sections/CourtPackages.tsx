import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";
import Card from "@/components/ui/Card";

const DELIVERABLES = [
  {
    icon: "📐",
    title: "Site assessment & design",
    desc: "We come to your property, measure, evaluate drainage, and create a custom layout that fits your space perfectly.",
  },
  {
    icon: "🏗️",
    title: "Base preparation & concrete",
    desc: "Proper grading, compacted base, and concrete or asphalt sub-base installation — the foundation that makes courts last.",
  },
  {
    icon: "🎨",
    title: "Professional surface coating",
    desc: "SportMaster or DecoTurf acrylic surface applied in your choice of colors — UV-resistant, non-slip, and heat-stable.",
  },
  {
    icon: "📏",
    title: "Regulation line markings",
    desc: "All courts are marked to official regulation specifications — pickleball, tennis, basketball, or combination layouts.",
  },
  {
    icon: "🥅",
    title: "Net system installation",
    desc: "Portable or permanent net and post systems, installed and tensioned to regulation height for your court type.",
  },
  {
    icon: "🔐",
    title: "Fencing & perimeter",
    desc: "Chain-link, vinyl-coated, or decorative fencing options with gate access. Windscreens available for tennis courts.",
  },
  {
    icon: "💡",
    title: "Optional LED sport lighting",
    desc: "Commercial-grade LED fixtures designed for sport courts — bright, shadow-free, and energy-efficient for night play.",
  },
  {
    icon: "📜",
    title: "Builder-backed warranty",
    desc: "Your matched builder backs the surface with a written warranty covering delamination, cracking, and color fade.",
  },
];

export default function CourtPackages() {
  return (
    <section
      className="py-24 bg-[#16211C]"
      id="packages"
      aria-labelledby="packages-heading"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="What's included"
            title="Designed around you — then matched to a vetted builder."
            subtitle="We design your court and an honest budget, then match you with a vetted, licensed builder who handles permits, base work, surface, fencing, nets, and lighting — and contracts directly with you."
            id="packages-heading"
            className="max-w-[640px]"
          />
        </FadeUp>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          role="list"
          aria-label="Included services"
        >
          {DELIVERABLES.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.05}>
              <Card className="flex items-start gap-4 h-full" role="listitem">
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#B8622C]/12 flex items-center justify-center text-xl"
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-[0.9rem] font-bold text-white mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </Card>
            </FadeUp>
          ))}
        </div>

        <FadeUp delay={0.4}>
          <div className="mt-12 bg-[#B8622C]/[0.06] border border-[#B8622C]/20 rounded-2xl p-7 flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-2">We also handle HOA approvals and city permits</h3>
              <p className="text-[15px] text-slate-400 leading-relaxed">
                Most Phoenix-area cities and HOAs require permits for permanent court installations. Courtwell
                manages the paperwork and approval process so you don&apos;t have to.
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#D4845A] bg-[#B8622C]/10 border border-[#B8622C]/25 rounded-full px-5 py-2.5">
                ✓ Permits handled by your matched builder
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
