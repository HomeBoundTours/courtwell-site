import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/ui/FadeUp";

const STEPS = [
  {
    num: "01",
    title: "Free Site Assessment",
    body: "We come to your property, measure every inch, evaluate grading and drainage, and hand you a detailed written quote within 48 hours. No pressure, no vague estimates.",
    img: "/images/process-01.jpg",
    alt: "Contractor measuring a backyard space before renovation",
  },
  {
    num: "02",
    title: "Design & Permitting",
    body: "Choose your services, finishes, and materials. We handle permit applications and HOA submissions — you never have to call a city office.",
    img: "/images/process-02.jpg",
    alt: "Renovation design blueprint with material samples and color swatches",
  },
  {
    num: "03",
    title: "Site Prep & Foundation Work",
    body: "Your matched builder grades the site, handles demolition if needed, and installs the proper base — whether that's concrete, compacted aggregate, or drainage systems.",
    img: "/images/process-03.jpg",
    alt: "Construction crew pouring and leveling concrete for a backyard project",
  },
  {
    num: "04",
    title: "Installation & Finishing",
    body: "All surfaces, structures, and systems are installed by our in-house crew. Turf seamed, concrete coated, pergolas framed, kitchens tiled — all done right, all in sequence.",
    img: "/images/process-04.jpg",
    alt: "Workers installing backyard surface and finishing details",
  },
  {
    num: "05",
    title: "Walkthrough & Warranty",
    body: "We walk the finished space with you, explain care and maintenance, and hand over your 5-year written warranty. One number to call if anything ever needs attention.",
    img: "/images/process-05.jpg",
    alt: "Completed backyard renovation with finished surfaces and structures",
  },
];

export default function BuildProcess() {
  return (
    <section
      className="py-20 md:py-28 bg-[#FBF7F0]"
      aria-labelledby="build-process-heading"
    >
      <div className="max-w-[1160px] mx-auto px-6">

        {/* Header */}
        <FadeUp>
          <div className="text-center max-w-[640px] mx-auto mb-14">
            <div className="pb-eyebrow justify-center">How it works</div>
            <h2
              id="build-process-heading"
              className="font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-500 tracking-[-0.01em] text-[#253D35] leading-[1.10] mb-4"
            >
              From bare backyard to finished space in about 2 weeks.
            </h2>
            <p className="text-[#7A7062] text-[1.05rem] leading-relaxed">
              Every step is handled by your matched builder — one accountable team, no gaps in communication.
            </p>
          </div>
        </FadeUp>

        {/* Step cards */}
        <div className="pb-build-grid">
          {STEPS.map((step, i) => (
            <FadeUp key={step.num} delay={i * 0.07}>
              <div className="pb-build-card">

                {/* Image */}
                <div className="pb-build-img-wrap">
                  <div className="absolute inset-0 bg-[#D8CFC0]" aria-hidden="true" />
                  <Image
                    src={step.img}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute top-3 left-3 bg-[#253D35]/90 backdrop-blur-sm border border-white/20 rounded-lg px-2.5 py-1 text-[11px] font-bold text-[#D4845A] tracking-widest uppercase"
                    aria-hidden="true"
                  >
                    Step {step.num}
                  </div>
                </div>

                {/* Body */}
                <div className="pb-build-body">
                  <div className="pb-build-num" aria-hidden="true">{parseInt(step.num)}</div>
                  <h3 className="text-base font-bold text-[#1F2E1A] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#7A7062] leading-relaxed">{step.body}</p>
                </div>

              </div>
            </FadeUp>
          ))}
        </div>

        {/* CTA callout */}
        <FadeUp delay={0.3}>
          <div className="mt-14 rounded-2xl bg-[#253D35] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
            style={{ background: "linear-gradient(135deg, #253D35, #1B2C25)" }}
          >
            <div>
              <div className="text-[11px] font-bold tracking-widest uppercase text-[#D4845A] mb-2">Average timeline</div>
              <p className="text-white text-xl font-bold font-serif">10–14 business days for most projects.</p>
              <p className="text-[rgba(178,190,176,0.80)] text-sm mt-1">Multi-service renovations typically 3–5 weeks. We commit to a date and hold it.</p>
            </div>
            <Link href="/quote" className="pb-btn-primary flex-shrink-0">
              Request a Free Quote →
            </Link>
          </div>
        </FadeUp>

      </div>
    </section>
  );
}
