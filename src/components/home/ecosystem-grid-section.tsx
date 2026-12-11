import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_ECOSYSTEM_CARDS } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import { ServiceIcon } from "@/components/common/service-icon";

export function EcosystemGridSection() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-forest/10">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <Reveal>
            <SectionHeader
              eyebrow="Our Ecosystem"
              heading="An Integrated Ecosystem. One Connected Journey."
              description="Seven interconnected capabilities designed to simplify agricultural trade and deliver repeatable confidence from origin to destination."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/ecosystem"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest/30 pb-1 hover:border-forest transition-colors shrink-0"
            >
              <span>View Full Ecosystem</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {HOME_ECOSYSTEM_CARDS.map((card) => (
            <StaggerItem key={card.id}>
              <Link
                href={`/ecosystem#${card.id}`}
                className="group flex flex-col h-full bg-cream/60 border border-forest/10 rounded-sm overflow-hidden transition-all duration-300 hover:bg-white hover:border-forest/25 hover:shadow-editorial"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/35 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center justify-center bg-cream/95 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-forest rounded-sm">
                    {card.number}
                  </span>
                </div>

                <div className="p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-forest/8 text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-white">
                        <ServiceIcon name={card.iconName} className="h-4 w-4" />
                      </span>
                      <h3 className="font-heading text-xl font-semibold text-forest">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-[15px] text-charcoal/80 leading-relaxed">
                      {card.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-forest/10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-olive group-hover:text-forest transition-colors">
                    <span>Explore Capability</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
