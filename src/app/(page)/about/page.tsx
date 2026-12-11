import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ABOUT_VALUES } from "@/data/site-content";
import { ImageReveal, Reveal, StaggerContainer, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Built Around Origin. Connected to Opportunity. Learn about Aceworks—our vision, mission, philosophy, and approach to bridging the missing middle in agri-commerce.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-cream pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-24 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 mb-5">
                <span className="h-[1px] w-7 bg-gold inline-block" aria-hidden="true" />
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-olive">
                  About Aceworks
                </span>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-forest leading-[1.08] tracking-tight text-balance">
                Built Around Origin. Connected to Opportunity.
              </h1>
              <p className="mt-6 text-lg text-charcoal/80 leading-relaxed">
                Aceworks is an origin-facing agri-commerce and supply chain
                orchestration company dedicated to connecting responsible
                producers with conscious institutional buyers.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/ecosystem"
                  className="group inline-flex items-center gap-2 bg-forest text-white px-6 py-3.5 text-sm font-semibold rounded-sm hover:bg-forest-deep transition-colors"
                >
                  <span>Explore Our Ecosystem</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center border border-forest/25 px-6 py-3.5 text-sm font-semibold text-forest rounded-sm hover:bg-forest/5 transition-colors"
                >
                  Partner With Us
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial">
                <Image
                  src="/images/hero-origin.jpg"
                  alt="Terraced green agricultural landscape at origin"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-20 lg:py-28 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <SectionHeader
                eyebrow="Who We Are"
                heading="Orchestrating Trust Across Agricultural Value Chains."
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 space-y-5 text-base sm:text-lg text-charcoal/85 leading-relaxed">
              <p>
                Modern agricultural trade requires more than matching supply and
                demand on a screen. Between the field and the buyer lies an
                intricate sequence of aggregation, preparation, quality
                verification, documentation, transit, and financial settlement.
              </p>
              <p>
                Aceworks operates as an integrated agri-commerce and supply
                chain orchestration partner. By working closely with origin
                producer networks, specialized processing and logistics partners,
                and conscious commercial buyers, we organize each step into a
                coherent, reliable commercial flow.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-cream py-20 lg:py-28 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="bg-white border border-forest/12 rounded-sm p-8 sm:p-10 lg:p-12">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="h-[1px] w-5 bg-gold" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                  Our Vision
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-forest leading-snug">
                Connected agricultural commerce where origin integrity and global
                market opportunity thrive together.
              </h2>
              <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
                We envision agricultural trade systems in which responsible
                producers have dependable access to organized markets, and
                conscious buyers can source with complete confidence in quality,
                continuity, and provenance.
              </p>
            </Reveal>

            <Reveal
              delay={0.1}
              className="bg-forest text-cream border border-forest rounded-sm p-8 sm:p-10 lg:p-12"
            >
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="h-[1px] w-5 bg-gold" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Our Mission
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white leading-snug">
                Bridging origin capability and buyer demand through structured
                supply chain integration.
              </h2>
              <p className="mt-4 text-base text-cream/85 leading-relaxed">
                Our mission is to simplify and strengthen agricultural trade by
                orchestrating sourcing, aggregation, processing, quality
                assurance, logistics, market access, and embedded finance within
                one unified ecosystem.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Philosophy & Bridging the Missing Middle */}
      <section className="bg-white py-20 lg:py-28 border-b border-forest/10">
        <div className="container space-y-24">
          {/* Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-card">
                <Image
                  src="/images/connect-producers.jpg"
                  alt="Agricultural producers reviewing freshly harvested crops in daylight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
            <Reveal className="lg:col-span-6 order-1 lg:order-2">
              <SectionHeader
                eyebrow="Our Philosophy"
                heading="Resilient Supply Chains Begin With Alignment at Origin."
              />
              <p className="mt-6 text-base text-charcoal/80 leading-relaxed">
                Agricultural commerce is strongest when every participant in the
                chain operates with clear standards and shared visibility. Rather
                than treating origin communities as distant suppliers, we place
                origin readiness at the center of commercial execution.
              </p>
              <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
                By aligning post-harvest handling, quality protocols, and trade
                timelines with buyer requirements from the start, we help
                preserve crop value and eliminate avoidable friction.
              </p>
            </Reveal>
          </div>

          {/* Bridging the Missing Middle */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="Bridging the Missing Middle"
                heading="Turning Fragmented Handoffs Into One Seamless Flow."
              />
              <p className="mt-6 text-base text-charcoal/80 leading-relaxed">
                In many agricultural markets, producers grow valuable crops while
                buyers seek dependable, specification-grade supply—yet the
                operational middle between them remains disconnected.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Coordinated sourcing and lot consolidation across regional networks",
                  "Structured preparation and quality verification before dispatch",
                  "Synchronized logistics and embedded financial enablement",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-charcoal/85">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-forest/10 text-forest">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <div className="lg:col-span-6">
              <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-card">
                <Image
                  src="/images/intro-bridging.jpg"
                  alt="Sorted agricultural produce sacks ready for coordinated quality inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="container">
          <Reveal className="mb-14">
            <SectionHeader
              eyebrow="Our Core Values"
              heading="Principles That Guide Every Partnership."
              description="Our operating culture is anchored in transparency, execution discipline, and enduring commercial alignment."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_VALUES.map((val, idx) => (
              <StaggerItem key={val.title}>
                <div className="bg-white border border-forest/10 rounded-sm p-8 h-full transition-colors duration-300 hover:border-forest/25">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold block mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-forest">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-charcoal/80 leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CtaBanner
        eyebrow="Partnership"
        heading="Collaborate Across Origin and Market."
        description="Explore how Aceworks works alongside producers, commercial buyers, and supply chain partners."
        buttonLabel="Partner With Us"
        buttonHref="/contact"
        secondaryLabel="View Our Approach"
        secondaryHref="/approach"
      />
    </>
  );
}
