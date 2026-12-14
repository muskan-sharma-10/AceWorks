import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";

export function BrandPhilosophySection() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <ImageReveal
              parallax
              className="group relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial"
            >
              <Image
                src="/images/intro-bridging.jpg"
                alt="Quality inspection of sorted agricultural produce at origin collection center"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </ImageReveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow="Brand Philosophy"
              heading="Unlocking the Power of Choice."
            />
            <p className="text-lg sm:text-xl font-heading font-semibold text-forest leading-relaxed">
              Unlocking the power of choice for conscious customers and
              responsible producers.
            </p>
            <p className="text-base text-charcoal/80 leading-[1.72]">
              True choice in agricultural commerce relies on dependable systems.
              When producers have access to transparent market channels,
              appropriate storage and processing, and well-timed financial
              support, they gain real agency over how, when, and in what form
              they sell their harvest.
            </p>
            <p className="text-base text-charcoal/80 leading-[1.72]">
              Simultaneously, when supply chains preserve traceability, quality
              integrity, and origin identity, conscious buyers can choose
              responsibly sourced commodities with confidence—creating shared,
              durable outcomes across the agricultural ecosystem.
            </p>
            <div className="pt-2 flex flex-wrap gap-6">
              <Link
                href="/impact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-olive transition-colors"
              >
                <span>Explore Our Impact</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 text-sm font-medium text-charcoal/80 hover:text-forest transition-colors"
              >
                <span>View Sourcing Categories</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
