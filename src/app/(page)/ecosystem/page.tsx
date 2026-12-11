import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ECOSYSTEM_PAGE_SERVICES } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { ServiceIcon } from "@/components/common/service-icon";
import { CtaBanner } from "@/components/common/cta-banner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Ecosystem",
  description:
    "An Integrated Ecosystem for Agricultural Commerce — Sourcing, Aggregation, Processing, Quality Assurance, Logistics, Market Access & Embedded Finance.",
};

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Ecosystem"
        heading="An Integrated Ecosystem for Agricultural Commerce."
        description="Every stage of agricultural trade relies on the stage before it. Aceworks connects sourcing, aggregation, processing, quality assurance, logistics, market access, and embedded finance into one cohesive operational framework."
      />

      {/* Quick Anchor Navigation Strip */}
      <div className="bg-white border-b border-forest/10 sticky top-20 z-30">
        <div className="container">
          <nav
            aria-label="Ecosystem capabilities"
            className="flex items-center gap-6 overflow-x-auto py-4 text-xs sm:text-sm font-medium text-charcoal/75 whitespace-nowrap"
          >
            {ECOSYSTEM_PAGE_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="inline-flex items-center gap-2 hover:text-forest transition-colors py-1"
              >
                <span className="text-[11px] font-semibold text-gold">
                  {service.number}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Alternating Service Sections */}
      <section className="bg-white divide-y divide-forest/10">
        {ECOSYSTEM_PAGE_SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;

          return (
            <div
              key={service.id}
              id={service.id}
              className={cn(
                "py-20 lg:py-28 scroll-mt-32",
                index % 2 === 1 ? "bg-cream/60" : "bg-white"
              )}
            >
              <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  {/* Image Column */}
                  <div
                    className={cn(
                      "lg:col-span-6",
                      isReversed ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </ImageReveal>
                  </div>

                  {/* Content Column */}
                  <Reveal
                    delay={0.08}
                    className={cn(
                      "lg:col-span-6",
                      isReversed ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <div className="flex items-center gap-3.5 mb-5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-forest text-white">
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive block">
                          Pillar {service.number}
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-forest">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-lg font-medium text-forest/90 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
                      {service.detailedDescription}
                    </p>

                    <ul className="mt-7 space-y-3 pt-6 border-t border-forest/10">
                      {service.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm sm:text-base text-charcoal/85"
                        >
                          <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-olive/15 text-forest">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-olive transition-colors"
                      >
                        <span>Discuss {service.title} Solutions</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <CtaBanner
        eyebrow="Integrated Trade"
        heading="Ready to Connect Into the Ecosystem?"
        description="Whether you represent an origin producer network or an institutional buyer seeking dependable agricultural sourcing, our team is ready to align on your requirements."
        buttonLabel="Partner With Us"
        buttonHref="/contact"
        secondaryLabel="See How It Works"
        secondaryHref="/approach"
      />
    </>
  );
}
