"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const EASE = [0.22, 1, 0.36, 1] as const;
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

export default function Hero() {
  return (
    <section className="pb-hero" id="hero" aria-labelledby="hero-heading">
      <div className="pb-hero-overlay" aria-hidden="true" />

      <motion.div
        className="pb-hero-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Trust badge */}
        <motion.div variants={item}>
          <div className="pb-hero-badge">
            <span className="pb-hero-badge-dot animate-pulse-pb" aria-hidden="true" />
            Backyard court design &amp; matchmaking — Phoenix
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1 id="hero-heading" variants={item} className="pb-hero-h1">
          Your backyard,<br />
          <em className="pb-hero-accent">completely transformed.</em>
        </motion.h1>

        {/* Subtext */}
        <motion.p variants={item} className="pb-hero-sub">
          We design your dream court, give you an honest budget, and match you with
          vetted, independently licensed builders who make it real — done right,
          without chasing contractors yourself.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="pb-cta-row">
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
            <Link href="/quote" className="pb-btn-primary" aria-label="Request a free site assessment">
              Request a Free Assessment →
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
            <Link href="/services" className="pb-btn-ghost">
              See Our Services
            </Link>
          </motion.div>
        </motion.div>

        {/* Trust chips */}
        <motion.div variants={item} className="pb-hero-chips" role="list" aria-label="Key benefits">
          {[
            "200+ courts designed & matched",
            "Builder-backed warranty",
            "Vetted, licensed builders",
          ].map((text) => (
            <div key={text} className="pb-hero-chip" role="listitem">
              <span className="pb-hero-chip-dot" aria-hidden="true" />
              {text}
            </div>
          ))}
        </motion.div>
      </motion.div>

    </section>
  );
}
