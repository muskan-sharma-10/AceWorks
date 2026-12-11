import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";

const PANELS = [
  {
    eyebrow: "For Producers",
    statement:
      "Creating stronger connections to organised markets and supply chain opportunities.",
    supporting:
      "We help responsible producers and grower networks transition from fragmented local selling into structured commercial channels with aligned expectations and trade coordination.",
    cta: "Partner as a Producer",
    href: "/contact?type=Producer%20Partnership",
    image: "/images/connect-producers.jpg",
    imageAlt:
      "Two highland agricultural producers examining harvested crops in warm daylight",
  },
  {
    eyebrow: "For Buyers",
    statement:
      "Supporting reliable sourcing, quality assurance and supply continuity.",
    supporting:
      "We equip conscious commercial buyers, processors, and international procurement teams with specification-aligned origin supply, disciplined quality checks, and coordinated logistics.",
    cta: "Partner as a Buyer",
    href: "/contact?type=Buyer%20Partnership",
    image: "/images/connect-buyers.jpg",
    imageAlt:
      "Procurement specialist evaluating agricultural bean samples in a minimalist studio",
  },
];

export function WhoWeConnectSection() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-forest/10">
      <div className="container">
        <Reveal className="mb-12 lg:mb-14">
          <SectionHeader
            eyebrow="Who We Connect"
            heading="Two Sides of the Ecosystem. Aligned in Purpose."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PANELS.map((panel, index) => (
            <Reveal
              key={panel.eyebrow}
              delay={index * 0.1}
              className="group relative min-h-[460px] sm:min-h-[520px] rounded-sm overflow-hidden bg-forest-deep flex items-end"
            >
              <Image
                src={panel.image}
                alt={panel.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/55 to-forest-deep/15"
                aria-hidden="true"
              />
              <div className="relative z-10 p-8 sm:p-10 lg:p-12 max-w-xl">
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <span className="h-[1px] w-5 bg-gold" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    {panel.eyebrow}
                  </span>
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-white leading-snug">
                  {panel.statement}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-cream/85 leading-relaxed">
                  {panel.supporting}
                </p>
                <Link
                  href={panel.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-white transition-colors"
                >
                  <span>{panel.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
