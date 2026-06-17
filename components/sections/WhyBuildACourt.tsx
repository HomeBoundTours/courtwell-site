import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const PROBLEMS = [
  "Driving to public courts means waiting in line — especially on weekends",
  "HOA and park courts are overcrowded as pickleball explodes in Phoenix",
  "Renting court time adds up fast and requires advance booking",
  "Your kids have nowhere to play sports outside without leaving home",
  "A bare backyard is wasted potential — and adds nothing to your home's value",
];

const SOLUTIONS = [
  "Your own court means play whenever you want — morning, evening, or weekday",
  "Host games with family and neighbors without ever leaving home",
  "One-time investment that adds $10,000–$30,000 to your property value",
  "Kids and guests have a permanent reason to be outside and active",
  "We design your court and match you with a vetted, licensed builder",
];

export default function WhyBuildACourt() {
  return (
    <section
      className="py-24 bg-[#16211C]"
      id="why-build"
      aria-labelledby="why-heading"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Problem side */}
          <FadeUp>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase rounded-full px-3.5 py-1.5 mb-5 bg-red-500/10 text-red-400 border border-red-500/20">
              The problem
            </div>
            <h2 id="why-heading" className="text-[clamp(1.7rem,3vw,2.3rem)] font-extrabold tracking-tight text-white leading-tight mb-4">
              Public courts can&apos;t keep up with Phoenix&apos;s pickleball boom
            </h2>
            <p className="text-[1.05rem] text-slate-400 leading-relaxed mb-8">
              The demand for court time has exploded — and the supply hasn&apos;t kept up.
            </p>
            <ul className="space-y-4" aria-label="Problems">
              {PROBLEMS.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-red-500/12 border border-red-500/22 flex items-center justify-center text-red-400 text-[10px] font-black"
                    aria-hidden="true"
                  >
                    ✕
                  </span>
                  <span className="text-[15px] text-slate-300 leading-snug">{p}</span>
                </li>
              ))}
            </ul>
          </FadeUp>

          {/* Solution side */}
          <FadeUp delay={0.1}>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase rounded-full px-3.5 py-1.5 mb-5 bg-[#B8622C]/10 text-[#D4845A] border border-[#B8622C]/20">
              The solution
            </div>
            <h2 className="text-[clamp(1.7rem,3vw,2.3rem)] font-extrabold tracking-tight text-white leading-tight mb-4">
              Your own professional court, built in your backyard
            </h2>
            <p className="text-[1.05rem] text-slate-400 leading-relaxed mb-8">
              Courtwell designs courts that rival country clubs — and matches you with vetted, licensed builders to make it real, for a fraction of what you&apos;d expect.
            </p>
            <ul className="space-y-4" aria-label="Solutions">
              {SOLUTIONS.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-[#B8622C]/12 border border-[#B8622C]/22 flex items-center justify-center text-[#D4845A] text-[10px] font-black"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span className="text-[15px] text-slate-300 leading-snug">{s}</span>
                </li>
              ))}
            </ul>
          </FadeUp>

        </div>
      </div>
    </section>
  );
}
