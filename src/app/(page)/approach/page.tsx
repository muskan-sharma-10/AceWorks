import type { Metadata } from "next";
import Image from "next/image";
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
    image: "/Website Pics/Copy of Carrying Coconut on Shoulders.jpg",
    imageAlt: "Farmer carrying harvested coconuts across coastal origin farm",
  },
  {
    number: "02",
    title: "Better Timing of Sale",
    description:
      "Supporting stocking and connections to financial institutions so producers have better options for timing of sale.",
    image: "/Website Pics/Copy of Cashew Kernel from Bag.jpg",
    imageAlt: "Stocked and sorted cashew kernels prepared for scheduled release",
  },
  {
    number: "03",
    title: "Responsible Production Standards",
    description:
      "Aligning origin cultivation and post-harvest handling with sustainable, market-recognised agricultural practices.",
    image: "/Website Pics/Copy of Grape Vineyard.jpg",
    imageAlt: "Maintained agricultural vineyard supporting responsible cultivation",
  },
  {
    number: "04",
    title: "Value Addition",
    description:
      "Enabling primary processing and value addition near origin so higher commercial value stays connected to producers.",
    image: "/Website Pics/Copy of Jute Processing.jpg",
    imageAlt: "Rural workers conducting origin-level primary processing and fibre preparation",
  },
  {
    number: "05",
    title: "Transparent Market Connections",
    description:
      "Establishing transparent and fair terms of exchange, traceability, and quality alignment between producers and buyers.",
    image: "/Website Pics/Copy of Foodhall Vasant Kunj New Delhi 2.jpg",
    imageAlt: "Conscious retail aisles connecting transparent origin supply to market demand",
  },
  {
    number: "06",
    title: "Multi-Stakeholder Cooperation",
    description:
      "Orchestrating FPOs, micro-processors, logistics partners, financial institutions, and conscious buyers in one aligned system.",
    image: "/Website Pics/Copy of Brainstorming & Planning.jpg",
    imageAlt: "Multi-stakeholder coordination and collaborative ecosystem planning",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        heading="Bridging the Missing Middle."
        description="Responsible producers face structural barriers in weak supply-chain middles while buyers seek reliability, traceability, quality, and choice. Aceworks coordinates the missing operational middle so both sides thrive."
        asideImage="/Website Pics/Copy of Harvest of Black Grapes for Raisin.jpg"
        asideAlt="Producer harvesting black grapes for raisin preparation at origin"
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
            <Reveal className="lg:col-span-5 bg-cream border border-forest/12 rounded-sm overflow-hidden flex flex-col">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
                <Image
                  src="/Website Pics/Copy of Farmer Reflecting in Makeshift Shed.jpg"
                  alt="Indian smallholder farmer beside origin field crops"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 flex-1">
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
              </div>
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
              className="lg:col-span-5 bg-cream border border-forest/12 rounded-sm overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
                <Image
                  src="/Website Pics/Copy of Foodhall Vasant Kunj New Delhi 1.jpg"
                  alt="Organized food retail market displaying curated agricultural produce for buyers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 flex-1">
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
                    "Support for round-the-year supply arrangements and transparent pricing",
                    "Better visibility and traceability of supplied origin produce",
                    "Alignment on buyer quality expectations, traceability, and supply requirements",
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
              </div>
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
                <div className="group h-full bg-white border border-forest/10 rounded-sm overflow-hidden transition-colors duration-300 hover:border-forest/25 flex flex-col">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-7 flex-1">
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
              eyebrow="Value-Chain Coordination"
              heading="From Origin to Market: Value-Chain Coordination."
              description="Explore how Aceworks coordinates ecosystem partners across each stage of the agri-food value chain."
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
