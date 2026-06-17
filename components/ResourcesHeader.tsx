import Link from "next/link";
import { PHONE_DISPLAY, PHONE_NUMBER } from "@/constants";

export default function ResourcesHeader() {
  return (
    <header className="pb-nav" role="banner">
      <div className="pb-nav-inner">
        <Link href="/" className="pb-nav-logo">
          <span className="pb-nav-logo-dot" aria-hidden="true" />
          Courtwell
        </Link>

        <nav className="pb-nav-links" aria-label="Primary navigation">
          <Link href="/" className="pb-nav-link">Home</Link>
          <Link href="/" className="pb-nav-link">Our Process</Link>
          <Link href="/" className="pb-nav-link">Court Types</Link>
          <Link href="/" className="pb-nav-link">Packages</Link>
          <Link href="/" className="pb-nav-link">FAQ</Link>
          <Link
            href="/resources/backyard-patio-pickleball-guide"
            className="pb-nav-link pb-nav-link-active"
            aria-current="page"
          >
            Resources
          </Link>
        </nav>

        <div className="pb-nav-cta">
          <a
            href={PHONE_NUMBER}
            className="hidden lg:inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors mr-2"
          >
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/#quote"
            className="hidden md:inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold px-5 py-2 bg-[#B8622C] text-white transition-all hover:bg-[#8A461F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4845A] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
