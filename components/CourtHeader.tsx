"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home",     href: "/" },
  { label: "Services", href: "/services" },
  { label: "Process",  href: "/process" },
  { label: "FAQ",      href: "/faq" },
];

export default function CourtHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="pb-nav" role="banner">
      <div className="pb-nav-inner">
        <Link href="/" className="pb-nav-logo" aria-label="Courtwell home">
          <span className="pb-nav-logo-dot" aria-hidden="true" />
          Courtwell
        </Link>

        <nav className="pb-nav-links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`pb-nav-link${pathname === link.href ? " pb-nav-link-active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="pb-nav-cta">
          <Link
            href="/quote"
            className="hidden md:inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold px-5 py-2 bg-[#B8622C] text-white transition-all hover:bg-[#8A461F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4845A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#16211C]"
          >
            Get a Free Quote
          </Link>

          <button
            className="pb-nav-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="pb-nav-toggle-bar" />
            <span className="pb-nav-toggle-bar" />
            <span className="pb-nav-toggle-bar" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="pb-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`pb-mobile-link${pathname === link.href ? " pb-nav-link-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-white/10">
              <Link
                href="/quote"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center w-full gap-2 rounded-full text-[15px] font-semibold px-6 py-3 bg-[#B8622C] text-white transition-all hover:bg-[#8A461F]"
              >
                Get a Free Quote
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
