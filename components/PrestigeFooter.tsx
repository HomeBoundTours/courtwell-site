import Link from "next/link";
import { QUOTE_EMAIL, PHONE_DISPLAY, PHONE_NUMBER } from "@/constants";

export default function PrestigeFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-[#16211C] border-t border-white/[0.06] text-slate-400"
      role="contentinfo"
    >
      <div className="max-w-[1160px] mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="max-w-[280px]">
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="w-2 h-2 rounded-full bg-[#B8622C]"
                style={{ boxShadow: "0 0 8px rgba(184,98,44,0.7)" }}
                aria-hidden="true"
              />
              <span className="text-lg font-bold text-white tracking-tight">Courtwell</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Phoenix backyard court design &amp; matchmaking. We design your court, set
              an honest budget, and match you with vetted, licensed builders who build it.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-slate-600 mb-3">Services</p>
              <nav className="flex flex-col gap-2" aria-label="Service links">
                <Link href="/services#courts" className="text-sm text-slate-400 hover:text-[#D4845A] transition-colors">Sports Courts</Link>
                <Link href="/services#patios" className="text-sm text-slate-400 hover:text-[#D4845A] transition-colors">Concrete Patios</Link>
                <Link href="/services#pergolas" className="text-sm text-slate-400 hover:text-[#D4845A] transition-colors">Pergolas &amp; Shade</Link>
                <Link href="/services#kitchens" className="text-sm text-slate-400 hover:text-[#D4845A] transition-colors">Outdoor Kitchens</Link>
                <Link href="/services#turf" className="text-sm text-slate-400 hover:text-[#D4845A] transition-colors">Artificial Turf</Link>
                <Link href="/services#pool-decks" className="text-sm text-slate-400 hover:text-[#D4845A] transition-colors">Pool Decks</Link>
              </nav>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-slate-600 mb-3">Areas Served</p>
              <nav className="flex flex-col gap-2" aria-label="Service area links">
                <span className="text-sm text-slate-400">Phoenix · Scottsdale</span>
                <span className="text-sm text-slate-400">Mesa · Chandler</span>
                <span className="text-sm text-slate-400">Gilbert · Tempe</span>
                <span className="text-sm text-slate-400">Glendale · Peoria</span>
                <span className="text-sm text-slate-400">Surprise · Queen Creek</span>
              </nav>
            </div>
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-slate-600 mb-3">Contact</p>
              <nav className="flex flex-col gap-2" aria-label="Contact links">
                <a href={PHONE_NUMBER} className="text-sm text-slate-400 hover:text-white transition-colors">
                  {PHONE_DISPLAY}
                </a>
                <a href={`mailto:${QUOTE_EMAIL}`} className="text-sm text-slate-400 hover:text-white transition-colors">
                  {QUOTE_EMAIL}
                </a>
                <Link href="/quote" className="text-sm text-slate-400 hover:text-[#D4845A] transition-colors">Get a Free Quote</Link>
                <Link href="/faq" className="text-sm text-slate-400 hover:text-[#D4845A] transition-colors">FAQ</Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-600">
          <p>© {year} Courtwell All rights reserved. A Sterling Crest Holdings company.</p>
          <p>Serving Phoenix, AZ and surrounding areas.</p>
        </div>
      </div>
    </footer>
  );
}
