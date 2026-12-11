import type { Metadata } from "next";
import { HeroSection } from "@/components/home/hero-section";
import { IntroSection } from "@/components/home/intro-section";
import { EcosystemGridSection } from "@/components/home/ecosystem-grid-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { WhoWeConnectSection } from "@/components/home/who-we-connect-section";
import {
  PhilosophySection,
  WhyAceworksSection,
} from "@/components/home/philosophy-and-why";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "ACEWORKS | From Origin to Opportunity",
  description:
    "Connecting responsible producers with conscious buyers through an integrated agri-commerce and supply chain ecosystem.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <EcosystemGridSection />
      <HowItWorksSection />
      <WhoWeConnectSection />
      <PhilosophySection />
      <WhyAceworksSection />
      <CtaBanner />
    </>
  );
}
