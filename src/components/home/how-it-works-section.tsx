"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS } from "@/data/site-content";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HowItWorksSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-cream py-20 lg:py-28 border-b border-forest/10 overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <Reveal>
            <SectionHeader
              eyebrow="How It Works"
              heading="From Farm to Market, Seamlessly."
              description="Five coordinated stages aligning origin cultivation with institutional buyer specifications."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/approach"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest/30 pb-1 hover:border-forest transition-colors shrink-0"
            >
              <span>Explore Supply Chain Flow</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Desktop Horizontal Process Timeline */}
        <div className="hidden lg:block relative">
          <div
            className="absolute top-[22px] left-6 right-6 h-[1px] bg-forest/15"
            aria-hidden="true"
          >
            <motion.div
              initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: prefersReduced ? 0 : 1.0, ease: EASE }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-gold"
            />
          </div>

          <div className="grid grid-cols-5 gap-6 relative z-10">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.55,
                  delay: prefersReduced ? 0 : idx * 0.1,
                  ease: EASE,
                }}
                className="group"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-11 w-11 rounded-sm bg-forest text-white flex items-center justify-center font-heading text-sm font-semibold tracking-wider border border-forest shadow-sm transition-colors duration-300 group-hover:bg-gold group-hover:text-forest group-hover:border-gold">
                    {item.step}
                  </div>
                </div>
                <div className="bg-white border border-forest/10 rounded-sm p-6 h-[calc(100%-68px)] transition-all duration-300 group-hover:border-forest/25 group-hover:shadow-card">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive mb-2">
                    {item.coordinationFocus}
                  </p>
                  <h3 className="font-heading text-lg font-semibold text-forest leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-charcoal/80 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="lg:hidden relative pl-8 space-y-6">
          <div
            className="absolute top-3 bottom-3 left-[15px] w-[1px] bg-forest/20"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: prefersReduced ? 0 : 0.5,
                delay: prefersReduced ? 0 : idx * 0.06,
                ease: EASE,
              }}
              className="relative"
            >
              <div className="absolute -left-8 top-1 h-8 w-8 rounded-sm bg-forest text-white flex items-center justify-center font-heading text-xs font-semibold">
                {item.step}
              </div>
              <div className="bg-white border border-forest/10 rounded-sm p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-olive mb-1">
                  {item.coordinationFocus}
                </p>
                <h3 className="font-heading text-lg font-semibold text-forest">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
