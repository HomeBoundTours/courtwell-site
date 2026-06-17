import FadeUp from "@/components/ui/FadeUp";
import Card from "@/components/ui/Card";

const TESTIMONIALS = [
  {
    quote: "We had Courtwell put in a pickleball court and patio last spring — the whole backyard. Everything came out exactly how we envisioned, the crew was professional, and the surface has held up perfectly through two Phoenix summers.",
    author: "David M.",
    role: "Homeowner, Scottsdale AZ",
    initials: "DM",
  },
  {
    quote: "Our HOA hired them for three pickleball courts and the entire project came in on time and under budget. The crew showed up every day, cleaned up every evening, and the result looks incredible. We've had zero issues.",
    author: "Karen L.",
    role: "HOA Board President, Gilbert AZ",
    initials: "KL",
  },
  {
    quote: "Courtwell designed our court, gave us an honest budget, and matched us with a builder who nailed it. They were the only ones who came out, measured, and gave us a real plan. We use it every weekend.",
    author: "James T.",
    role: "Homeowner, Mesa AZ",
    initials: "JT",
  },
];

export default function TrustBar() {
  return (
    <section className="py-20 md:py-28 bg-white" aria-labelledby="trust-heading">
      <div className="max-w-[1160px] mx-auto px-6">

        <FadeUp>
          <p
            id="trust-heading"
            className="text-center text-[11px] font-bold tracking-[0.14em] uppercase text-[#9A9082] mb-14"
          >
            Trusted by 200+ homeowners &amp; HOAs across Phoenix metro
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5" aria-label="Customer testimonials">
          {TESTIMONIALS.map((t, i) => (
            <FadeUp key={t.author} delay={i * 0.08}>
              <Card variant="light" className="flex flex-col gap-5 h-full">
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} className="w-4 h-4 fill-current text-[#B8622C]" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <blockquote className="text-[15px] text-[#7A7062] leading-relaxed flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <footer className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#EFE9DF] border border-[#D8CFC0] text-[#8A461F] text-[11px] font-black flex items-center justify-center flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1F2E1A]">{t.author}</div>
                    <div className="text-[12px] text-[#9A9082]">{t.role}</div>
                  </div>
                </footer>
              </Card>
            </FadeUp>
          ))}
        </div>

        {/* Stats strip */}
        <FadeUp delay={0.3}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-14 border-t border-[#E5DDD3]">
            {[
              { num: "200+",    label: "Courts designed & matched" },
              { num: "2 wks",   label: "Average project timeline" },
              { num: "5 yrs",   label: "Builder-backed warranty" },
              { num: "100%",    label: "Licensed & insured in AZ" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-serif text-[clamp(1.8rem,4vw,2.6rem)] font-500 tracking-[-0.01em] text-[#253D35] leading-none mb-2">{stat.num}</div>
                <div className="text-xs text-[#9A9082] font-medium leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
