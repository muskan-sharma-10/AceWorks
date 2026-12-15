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
import { ClientVideo } from "@/components/common/client-video";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Empowering Farmers. Enabling Buyers. Bridging the Missing Middle and unlocking the power of choice for conscious customers and responsible producers through synergistic agri-food ecosystems.",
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
                  Empowering Farmers. Enabling Buyers.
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
                  src="/Website Pics/Copy of Farmer Couple.jpg"
                  alt="Indian farming couple smiling together in agricultural community"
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

      {/* 1. Bridging the Missing Middle */}
      <section className="bg-white py-20 lg:py-24 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <SectionHeader
                  eyebrow="01 — Core Positioning"
                  heading="Bridging the Missing Middle."
                />
              </Reveal>
              <ImageReveal className="relative aspect-[16/10] w-full rounded-sm border border-forest/10 shadow-card">
                <Image
                  src="/Website Pics/Copy of Forests_Autumn.jpg"
                  alt="Forest-fringe woodland landscape bordering agricultural origin regions"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
            <Reveal
              delay={0.1}
              className="lg:col-span-7 space-y-5 text-base sm:text-lg text-charcoal/85 leading-relaxed"
            >
              <p>{BRAND.coreDefinition}</p>
              <p>
                Aceworks focuses on supporting farmers in remote and tribal
                areas, women farmers, differently-abled farmers, and
                smallholders—alongside FPOs and partner enterprises—through
                stocking, processing, marketing, logistics, quality assurance,
                and year-round supply arrangements aligned with market demand.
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
                heading="Why Aceworks Exists"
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
                  src="/Website Pics/Copy of Coconut Harvesting from Tree.jpg"
                  alt="Farmer climbing palm tree harvesting coconuts at origin"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Vision & 4. Inclusive Business Model */}
      <section className="bg-white py-20 lg:py-24 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal className="bg-cream border border-forest/12 rounded-sm overflow-hidden flex flex-col">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
                <Image
                  src="/Website Pics/Copy of Green Fields with Fresh Crops.jpg"
                  alt="Green agricultural fields symbolizing responsible cultivation and conscious supply"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10 lg:p-12 flex-1">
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
                  Sustainability across food safety, eco-friendliness, equity,
                  fairness, transparency, and nutritional quality spans a
                  continuum. Aceworks works to unleash a virtuous cycle of
                  responsible production and conscious consumption for producers
                  and buyers across global markets.
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="bg-forest text-cream border border-forest rounded-sm overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-forest-deep">
                <Image
                  src="/Website Pics/Copy of Carrying Coconut on Shoulders.jpg"
                  alt="Indian coastal farmer carrying harvested coconuts across origin farmland"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 sm:p-10 lg:p-12 flex-1">
                <div className="inline-flex items-center gap-2.5 mb-4">
                  <span className="h-[1px] w-5 bg-gold" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    04 — Business Model
                  </span>
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white leading-snug">
                  Inclusive Business Model.
                </h2>
                <p className="mt-4 text-base text-cream/85 leading-relaxed">
                  Rooted in the trusteeship model of Mahatma Gandhi and the
                  &ldquo;social business&rdquo; model of Nobel laureate Dr.
                  Muhammad Yunus, Aceworks strives to unlock latent value for
                  producer collectives and ultimate consumers through eco-friendly,
                  traceable, fair, safe agri-food produce.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Unlocking Value through Synergistic Agri-Food Ecosystems & 6. Value-Chain Integration */}
      <section className="bg-cream py-20 lg:py-28 border-b border-forest/10">
        <div className="container space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <ClientVideo
                src="/Videos/067999979-aerial-shot-cypress-plants-bet_H264HD1080.mov"
                poster="/Website Pics/Copy of Grape Vineyard.jpg"
                title="Aerial view of green agricultural and forestry ecosystem"
              />
            </div>
            <Reveal className="lg:col-span-6 order-1 lg:order-2">
              <SectionHeader
                eyebrow="05 — Ecosystem Purpose"
                heading="Unlocking Value through Synergistic Agri-Food Ecosystems."
              />
              <p className="mt-6 text-base text-charcoal/80 leading-relaxed">
                Aceworks works as an essential agri-food value-chain player to
                deliver higher value to producers and consumers by eliminating
                non-value-adding intermediation and mitigating business risks
                across supply chains.
              </p>
              <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
                By bringing together the missing middle—marketplaces, financing,
                supply chain services, technological systems, and
                multi-stakeholder networks—Aceworks gives underserved farming
                communities a stronger platform to participate and flourish.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="06 — Origin-Facing Systems"
                heading="Bridging the Missing Middle."
              />
              <p className="mt-6 text-base text-charcoal/80 leading-relaxed">
                {BRAND.mission}
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Better timing, better channels, and better forms of sale for producers",
                  "Quality assurance, certification support, and traceability for buyers",
                  "Linking FPOs and farmers with financial institutions, processors, and warehousing partners",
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
                  src="/Website Pics/Copy of Cashew.jpg"
                  alt="Fresh cashew apples and raw nuts maturing on canopy branch"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Collaborative Value Chains */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container">
          <Reveal className="mb-14">
            <SectionHeader
              eyebrow="07 — Guiding Principles"
              heading="Collaborative Value Chains."
              description="Aceworks is committed to demonstrating the innate strengths of collaborative value chain structures which create win-win outcomes for all key stakeholders in the agricultural ecosystem."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_VALUES.map((val, idx) => (
              <StaggerItem key={val.title}>
                <div className="bg-cream/60 border border-forest/10 rounded-sm overflow-hidden h-full flex flex-col transition-colors duration-300 hover:bg-white hover:border-forest/25">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
                    <Image
                      src={val.image}
                      alt={val.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8 flex-1">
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
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 8. Partnership CTA */}
      <CtaBanner
        eyebrow="08 — Partnership"
        heading="Let's Build Better Agri-Food Value Chains."
        description="Partner with Aceworks to create meaningful connections between responsible producers and conscious buyers."
        buttonLabel="Partner With Us"
        buttonHref="/contact"
        secondaryLabel="Explore Aceworks Solutions"
        secondaryHref="/solutions"
      />
    </>
  );
}
