import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";

export function IntroSection() {
  return (
    <section className="bg-cream py-20 lg:py-28 border-b border-forest/10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              eyebrow="Our Purpose"
              heading="Bridging the Missing Middle."
            />
            <p className="mt-6 text-base sm:text-lg text-charcoal/85 leading-relaxed">
              Aceworks bridges the gap between responsible producers and
              conscious buyers by creating an integrated ecosystem that
              simplifies agricultural trade, strengthens supply chains and
              enables sustainable growth.
            </p>
            <p className="mt-4 text-base text-charcoal/75 leading-relaxed">
              Across global agricultural corridors, capability gaps between
              origin cultivation and institutional buyer expectations often
              create friction. By coordinating sourcing, aggregation,
              processing, quality assurance, logistics, market access, and
              embedded finance, we turn fragmented handoffs into structured
              continuity.
            </p>
            <div className="mt-8 pt-6 border-t border-forest/12 flex flex-wrap items-center gap-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-olive transition-colors"
              >
                <span>Discover Who We Are</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/approach"
                className="group inline-flex items-center gap-2 text-sm font-medium text-charcoal/80 hover:text-forest transition-colors"
              >
                <span>See Our Approach</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial">
              <Image
                src="/images/intro-bridging.jpg"
                alt="Agronomist inspecting green coffee beans in woven sacks inside an origin collection facility"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
