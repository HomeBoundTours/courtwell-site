"use client";

import FadeUp from "@/components/ui/FadeUp";

const pillars = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22V12M12 12L5 8M12 12l7-4M5 8V18l7 4M19 8v10l-7 4" />
      </svg>
    ),
    title: "Built for Arizona",
    body: "UV-resistant, heat-stable surfaces engineered for 115°F summers. Zero cracking, zero bubbling — backed by your builder's written warranty.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
      </svg>
    ),
    title: "Vetted, Licensed Builders",
    body: "We match you with an independently licensed builder who handles grading, base, surface, fencing, nets, and lighting — and contracts directly with you.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: "Property Value ROI",
    body: "Phoenix-area courts add $10K–$30K to home values on average. One investment that pays you back — while you play on it every day.",
  },
];

const recentProjects = [
  { location: "Scottsdale, AZ", type: "Pickleball Court", status: "Completed", badge: "text-[#8A461F] bg-[#FBF1EA] border-[#F6E3D6]" },
  { location: "Mesa, AZ", type: "Tennis Court", status: "Completed", badge: "text-[#8A461F] bg-[#FBF1EA] border-[#F6E3D6]" },
  { location: "Gilbert, AZ", type: "Multi-Sport", status: "In Progress", badge: "text-blue-600 bg-blue-50 border-blue-100" },
  { location: "Chandler, AZ", type: "Basketball Court", status: "Scheduled", badge: "text-violet-600 bg-violet-50 border-violet-100" },
];

export default function Mission() {
  return (
    <section className="py-20 md:py-28 bg-[#F5F1EB]" aria-labelledby="mission-heading">
      <div className="max-w-[1160px] mx-auto px-6">

        {/* ── Grid: copy + dashboard ── */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">

          {/* Left */}
          <FadeUp>
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#8A461F] mb-4">
              Our Mission
            </p>
            <h2
              id="mission-heading"
              className="text-[clamp(2rem,4vw,3rem)] font-black tracking-[-0.04em] leading-[1.06] text-gray-900 mb-6"
            >
              Phoenix families deserve a backyard worth playing in.
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed mb-5">
              Courtwell was built to bring professional-quality courts to homeowners,
              HOAs, and communities across the Valley — without the contractor runaround,
              surprise costs, or subpar surfaces.
            </p>
            <p className="text-base text-gray-400 leading-relaxed mb-8">
              Pickleball is the fastest-growing sport in America. Whether you want a single court
              or a full multi-sport setup,{" "}
              <strong className="text-gray-700 font-semibold">we design, build, and finish it so you can just play.</strong>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {["Pickleball Courts", "Tennis Courts", "Basketball Courts", "Multi-Sport Courts", "HOA Projects"].map((tag) => (
                <span key={tag} className="text-xs font-semibold text-[#6E3717] bg-[#FBF1EA] border border-[#F6E3D6] rounded-full px-3.5 py-1.5">
                  {tag}
                </span>
              ))}
            </div>
          </FadeUp>

          {/* Right: dashboard mockup */}
          <FadeUp delay={0.15} className="flex justify-center">
            <div className="relative w-full max-w-[420px]">
              <div
                className="absolute inset-0 -z-10 rounded-3xl opacity-50 blur-3xl scale-90"
                style={{ background: "radial-gradient(ellipse at 60% 40%, rgba(184,98,44,0.18) 0%, rgba(184,98,44,0.08) 60%, transparent 100%)" }}
                aria-hidden="true"
              />
              <div className="bg-white border border-gray-200 rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.09),0_4px_12px_rgba(0,0,0,0.05)] overflow-hidden">
                {/* Browser bar */}
                <div className="bg-gray-900 px-4 py-3 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4845A]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4845A]/80" />
                  <span className="ml-3 flex-1 bg-gray-800 rounded-md px-3 py-1 text-[11px] text-gray-400 font-mono">
                    courtwell.com/projects
                  </span>
                </div>
                {/* Body */}
                <div className="p-4 bg-gray-50 space-y-3">
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { label: "Courts Built", value: "200+", note: "Since 2019" },
                      { label: "Avg. Days", value: "12", note: "to complete" },
                      { label: "Satisfaction", value: "98%", note: "5-star reviews" },
                    ].map((s) => (
                      <div key={s.label} className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm text-center">
                        <div className="text-xl font-black text-gray-900 leading-none mb-1">{s.value}</div>
                        <div className="text-[9px] font-semibold text-gray-400 uppercase tracking-wide leading-tight mb-1">{s.label}</div>
                        <div className="text-[10px] text-[#8A461F] font-bold">{s.note}</div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wide">Recent Projects</span>
                      <span className="flex items-center gap-1 text-[10px] text-[#8A461F] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B8622C] animate-pulse-pb" />
                        Live
                      </span>
                    </div>
                    {recentProjects.map((row) => (
                      <div key={row.location + row.type} className="px-4 py-2.5 flex items-center justify-between border-b border-gray-50 last:border-0">
                        <div>
                          <div className="text-[12px] font-semibold text-gray-800">{row.type}</div>
                          <div className="text-[10px] text-gray-400">{row.location}</div>
                        </div>
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${row.badge}`}>{row.status}</span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-gradient-to-r from-[#6E3717] to-[#8A461F] rounded-xl px-4 py-3 flex items-center justify-between">
                    <div>
                      <div className="text-white text-[11px] font-bold">Avg. property value added</div>
                      <div className="text-[#E8B896]/70 text-[10px]">Phoenix-area appraisals</div>
                    </div>
                    <div className="text-white text-xl font-black">$18K+</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>

        {/* ── Pillars ── */}
        <div className="grid md:grid-cols-3 gap-5">
          {pillars.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.08}>
              <div className="bg-white border border-gray-200/70 rounded-2xl p-6 h-full shadow-sm hover:shadow-[0_8px_32px_rgba(0,0,0,0.09)] transition-shadow duration-200">
                <div className="w-10 h-10 rounded-xl bg-[#FBF1EA] text-[#8A461F] flex items-center justify-center mb-4">
                  {p.icon}
                </div>
                <h3 className="text-[15px] font-bold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>

      </div>
    </section>
  );
}
