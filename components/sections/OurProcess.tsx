import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const STEPS = [
  {
    num: "01",
    title: "Free site assessment & quote",
    desc: "We come to your property, measure your available space, evaluate grading and drainage, and give you a detailed written quote — typically within 24–48 hours of your visit.",
  },
  {
    num: "02",
    title: "Court design & material selection",
    desc: "Choose your court type, surface color, fencing style, and add-ons (lighting, net systems, windscreens). We handle all permits required in your city or HOA.",
  },
  {
    num: "03",
    title: "Site prep & base installation",
    desc: "Your matched builder grades the area, installs the compacted aggregate base, and pours the concrete or asphalt sub-base. Proper base work is what makes courts last 20+ years.",
  },
  {
    num: "04",
    title: "Surface coating & line marking",
    desc: "We apply a professional SportMaster or DecoTurf surface coating — heat-resistant, UV-stable, and non-slip. Lines are painted to regulation specifications for your court type.",
  },
  {
    num: "05",
    title: "Finishing & handover",
    desc: "Fencing, net systems, and any lighting are installed. We walk the finished court with you, explain care instructions, and hand over your 5-year surface warranty.",
  },
];

export default function OurProcess() {
  return (
    <section
      className="py-24 bg-[#16211C]"
      id="our-process"
      aria-labelledby="process-heading"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="Our process"
            title="From your backyard to a finished court in about 12 days."
            subtitle="We design the plan and match you with a vetted, licensed builder who handles permitting, base work, surface, fencing, and nets — and contracts directly with you."
            id="process-heading"
            className="max-w-[620px]"
          />
        </FadeUp>

        <div className="pb-steps-wrap max-w-lg mt-2" role="list" aria-label="Process steps">
          {STEPS.map((step, i) => (
            <FadeUp key={step.num} delay={i * 0.1}>
              <div className="pb-step-row" role="listitem">
                <div className="pb-step-left" aria-hidden="true">
                  <div className="pb-step-num">{step.num}</div>
                  {i < STEPS.length - 1 && <div className="pb-step-line" />}
                </div>
                <div className="pb-step-content">
                  <h3 className="text-[1.05rem] font-bold text-white mb-1.5">{step.title}</h3>
                  <p className="text-[15px] text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
