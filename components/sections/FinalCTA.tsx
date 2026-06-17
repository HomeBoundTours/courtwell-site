import FadeUp from "@/components/ui/FadeUp";

interface FinalCTAProps { onGetQuote: () => void; }

export default function FinalCTA({ onGetQuote }: FinalCTAProps) {
  return (
    <section className="relative py-32 md:py-40 bg-[#16211C] overflow-hidden" aria-label="Get started">

      {/* Large centered glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(184,98,44,0.16) 0%, rgba(184,98,44,0.08) 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
        aria-hidden="true"
      />

      {/* Top light line */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(to right, transparent 10%, rgba(184,98,44,0.30) 50%, transparent 90%)" }}
        aria-hidden="true"
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse 60% 70% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 50% 50%, black 30%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-[820px] mx-auto px-6 text-center relative z-10">
        <FadeUp>
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase rounded-full px-3.5 py-1.5 mb-8 bg-white/10 text-[#E0A07E] border border-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4845A] animate-pulse-pb" aria-hidden="true" />
            Free estimates &nbsp;·&nbsp; No obligation
          </div>

          <h2
            className="text-[clamp(2.5rem,7vw,5rem)] font-black tracking-[-0.05em] leading-[1.02] text-white mb-6"
          >
            Your court.<br />
            <span
              style={{
                background: "linear-gradient(130deg, #B8622C 0%, #D4845A 60%, #E8B896 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              12 days. Guaranteed.
            </span>
          </h2>

          <p className="text-[1.1rem] text-slate-400 leading-relaxed mb-12 max-w-[580px] mx-auto">
            Free site visit. Real measurements. Detailed written quote — no vague estimates, no surprise charges. Just a finished court you&apos;ll use every day.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={onGetQuote}
              className="pb-btn-primary text-[16px] px-10 py-4"
            >
              Get a Free Quote →
            </button>
            <a
              href="tel:+19256392446"
              className="pb-btn-ghost text-[16px] px-10 py-4"
            >
              Call (925) 639-2446
            </a>
          </div>

          {/* Bottom trust signals */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
            {["200+ courts built", "5-year warranty", "Licensed in AZ", "Free site visit"].map((item, i) => (
              <span key={item} className="flex items-center gap-2">
                {i > 0 && <span className="w-1 h-1 rounded-full bg-slate-700" aria-hidden="true" />}
                {item}
              </span>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
