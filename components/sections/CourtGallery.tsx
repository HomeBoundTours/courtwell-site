"use client";

import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";
import Card from "@/components/ui/Card";

interface CourtType {
  id: string;
  label: string;
  emoji: string;
  name: string;
  dimensions: string;
  surface: string;
  bestFor: string;
  includes: string[];
  startingAt: string;
  color: string;
}

const COURT_TYPES: CourtType[] = [
  {
    id: "pickleball",
    label: "Pickleball",
    emoji: "🏓",
    name: "Pickleball Court",
    dimensions: "20 ft × 44 ft",
    surface: "SportMaster ColorPlus (acrylic)",
    bestFor: "Fastest-growing backyard sport in Phoenix. Perfect for all ages and skill levels.",
    includes: [
      "Concrete or asphalt base",
      "Acrylic surface coating (2 colors)",
      "Regulation line markings",
      "Portable or permanent net system",
      "Optional perimeter fencing",
    ],
    startingAt: "$18,000",
    color: "text-[#D4845A]",
  },
  {
    id: "tennis",
    label: "Tennis",
    emoji: "🎾",
    name: "Tennis Court",
    dimensions: "60 ft × 120 ft",
    surface: "DecoTurf II (cushioned acrylic)",
    bestFor: "Full regulation play. Built to USTA specs with a cushioned surface for joint comfort.",
    includes: [
      "Reinforced concrete base",
      "Cushioned acrylic surface system",
      "Regulation line markings",
      "Net and posts (regulation height)",
      "Chain-link or vinyl-coated fencing",
      "Optional windscreens",
    ],
    startingAt: "$55,000",
    color: "text-orange-400",
  },
  {
    id: "basketball",
    label: "Basketball",
    emoji: "🏀",
    name: "Basketball Court",
    dimensions: "50 ft × 84 ft (half) or 50 ft × 94 ft (full)",
    surface: "SportMaster Sport Cushion (acrylic)",
    bestFor: "Half-court or full-court options. Great for kids, driveways, or dedicated backyard courts.",
    includes: [
      "Concrete base with proper slope",
      "Acrylic sport surface coating",
      "3-point line, key, and lane markings",
      "Adjustable or fixed basketball system",
      "Optional perimeter fencing",
    ],
    startingAt: "$12,000",
    color: "text-blue-400",
  },
  {
    id: "multi",
    label: "Multi-Sport",
    emoji: "🏆",
    name: "Multi-Sport Court",
    dimensions: "Custom (typically 30 ft × 60 ft+)",
    surface: "SportMaster ColorPlus (multiple zones)",
    bestFor: "Combines pickleball, basketball, and volleyball in one footprint. Maximum versatility.",
    includes: [
      "Engineered base for multiple sports",
      "Zoned surface coating (2–3 colors)",
      "Lines for pickleball, basketball, and/or volleyball",
      "Multi-use net system included",
      "Perimeter fencing standard",
      "Optional LED sport lighting",
    ],
    startingAt: "$28,000",
    color: "text-purple-400",
  },
];

const FEATURES = [
  {
    icon: "🌡️",
    title: "Heat-resistant surfaces",
    desc: "All surfaces are UV-stable and engineered for Arizona's extreme summers — no bubbling, cracking, or fading.",
  },
  {
    icon: "💧",
    title: "Proper drainage built in",
    desc: "Every court is graded and sloped to drain rain and irrigation runoff, keeping your court dry and playable year-round.",
  },
  {
    icon: "🔆",
    title: "Optional LED lighting",
    desc: "Play after sunset with commercial-grade LED sport lighting, designed to eliminate shadows and glare.",
  },
  {
    icon: "🔒",
    title: "5-year surface warranty",
    desc: "Your matched builder backs the surface with a written warranty against delamination, cracking, and color fade.",
  },
];

export default function CourtGallery() {
  const [activeTab, setActiveTab] = useState("pickleball");
  const court = COURT_TYPES.find((c) => c.id === activeTab) ?? COURT_TYPES[0];

  return (
    <section
      className="py-24 bg-[#16211C]"
      id="court-types"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-[1160px] mx-auto px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="Court types"
            title="Pickleball, tennis, basketball, or all three."
            subtitle="Every court is custom-designed for your space and built to regulation specs for serious play."
            id="gallery-heading"
            className="max-w-[600px]"
          />
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left: court details */}
          <FadeUp>
            <div className="pb-tabs" role="tablist" aria-label="Court types">
              {COURT_TYPES.map((c) => (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={c.id === activeTab}
                  aria-controls={`panel-${c.id}`}
                  id={`tab-${c.id}`}
                  className={`pb-tab${c.id === activeTab ? " pb-tab-active" : ""}`}
                  onClick={() => setActiveTab(c.id)}
                >
                  {c.emoji} {c.label}
                </button>
              ))}
            </div>

            <div role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
              <div className="bg-white/[0.04] border border-white/[0.09] rounded-2xl p-7">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="text-xl font-black text-white mb-1">{court.name}</h3>
                    <p className={`text-sm font-bold ${court.color}`}>{court.dimensions}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 font-medium mb-0.5">Pricing</div>
                    <div className="text-sm font-bold text-[#D4845A]">Free site quote</div>
                  </div>
                </div>

                <p className="text-[15px] text-slate-400 leading-relaxed mb-5">{court.bestFor}</p>

                <div className="mb-5">
                  <div className="text-[11px] font-bold tracking-widest uppercase text-slate-600 mb-3">Surface</div>
                  <div className="text-sm font-semibold text-slate-300">{court.surface}</div>
                </div>

                <div>
                  <div className="text-[11px] font-bold tracking-widest uppercase text-slate-600 mb-3">What&apos;s included</div>
                  <ul className="space-y-2">
                    {court.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                        <span className="w-4 h-4 rounded-full bg-[#B8622C]/12 border border-[#B8622C]/22 flex items-center justify-center text-[#D4845A] text-[9px] font-black flex-shrink-0">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Right: feature highlights */}
          <FadeUp delay={0.1}>
            <h3 className="text-[1.25rem] font-bold text-white mb-6 tracking-tight">
              Every court includes the details that matter
            </h3>
            <div className="flex flex-col gap-4">
              {FEATURES.map((item) => (
                <Card key={item.title} className="flex items-start gap-4" pad="sm">
                  <span className="text-[22px] leading-none mt-0.5 flex-shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <div className="text-[0.9rem] font-bold text-white mb-1">{item.title}</div>
                    <div className="text-sm text-slate-400 leading-relaxed">{item.desc}</div>
                  </div>
                </Card>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
