import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeader } from "@/components/common/section-header";
import { SupplyChainJourney } from "@/components/approach/supply-chain-journey";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Connecting Every Step from Origin to Market. Explore how Aceworks orchestrates sourcing, aggregation, processing, quality assurance, logistics, and market access.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        heading="Connecting Every Step from Origin to Market."
        description="Agricultural supply chains succeed when operational stages work in sequence rather than isolation. Aceworks coordinates specialized ecosystem partners across every milestone from farm origin to commercial delivery."
      />

      {/* Interactive Supply Chain Journey */}
      <section className="bg-cream/60 py-20 lg:py-28 border-b border-forest/10">
        <div className="container">
          <Reveal className="mb-12">
            <SectionHeader
              eyebrow="Supply Chain Orchestration"
              heading="One Integrated Workflow Across Six Operational Stages."
              description="Select any stage below to inspect how sourcing, aggregation, processing, quality assurance, logistics, market access, and embedded finance interlock."
            />
          </Reveal>

          <SupplyChainJourney />
        </div>
      </section>

      {/* Orchestration Model Explanation */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial">
                <Image
                  src="/images/service-logistics.jpg"
                  alt="Coordinated agricultural cargo corridor at sunrise"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <SectionHeader
                eyebrow="Collaborative Orchestration"
                heading="Coordination Built on Specialized Ecosystem Partnerships."
              />
              <p className="mt-6 text-base text-charcoal/80 leading-relaxed">
                Rather than operating disconnected silos, Aceworks serves as the
                coordinating commercial layer linking origin producer networks
                with regional collection partners, specialized processing
                operators, quality verification specialists, freight providers,
                and trade finance institutions.
              </p>
              <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
                This partnership-driven orchestration model enables disciplined
                standards, adaptable regional capacity, and clear accountability
                from origin intake through final buyer fulfillment—without
                duplicating physical infrastructure.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-forest/10">
                <div className="p-4 bg-cream/70 rounded-sm border border-forest/10">
                  <h3 className="font-heading text-base font-semibold text-forest">
                    Shared Visibility
                  </h3>
                  <p className="mt-1.5 text-sm text-charcoal/75 leading-relaxed">
                    Structured handoff milestones align expectations between
                    origin partners and commercial buyers.
                  </p>
                </div>
                <div className="p-4 bg-cream/70 rounded-sm border border-forest/10">
                  <h3 className="font-heading text-base font-semibold text-forest">
                    Specification Discipline
                  </h3>
                  <p className="mt-1.5 text-sm text-charcoal/75 leading-relaxed">
                    Preparation and quality checks are mapped directly to buyer
                    grade and compliance criteria.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Work Together"
        heading="Align Your Supply Chain With Aceworks."
        description="Connect with our team to discuss origin sourcing, commercial off-take, or ecosystem collaboration."
        buttonLabel="Start a Conversation"
        buttonHref="/contact"
        secondaryLabel="Explore Our Impact"
        secondaryHref="/impact"
      />
    </>
  );
}
