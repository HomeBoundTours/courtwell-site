"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

interface PrestigeHeaderProps {
  activeView: string;
  onNavChange: (view: string) => void;
  onGetQuote: () => void;
}

export default function PrestigeHeader({ activeView, onNavChange, onGetQuote }: PrestigeHeaderProps) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Home", view: "home" },
    { label: "Our Process", view: "our-process" },
    { label: "Court Types", view: "court-types" },
    { label: "Packages", view: "packages" },
    { label: "FAQ", view: "faq" },
  ];

  function handleNav(view: string) {
    onNavChange(view);
    setOpen(false);
  }

  function handleQuote() {
    onGetQuote();
    setOpen(false);
  }

  return (
    <header className="pb-nav" role="banner">
      <div className="pb-nav-inner">
        {/* Logo */}
        <button
          className="pb-nav-logo"
          aria-label="Courtwell home"
          onClick={() => handleNav("home")}
        >
          <span className="pb-nav-logo-dot" aria-hidden="true" />
          Courtwell
        </button>

        {/* Desktop nav */}
        <nav className="pb-nav-links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <button
              key={link.view}
              className={`pb-nav-link${activeView === link.view ? " pb-nav-link-active" : ""}`}
              onClick={() => handleNav(link.view)}
              aria-current={activeView === link.view ? "page" : undefined}
            >
              {link.label}
            </button>
          ))}
          <Link href="/resources/backyard-patio-pickleball-guide" className="pb-nav-link">
            Resources
          </Link>
        </nav>

        {/* Right CTA + mobile toggle */}
        <div className="pb-nav-cta">
          <button
            onClick={handleQuote}
            className="hidden md:inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold px-5 py-2 bg-[#B8622C] text-white transition-all hover:bg-[#8A461F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4845A] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            Get a Free Quote
          </button>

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

      {/* Mobile menu */}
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
              <button
                key={link.view}
                className={`pb-mobile-link${activeView === link.view ? " pb-nav-link-active" : ""}`}
                onClick={() => handleNav(link.view)}
                aria-current={activeView === link.view ? "page" : undefined}
              >
                {link.label}
              </button>
            ))}
            <Link href="/resources/backyard-patio-pickleball-guide" className="pb-mobile-link">
              Resources
            </Link>
            <div className="mt-3 pt-3 border-t border-white/10">
              <button
                onClick={handleQuote}
                className="inline-flex items-center justify-center w-full gap-2 rounded-full text-[15px] font-semibold px-6 py-3 bg-[#B8622C] text-white transition-all hover:bg-[#8A461F]"
              >
                Get a Free Quote
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
