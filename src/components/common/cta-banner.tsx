import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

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
  heading = "Let's Build a Better Agri-Commerce Ecosystem.",
  description = "Whether you're a producer, buyer or ecosystem partner, let's create meaningful connections.",
  buttonLabel = "Get in Touch",
  buttonHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-forest py-24 lg:py-32">
      <Image
        src="/images/cta-forest-origin.jpg"
        alt="Lush highland agricultural canopy in mist"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/75"
        aria-hidden="true"
      />
      <div className="container relative z-10">
        <Reveal className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
              {eyebrow}
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.1] tracking-tight text-balance">
            {heading}
          </h2>
          <p className="mt-6 text-base sm:text-lg text-cream/85 leading-relaxed max-w-2xl">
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
    </section>
  );
}
