"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { WHO_WE_SERVE } from "@/data/site-content";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import { ServiceIcon } from "@/components/common/service-icon";
import { cardHoverMotion } from "@/components/motion/variants";

const STAKEHOLDER_IMAGES: Record<string, { src: string; alt: string }> = {
  "01": {
    src: "/Website Pics/Copy of Farmer Couple.jpg",
    alt: "FPOs and farmer groups collaborating at origin",
  },
  "02": {
    src: "/Website Pics/Copy of Cashew Kernels in Bowl.jpg",
    alt: "Sorted cashew kernels processed for value-addition partners",
  },
  "03": {
    src: "/Website Pics/Copy of Coffee Foam Artistic.jpg",
    alt: "Quality beverage service for institutional food and hospitality buyers",
  },
  "04": {
    src: "/Website Pics/Copy of Inshell and Deshelled Walnuts.jpg",
    alt: "Graded inshell and deshelled walnuts for export-oriented procurement",
  },
  "05": {
    src: "/Website Pics/Copy of Indian Gooseberry on Tree.jpg",
    alt: "Fresh Indian gooseberry harvested directly on branch for traceable brands",
  },
};

export function WhoWeServeSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScrollTrack = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(el.scrollLeft / maxScroll);
  };

  const scrollByCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(400, el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <section className="bg-cream py-20 lg:py-28 border-b border-forest/10 overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <Reveal>
            <SectionHeader
              eyebrow="Who We Serve"
              heading="Connecting Every Part of the Ecosystem."
              description="Aceworks works with producer collectives, processing enterprises, and B2B buyers aligned around responsible origin trade."
            />
          </Reveal>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/ecosystem"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest/30 pb-1 hover:border-forest transition-colors"
            >
              <span>Explore Stakeholder Ecosystem</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                aria-label="Scroll stakeholders left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-forest/20 bg-white text-forest hover:bg-forest hover:text-white transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                aria-label="Scroll stakeholders right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-forest/20 bg-white text-forest hover:bg-forest hover:text-white transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Editorial Carousel */}
        <div
          ref={trackRef}
          onScroll={handleScrollTrack}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 -mx-1 px-1"
        >
          {WHO_WE_SERVE.map((item) => {
            const media = STAKEHOLDER_IMAGES[item.number];
            return (
              <motion.article
                key={item.number}
                whileHover={prefersReduced ? undefined : cardHoverMotion}
                className="group snap-start shrink-0 w-[85vw] sm:w-[340px] lg:w-[360px] bg-white border border-forest/12 rounded-sm overflow-hidden flex flex-col justify-between transition-shadow duration-300 hover:shadow-editorial hover:border-forest/30"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-forest-deep">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 640px) 85vw, 360px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-forest-deep/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-gold text-forest">
                        <ServiceIcon name={item.iconName} className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.18em] text-cream/90 bg-forest-deep/70 backdrop-blur-sm px-2 py-0.5 rounded-sm">
                        {item.number}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-forest leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal/80 leading-[1.68]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-forest/8">
                  <Link
                    href="/ecosystem"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-olive group-hover:text-forest transition-colors"
                  >
                    <span>See Ecosystem Role</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            );
          })}

          {/* Collaboration CTA Slide */}
          <motion.div
            whileHover={prefersReduced ? undefined : cardHoverMotion}
            className="snap-start shrink-0 w-[85vw] sm:w-[340px] lg:w-[360px]"
          >
            <Link
              href="/contact"
              className="group h-full bg-forest text-cream border border-forest rounded-sm p-8 flex flex-col justify-between transition-colors duration-300 hover:bg-forest-deep"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold block mb-4">
                  Collaboration
                </span>
                <h3 className="font-heading text-2xl font-semibold text-white leading-snug">
                  Partner Across the Value Chain
                </h3>
                <p className="mt-4 text-sm text-cream/85 leading-[1.7]">
                  Discuss how your producer organisation, processing unit,
                  financial institution, or procurement team can collaborate with
                  Aceworks.
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-cream/15 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="mt-6 flex items-center gap-4">
          <div className="h-[2px] flex-1 bg-forest/12 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold transition-all duration-150"
              style={{ width: `${Math.max(18, scrollProgress * 100)}%` }}
            />
          </div>
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-olive shrink-0">
            Drag or use arrows
          </span>
        </div>
      </div>
    </section>
  );
}
