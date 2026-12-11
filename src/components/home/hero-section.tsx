"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative min-h-[88vh] lg:min-h-[92vh] flex items-end pb-16 sm:pb-24 lg:pb-28 pt-32 overflow-hidden bg-forest-deep">
      <motion.div
        initial={prefersReduced ? { scale: 1 } : { scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: prefersReduced ? 0 : 1.4, ease: EASE }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero-origin.jpg"
          alt="Terraced agricultural highlands illuminated by morning light"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Deep editorial scrim for crisp contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest/55 to-forest-deep/50"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 via-forest-deep/35 to-transparent"
        aria-hidden="true"
      />

      <div className="container relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.6, delay: 0.1, ease: EASE }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-gold">
              Origin-Facing Agri-Commerce &amp; Supply Chain Orchestration
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.75, delay: 0.18, ease: EASE }}
            className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold text-white leading-[1.04] tracking-tight text-balance"
          >
            From Origin to Opportunity.
          </motion.h1>

          <motion.p
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.7, delay: 0.28, ease: EASE }}
            className="mt-6 text-lg sm:text-xl text-cream/90 leading-relaxed max-w-2xl"
          >
            Connecting responsible producers with conscious buyers through an
            integrated agri-commerce and supply chain ecosystem.
          </motion.p>

          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.65, delay: 0.38, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/ecosystem"
              className="group inline-flex items-center gap-2.5 bg-gold px-7 py-4 text-sm font-semibold text-forest rounded-sm transition-all duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              <span>Explore Our Ecosystem</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/40 bg-white/5 backdrop-blur-sm px-7 py-4 text-sm font-semibold text-white rounded-sm transition-all duration-300 hover:bg-white hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Partner With Us</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
