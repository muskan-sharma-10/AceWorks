import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { IntroSection } from "@/components/home/intro-section";
import { WhatAceworksDoesSection } from "@/components/home/what-aceworks-does-section";
import { SolutionsGridSection } from "@/components/home/solutions-grid-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { WhoWeServeSection } from "@/components/home/who-we-serve-section";
import { FocusAreasSection } from "@/components/home/focus-areas-section";
import { BrandPhilosophySection } from "@/components/home/philosophy-and-why";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "ACEWORKS | Bridging the Missing Middle in Responsible Agri-Food Systems",
  description:
    "Aceworks builds origin-facing agri-commerce systems that help responsible producers participate in better markets through aggregation, quality assurance, value addition, logistics, market access, and embedded finance.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <WhatAceworksDoesSection />
      <SolutionsGridSection />
      <HowItWorksSection />
      <WhoWeServeSection />
      <FocusAreasSection />
      <BrandPhilosophySection />
      <CtaBanner
        eyebrow="Partner With Aceworks"
        heading="Let's Build Better Agri-Food Value Chains."
        description="Partner with Aceworks to create meaningful connections between responsible producers and conscious buyers."
        buttonLabel="Explore Our Solutions"
        buttonHref="/solutions"
        secondaryLabel="Get in Touch"
        secondaryHref="/contact"
      />
    </>
  );
}
