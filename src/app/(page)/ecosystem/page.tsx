import type { Metadata } from "next";
import { Check } from "lucide-react";
import { ECOSYSTEM_STAKEHOLDER_GROUPS } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeader } from "@/components/common/section-header";
import { EcosystemDiagram } from "@/components/ecosystem/ecosystem-diagram";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/reveal";
import { ServiceIcon } from "@/components/common/service-icon";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "Our Ecosystem",
  description:
    "Unlocking Value Through Collaborative Ecosystems. Discover how Aceworks coordinates Producer Communities, Supply Chain Partners, Institutional Partners, and Market Partners.",
};

export default function EcosystemPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Ecosystem"
        heading="Unlocking Value Through Collaborative Ecosystems."
        description="Sustainable agricultural commerce requires far more than bilateral trades. Aceworks coordinates producer communities, operational partners, enabling institutions, and conscious buyers into collaborative and mutually beneficial value chains."
      />

      {/* Interactive Ecosystem Hub Diagram */}
      <section className="bg-cream/60 py-20 lg:py-24 border-b border-forest/10">
        <div className="container">
          <Reveal className="mb-12">
            <SectionHeader
              eyebrow="Interconnected Architecture"
              heading="Four Stakeholder Pillars Coordinated Through One Hub."
              description="Select any stakeholder pillar in the diagram to inspect the participants Aceworks brings together across origin and market."
            />
          </Reveal>

          <EcosystemDiagram />
        </div>
      </section>

      {/* Detailed Stakeholder Grid */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container">
          <Reveal className="mb-14">
            <SectionHeader
              eyebrow="Ecosystem Participants"
              heading="Who Participates Across the Aceworks Network."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ECOSYSTEM_STAKEHOLDER_GROUPS.map((group) => (
              <StaggerItem key={group.id}>
                <div className="h-full bg-cream/55 border border-forest/12 rounded-sm p-8 sm:p-9">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-forest text-white">
                        <ServiceIcon name={group.iconName} className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive block">
                          Group {group.code}
                        </span>
                        <h3 className="font-heading text-2xl font-semibold text-forest">
                          {group.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed mb-6">
                    {group.summary}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-forest/10">
                    {group.stakeholders.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-forest font-medium"
                      >
                        <Check
                          className="h-3.5 w-3.5 text-olive shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaBanner
        eyebrow="Ecosystem Collaboration"
        heading="Join a Collaborative Agri-Food Value Chain."
        description="Whether you are a producer organisation, processing enterprise, institutional partner, or commercial buyer, explore how we can work together."
        buttonLabel="Partner With Us"
        buttonHref="/contact"
        secondaryLabel="Explore Solutions"
        secondaryHref="/solutions"
      />
    </>
  );
}
