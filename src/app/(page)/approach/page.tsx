import type { Metadata } from "next";
import { AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeader } from "@/components/common/section-header";
import { SupplyChainJourney } from "@/components/approach/supply-chain-journey";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Bridging the Missing Middle. Explore how Aceworks addresses producer constraints and institutional buyer requirements through coordinated agri-commerce systems.",
};

const APPROACH_PILLARS = [
  {
    number: "01",
    title: "Producer Choice",
    description:
      "Expanding viable commercial pathways so growers and FPOs are not locked into a single distress buyer or raw spot trade.",
  },
  {
    number: "02",
    title: "Better Timing of Sale",
    description:
      "Coordinating storage and working-capital partners so producers can avoid immediate post-harvest price troughs.",
  },
  {
    number: "03",
    title: "Responsible Production Standards",
    description:
      "Aligning origin cultivation and post-harvest handling with sustainable, market-recognised agricultural practices.",
  },
  {
    number: "04",
    title: "Value Addition",
    description:
      "Enabling primary processing, grading, value addition, and packaging near origin so higher commercial value stays connected to producers.",
  },
  {
    number: "05",
    title: "Transparent Market Connections",
    description:
      "Establishing clear quality parameters, lot records, and honest pricing frameworks between origin suppliers and buyers.",
  },
  {
    number: "06",
    title: "Multi-Stakeholder Cooperation",
    description:
      "Orchestrating FPOs, micro-processors, logistics partners, financial institutions, and conscious buyers in one aligned system.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        heading="Bridging the Missing Middle."
        description="Responsible producers face structural barriers to market participation while conscious buyers struggle to secure traceable, specification-grade supply. Aceworks coordinates the missing operational middle so both sides thrive."
      />

      {/* Problem vs Buyer Requirements & Aceworks Coordination */}
      <section className="bg-white py-20 lg:py-28 border-b border-forest/10">
        <div className="container">
          <Reveal className="mb-14">
            <SectionHeader
              eyebrow="Streamlining Agri-Food Supply Chains"
              heading="Taking Care of Both Ends of Agri-Food Supply Chains."
              description="By bringing responsible producers and conscious buyers closer through origin-facing coordination, Aceworks unlocks mutual value across the chain."
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Producer Side Challenges */}
            <Reveal className="lg:col-span-5 bg-cream border border-forest/12 rounded-sm p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-gold/20 text-forest">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive block">
                    Producer Value &amp; Needs
                  </span>
                  <h2 className="font-heading text-xl font-semibold text-forest">
                    Empowering Farmers Across the Middle
                  </h2>
                </div>
              </div>
              <p className="text-sm text-charcoal/80 mb-4 leading-relaxed">
                Without the missing middle, producers face weak aggregation,
                storage constraints, and insufficient financing—forcing premature
                sales as conventional produce. Through coordinated systems,
                farmers receive:
              </p>
              <ul className="space-y-3">
                {[
                  "Better price realization through transparent and fair terms of exchange",
                  "Increased creditworthiness of FPOs and collective organisations",
                  "Support for stocking produce to better manage periods of gluts or higher supply",
                  "Exposure and handholding to meet buyer demands such as traceability, primary value addition, and labeling",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-charcoal/85 leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Center Bridge */}
            <Reveal
              delay={0.08}
              className="lg:col-span-2 bg-forest text-cream rounded-sm p-6 flex flex-col items-center justify-center text-center"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold mb-2">
                Aceworks Bridge
              </span>
              <p className="font-heading text-lg font-semibold text-white leading-snug">
                Managed B2B Value-Chain Coordination
              </p>
              <ArrowRight
                className="h-5 w-5 text-gold my-4 rotate-90 lg:rotate-0"
                aria-hidden="true"
              />
              <p className="text-xs text-cream/80 leading-relaxed">
                Aligning aggregation, processing, quality, logistics, market
                access &amp; capital partners.
              </p>
            </Reveal>

            {/* Buyer Requirements */}
            <Reveal
              delay={0.14}
              className="lg:col-span-5 bg-cream border border-forest/12 rounded-sm p-8"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-forest text-white">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive block">
                    Buyer Value &amp; Reliability
                  </span>
                  <h2 className="font-heading text-xl font-semibold text-forest">
                    Enabling Conscious Buyers
                  </h2>
                </div>
              </div>
              <p className="text-sm text-charcoal/80 mb-4 leading-relaxed">
                Buyers require reliable supply, traceability, and choice across
                a continuum of food safety, eco-friendliness, fairness, and
                nutritional quality. Through coordinated systems, buyers gain:
              </p>
              <ul className="space-y-3">
                {[
                  "Competitive, round-the-year stable pricing and reliable supply arrangements",
                  "Better visibility and traceability of supplied origin produce",
                  "Customised supply of specific grades in stipulated lot sizes",
                  "Development of demand-driven supply chains with targeted origins, certifications, and labeling support",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-charcoal/85 leading-relaxed"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-forest mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Six Core Mechanisms */}
      <section className="bg-cream/60 py-20 lg:py-28 border-b border-forest/10">
        <div className="container">
          <Reveal className="mb-14">
            <SectionHeader
              eyebrow="Value-Chain Levers"
              heading="How Coordinated Systems Unlock Better Outcomes."
              description="Six operational principles guiding our coordination across producer collectives, processing partners, and buyers."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROACH_PILLARS.map((item) => (
              <StaggerItem key={item.number}>
                <div className="h-full bg-white border border-forest/10 rounded-sm p-7 transition-colors duration-300 hover:border-forest/25">
                  <span className="text-xs font-semibold tracking-[0.2em] text-gold block mb-3">
                    {item.number}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-charcoal/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Interactive Supply Chain Journey */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container">
          <Reveal className="mb-12">
            <SectionHeader
              eyebrow="Stage-by-Stage Orchestration"
              heading="From Origin to Fulfillment: Connected Operational Flow."
              description="Inspect how Aceworks coordinates specialized ecosystem partners across each stage without duplicating physical infrastructure."
            />
          </Reveal>

          <SupplyChainJourney />
        </div>
      </section>

      <CtaBanner
        eyebrow="Work Together"
        heading="Build Stronger Origin-to-Market Value Chains."
        description="Connect with Aceworks to align responsible sourcing, value addition, or institutional procurement."
        buttonLabel="Explore Solutions"
        buttonHref="/solutions"
        secondaryLabel="Get in Touch"
        secondaryHref="/contact"
      />
    </>
  );
}
