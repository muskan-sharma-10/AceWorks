import type { Metadata } from "next";
import { ECOSYSTEM_STAKEHOLDER_GROUPS } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeader } from "@/components/common/section-header";
import { EcosystemDiagram } from "@/components/ecosystem/ecosystem-diagram";
import { Reveal } from "@/components/motion/reveal";
import {
  StackingDeck,
  type StackingCardItem,
  type StackingCardTheme,
} from "@/components/motion/stacking-deck";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "Our Ecosystem",
  description:
    "Unlocking Value Through Collaborative Ecosystems. Discover how Aceworks coordinates Producer Communities, Supply Chain Partners, Institutional Partners, and Market Partners.",
};

const STAKEHOLDER_CARD_MEDIA: Record<string, { image: string; alt: string }> = {
  "producer-communities": {
    image: "/Website Pics/Copy of Carrying Coconut on Shoulders.jpg",
    alt: "Coastal producer carrying harvested coconuts at origin",
  },
  "supply-chain-partners": {
    image: "/Website Pics/Copy of Cashew Strip for Packaging.jpg",
    alt: "Sorted cashew kernels prepared by primary processing and packaging partners",
  },
  "institutional-partners": {
    image: "/Website Pics/Copy of Brainstorming & Planning.jpg",
    alt: "Institutional, development, and financial partner coordination for agri-food ecosystems",
  },
  "market-partners": {
    image: "/Website Pics/Copy of Foodhall Vasant Kunj New Delhi 2.jpg",
    alt: "Institutional buyers, importers, processors, and retail brands",
  },
};

const STAKEHOLDER_THEMES: StackingCardTheme[] = [
  "forest",
  "cream",
  "olive",
  "white",
];

export default function EcosystemPage() {
  const stackingCards: StackingCardItem[] = ECOSYSTEM_STAKEHOLDER_GROUPS.map(
    (group, idx) => {
      const media = STAKEHOLDER_CARD_MEDIA[group.id];
      return {
        id: group.id,
        number: group.code,
        eyebrow: `Stakeholder Group ${group.code}`,
        title: group.title,
        description: group.summary,
        bullets: group.stakeholders,
        image: media.image,
        imageAlt: media.alt,
        iconName: group.iconName,
        ctaLabel: "Collaborate With Aceworks",
        ctaHref: "/contact",
        theme: STAKEHOLDER_THEMES[idx % STAKEHOLDER_THEMES.length],
      };
    }
  );

  return (
    <>
      <PageHero
        eyebrow="Unlocking Value for Stakeholders"
        heading="Unlocking Value Through Collaborative Ecosystems."
        description="Aceworks is committed to demonstrating the innate strengths of collaborative value chain structures which create win-win outcomes for all key stakeholders in the agricultural ecosystem."
        asideImage="/Website Pics/Copy of Honeybee on Wild Flower.jpg"
        asideAlt="Pollinator interacting with wild agricultural flora in balanced ecosystem"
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

      {/* Stacked Editorial Stakeholder Cards */}
      <section className="bg-white py-20 lg:py-28 [overflow-x:clip]">
        <div className="container">
          <Reveal className="mb-14">
            <SectionHeader
              eyebrow="Ecosystem Participants"
              heading="Who Participates Across the Aceworks Network."
              description="Scroll through the four stakeholder groups Aceworks coordinates across producer communities, supply chain partners, enabling institutions, and conscious buyers."
            />
          </Reveal>

          <StackingDeck items={stackingCards} imageSide="alternate" />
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
