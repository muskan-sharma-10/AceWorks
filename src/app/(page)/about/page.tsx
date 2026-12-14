import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ABOUT_VALUES, BRAND } from "@/data/site-content";
import {
  ImageReveal,
  MaskedTextReveal,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Building Connections That Create Lasting Value. Learn about Aceworks—our vision, mission, philosophy, and origin-facing agri-commerce systems bridging the missing middle.",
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
              <MaskedTextReveal immediate delay={0.08}>
                <h1 className="font-heading display-page font-bold text-forest text-balance">
                  Building Connections That Create Lasting Value.
                </h1>
              </MaskedTextReveal>
              <p className="mt-6 text-lg text-charcoal/80 leading-relaxed">
                {BRAND.supportingPositioning}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/solutions"
                  className="group inline-flex items-center gap-2 bg-forest text-white px-6 py-3.5 text-sm font-semibold rounded-sm hover:bg-forest-deep transition-colors"
                >
                  <span>Explore Aceworks Solutions</span>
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
              <ImageReveal
                parallax
                className="group relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial"
              >
                <Image
                  src="/images/community-india.jpg"
                  alt="Indian farming community producers inspecting agricultural produce at origin"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Who We Are */}
      <section className="bg-white py-20 lg:py-24 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <SectionHeader
                eyebrow="01 — Who We Are"
                heading="Origin-Facing Agri-Commerce & Supply Chain Orchestration."
              />
            </Reveal>
            <Reveal
              delay={0.1}
              className="lg:col-span-7 space-y-5 text-base sm:text-lg text-charcoal/85 leading-relaxed"
            >
              <p>
                Aceworks is an origin-facing agri-commerce company that develops
                and operates managed systems for B2B agri-food commerce. Rather
                than acting as a passive trading intermediary or generic
                technology platform, we coordinate the real operational layers
                between origin growers and institutional demand.
              </p>
              <p>
                Our work spans responsible sourcing, aggregation, primary
                processing and packaging, quality and certification support,
                transportation and warehousing coordination, marketing and
                fulfillment, and capital enhancement solutions—creating structured
                pathways that serve both producers and conscious buyers.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Why Aceworks Exists */}
      <section className="bg-cream py-20 lg:py-24 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="02 — Why Aceworks Exists"
                heading="Bridging the Missing Middle."
              />
              <p className="mt-6 text-base sm:text-lg text-charcoal/85 leading-relaxed">
                Responsible producers are often unable to capture the value of
                responsible production because the supply-chain middle is weak.
                Buyers want reliability, traceability, quality, and choice.
                Producers need better timing, better channels, better forms of
                sale, and more appropriate support systems. Aceworks exists to
                bridge that gap.
              </p>
            </Reveal>
            <div className="lg:col-span-6">
              <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-card">
                <Image
                  src="/images/intro-bridging.jpg"
                  alt="Sorted agricultural produce in woven sacks undergoing quality inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Vision & 4. Our Mission */}
      <section className="bg-white py-20 lg:py-24 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="bg-cream border border-forest/12 rounded-sm p-8 sm:p-10 lg:p-12">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="h-[1px] w-5 bg-gold" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                  03 — Our Vision
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-forest leading-snug">
                {BRAND.vision}
              </h2>
              <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
                We envision agri-food systems in which responsible growers enjoy
                real agency over how and when they participate in markets, and
                conscious buyers can choose traceable, responsibly produced
                commodities without compromise.
              </p>
            </Reveal>

            <Reveal
              delay={0.1}
              className="bg-forest text-cream border border-forest rounded-sm p-8 sm:p-10 lg:p-12"
            >
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="h-[1px] w-5 bg-gold" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  04 — Our Mission
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white leading-snug">
                Origin-facing systems built for fairer market realization.
              </h2>
              <p className="mt-4 text-base text-cream/85 leading-relaxed">
                {BRAND.mission}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Our Philosophy & 6. The Missing Middle */}
      <section className="bg-cream py-20 lg:py-28 border-b border-forest/10">
        <div className="container space-y-24">
          {/* 5. Our Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-card">
                <Image
                  src="/images/connect-producers.jpg"
                  alt="Origin producers collaborating in terraced agricultural highlands"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
            <Reveal className="lg:col-span-6 order-1 lg:order-2">
              <SectionHeader
                eyebrow="05 — Our Philosophy"
                heading="Shared Resilience Through Responsible Production & Fair Value."
              />
              <p className="mt-6 text-base text-charcoal/80 leading-relaxed">
                Lasting agricultural progress cannot be built on extractive,
                short-term transactions. When value chains prioritise
                transparency, responsible cultivation, and equitable value
                realization, both origin communities and commercial buyers become
                stronger.
              </p>
              <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
                Our philosophy emphasises multi-stakeholder collaboration—aligning
                FPOs, micro and small processors, logistics operators,
                institutions, and conscious buyers around mutually beneficial
                outcomes.
              </p>
            </Reveal>
          </div>

          {/* 6. The Missing Middle */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="06 — The Missing Middle"
                heading="Turning Disconnected Handoffs Into Coordinated Continuity."
              />
              <p className="mt-6 text-base text-charcoal/80 leading-relaxed">
                Between dedicated agricultural producers and quality-focused
                institutional buyers sits a structural gap: weak local
                aggregation, insufficient storage and primary processing,
                missing quality verification, and limited working capital.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Improving producer choice across channels, timing, and value-added sale formats",
                  "Coordinating grading, traceability, and certification support for buyers",
                  "Connecting regional warehousing, logistics, and capital partners into one workflow",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base text-charcoal/85"
                  >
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
                  src="/images/service-aggregation.jpg"
                  alt="Organized regional aggregation hub with woven produce sacks on pallets"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container">
          <Reveal className="mb-14">
            <SectionHeader
              eyebrow="07 — Our Values"
              heading="Principles Guiding Every Partnership."
              description="Fair value realization, responsible production, transparent transactions, and collaborative value chains form the foundation of how Aceworks operates."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_VALUES.map((val, idx) => (
              <StaggerItem key={val.title}>
                <div className="bg-cream/60 border border-forest/10 rounded-sm p-8 h-full transition-colors duration-300 hover:bg-white hover:border-forest/25">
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

      {/* 8. Partnership CTA */}
      <CtaBanner
        eyebrow="08 — Partnership"
        heading="Collaborate With Aceworks Across Origin and Market."
        description="Whether you represent a producer organisation, processing enterprise, institutional buyer, or ecosystem partner, we welcome structured partnership conversations."
        buttonLabel="Partner With Us"
        buttonHref="/contact"
        secondaryLabel="Explore Our Solutions"
        secondaryHref="/solutions"
      />
    </>
  );
}
