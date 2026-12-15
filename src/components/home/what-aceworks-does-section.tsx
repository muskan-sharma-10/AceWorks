import React from "react";
import Image from "next/image";
import { SYSTEM_PILLARS } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem, ImageReveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import { ServiceIcon } from "@/components/common/service-icon";

export function WhatAceworksDoesSection() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-forest/10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeader
                eyebrow="What Aceworks Does"
                heading="Building the Systems Behind Better Agricultural Commerce."
              />
              <p className="mt-6 text-base sm:text-lg text-charcoal/85 leading-relaxed">
                Aceworks develops and operates managed systems for B2B agri-food
                commerce. Its model spans sourcing and aggregation, transportation
                and warehousing, processing and packaging, quality and
                certification support, marketing and fulfillment, and capital
                enhancement solutions.
              </p>
              <div className="mt-8 p-6 bg-cream border border-forest/10 rounded-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-2">
                  Core Positioning
                </p>
                <p className="text-sm text-charcoal/85 leading-relaxed">
                  Origin-facing agri-commerce systems for responsible sourcing,
                  value-chain coordination, and better market realization.
                </p>
              </div>
            </Reveal>
            <ImageReveal className="mt-6 relative aspect-[16/10] w-full rounded-sm border border-forest/10 shadow-card">
              <Image
                src="/Website Pics/Copy of Harvest of Black Grapes for Raisin.jpg"
                alt="Producer harvesting fresh black grapes for raisin preparation at origin"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>

          <div className="lg:col-span-7">
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {SYSTEM_PILLARS.map((pillar) => (
                <StaggerItem key={pillar.number}>
                  <div className="group h-full bg-cream/55 border border-forest/10 rounded-sm overflow-hidden transition-all duration-300 hover:bg-white hover:border-forest/25 hover:shadow-card flex flex-col">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
                      <Image
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-6 flex-1">
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-forest text-white">
                          <ServiceIcon name={pillar.iconName} className="h-4 w-4" />
                        </span>
                        <span className="text-xs font-semibold tracking-[0.18em] text-olive">
                          {pillar.number}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-forest">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
