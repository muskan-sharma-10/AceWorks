"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedTextReveal, Reveal } from "@/components/motion/reveal";

interface CtaBannerProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  eyebrow = "Partner With Us",
  heading = "Let's Build Better Agri-Food Value Chains.",
  description = "Partner with Aceworks to create meaningful connections between responsible producers and conscious buyers.",
  buttonLabel = "Get in Touch",
  buttonHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: CtaBannerProps) {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-forest py-24 lg:py-32"
    >
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="absolute inset-0 scale-105"
      >
        <Image
          src="/Website Pics/Copy of Forests Lonely Path.jpg"
          alt="Lush green forest pathway representing responsible origin landscapes"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest/95 via-forest/80 to-forest/45"
        aria-hidden="true"
      />
      <div className="container relative z-10">
        <div className="max-w-3xl">
          <Reveal y={12}>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                {eyebrow}
              </span>
            </div>
          </Reveal>
          <MaskedTextReveal>
            <h2 className="font-heading display-section font-bold text-white text-balance">
              {heading}
            </h2>
          </MaskedTextReveal>
          <Reveal delay={0.12}>
            <p className="mt-6 text-base sm:text-lg text-cream/85 leading-[1.7] max-w-2xl">
              {description}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={buttonHref}
                className="group inline-flex items-center gap-2.5 bg-gold px-7 py-3.5 text-sm font-semibold text-forest rounded-sm transition-all duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
              >
                <span>{buttonLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center gap-2 border border-cream/35 px-7 py-3.5 text-sm font-medium text-white rounded-sm transition-colors duration-300 hover:border-white hover:bg-white/10"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
