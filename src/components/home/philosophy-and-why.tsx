import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WHY_ACEWORKS } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import { ServiceIcon } from "@/components/common/service-icon";

export function PhilosophySection() {
  return (
    <section className="bg-cream py-20 lg:py-28 border-b border-forest/10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              eyebrow="Our Philosophy"
              heading="Building a More Connected Agricultural Ecosystem."
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-5">
            <p className="text-lg sm:text-xl font-heading font-medium text-forest leading-relaxed">
              Durable agricultural commerce depends on the strength of the
              connections between the people who grow, the partners who prepare
              and move produce, and the buyers who bring it to global markets.
            </p>
            <p className="text-base text-charcoal/80 leading-relaxed">
              When origin producers lack organized access, quality consistency
              suffers and buyers face unreliable supply. Conversely, when
              supply chain operations are integrated around clear standards,
              shared visibility, and aligned incentives, every participant gains
              resilience.
            </p>
            <p className="text-base text-charcoal/80 leading-relaxed">
              Aceworks exists to strengthen that middle—orchestrating sourcing,
              preparation, quality verification, logistics, and embedded
              financial coordination so responsible agriculture translates into
              lasting commercial opportunity.
            </p>
            <div className="pt-2">
              <Link
                href="/impact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-olive transition-colors"
              >
                <span>Explore Our Impact Principles</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function WhyAceworksSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container">
        <Reveal className="mb-14">
          <SectionHeader
            eyebrow="Why Aceworks"
            heading="Built for Trust, Execution, and Supply Continuity."
            description="Four operational commitments that define how we coordinate value across origin networks and international markets."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_ACEWORKS.map((item) => (
            <StaggerItem key={item.number}>
              <div className="group h-full bg-cream/55 border border-forest/10 rounded-sm p-7 transition-all duration-300 hover:bg-white hover:border-forest/25 hover:shadow-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-forest text-white transition-colors duration-300 group-hover:bg-gold group-hover:text-forest">
                      <ServiceIcon name={item.iconName} className="h-5 w-5" />
                    </span>
                    <span className="font-heading text-xs font-semibold tracking-[0.18em] text-olive">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-charcoal/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
