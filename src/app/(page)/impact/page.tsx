import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { IMPACT_PILLARS } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeader } from "@/components/common/section-header";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { ClientVideo } from "@/components/common/client-video";
import { CtaBanner } from "@/components/common/cta-banner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Creating Value Beyond the Supply Chain — Empowering remote, tribal, women, and differently-abled farmers, strengthening FPOs, and enabling fair, traceable agricultural commerce.",
};

const IMPACT_COMMITMENTS = [
  "Better market realization for producers",
  "Empowering remote and tribal farming communities",
  "Supporting women and differently-abled farmers",
  "Improving producer participation in agri-food value chains",
  "Strengthening FPO capabilities",
  "Responsible and traceable sourcing",
  "Fair and transparent trade",
  "Better quality and supply reliability",
  "Inclusive business partnerships",
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        heading="Creating Value Beyond the Supply Chain."
        description="When agricultural commerce is thoughtfully designed around origin needs, commercial reliability and inclusive human impact reinforce one another."
        asideImage="/Website Pics/Copy of Child in Sunflower Field.jpg"
        asideAlt="Rural child standing among bright sunflower crop at origin"
      />

      {/* Core Impact Commitments */}
      <section className="bg-white py-16 lg:py-24 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionHeader
                  eyebrow="Focus of Impact"
                  heading="Inclusion, Fair Realization, and Responsible Trade."
                />
                <p className="mt-5 text-base text-charcoal/80 leading-relaxed">
                  Weak middle-chain infrastructure disproportionately affects
                  marginalised growers and remote communities. Aceworks aligns
                  value-chain coordination with inclusive participation—focusing
                  on practical market access, FPO capability, and transparent
                  commercial relationships.
                </p>
              </Reveal>
              <ImageReveal className="mt-6 relative aspect-[16/10] w-full rounded-sm border border-forest/10 shadow-card">
                <Image
                  src="/Website Pics/Copy of Honey.jpg"
                  alt="Wild forest beehive representing forest-fringe and tribal community stewardship"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </ImageReveal>
            </div>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="bg-cream border border-forest/12 rounded-sm p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-5">
                  Core Areas of Impact
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {IMPACT_COMMITMENTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-forest font-medium leading-snug"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-forest text-white">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Visual Storytelling Pillars */}
      <section className="bg-cream/55 divide-y divide-forest/10 border-b border-forest/10">
        {IMPACT_PILLARS.map((pillar, index) => {
          const isReversed = index % 2 === 1;

          return (
            <div key={pillar.number} className="py-20 lg:py-24">
              <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  <div
                    className={cn(
                      "lg:col-span-6",
                      isReversed ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    {"videoSrc" in pillar && pillar.videoSrc ? (
                      <ClientVideo
                        src={pillar.videoSrc}
                        poster={pillar.image}
                        title={pillar.videoTitle || pillar.title}
                      />
                    ) : (
                      <ImageReveal
                        parallax
                        className="group relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial"
                      >
                        <Image
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </ImageReveal>
                    )}
                  </div>

                  <Reveal
                    delay={0.08}
                    className={cn(
                      "lg:col-span-6",
                      isReversed ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <div className="inline-flex items-center gap-2.5 mb-4">
                      <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                        Impact Dimension {pillar.number}
                      </span>
                    </div>

                    <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-forest leading-tight">
                      {pillar.title}
                    </h2>

                    <p className="mt-5 text-base text-charcoal/80 leading-relaxed">
                      {pillar.description}
                    </p>

                    <div className="mt-7 bg-white border border-forest/10 rounded-sm p-6">
                      <ul className="space-y-2.5">
                        {pillar.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm text-charcoal/85"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-forest/10 text-forest">
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Dedicated Section: Seeding an Inclusive Business Model */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <SectionHeader
                eyebrow="Philosophical Foundation"
                heading="Seeding an Inclusive Business Model."
              />
              <p className="text-lg font-heading font-medium text-forest leading-relaxed">
                Collaborative value chains where cooperation among farmers,
                FPOs, processors, buyers, and financial institutions unlocks
                win-win engagements beyond narrow zero-sum transactions.
              </p>
              <p className="text-base text-charcoal/80 leading-relaxed">
                Aceworks is deeply rooted in the trusteeship model of Mahatma
                Gandhi and the &ldquo;social business&rdquo; model of Nobel
                laureate Dr. Muhammad Yunus, striving to unlock latent value for
                the benefit of producer collectives and ultimate consumers
                through eco-friendly, traceable, fair, safe agri-food produce.
              </p>
              <p className="text-base text-charcoal/80 leading-relaxed">
                Serving as a catalytic value-chain integrator orchestrating
                synergistic value chains in favour of smallholders and
                disadvantaged producer communities, Aceworks is envisioned to
                evolve into an inclusive business with potential of equity
                participation by committed, like-minded farmer collectives and
                impact-oriented processing partners.
              </p>
              <div className="pt-2">
                <Link
                  href="/ecosystem"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-olive transition-colors"
                >
                  <span>Explore Our Stakeholder Ecosystem</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="bg-forest text-cream rounded-sm overflow-hidden">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src="/Website Pics/Copy of Indian Gooseberry on Tree.jpg"
                    alt="Hand harvesting fresh Indian gooseberry on orchard branch"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-8 sm:p-10 space-y-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold block">
                    Collaborative Value Principles
                  </span>
                  <div className="space-y-4 text-sm text-cream/85 leading-relaxed">
                    <div className="pb-4 border-b border-cream/15">
                      <h3 className="font-heading text-lg font-semibold text-white">
                        Producers &amp; FPOs
                      </h3>
                      <p className="mt-1">
                        Participate in better markets with stronger timing, format
                        options, and collective readiness.
                      </p>
                    </div>
                    <div className="pb-4 border-b border-cream/15">
                      <h3 className="font-heading text-lg font-semibold text-white">
                        Processors &amp; Logistics Partners
                      </h3>
                      <p className="mt-1">
                        Collaborate with ecosystem partners to support primary
                        processing, value addition, storage, and supply
                        coordination.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white">
                        Buyers &amp; Financial Institutions
                      </h3>
                      <p className="mt-1">
                        Connect with traceable origin supply and partner together
                        to improve farmer and FPO access to financial services.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Inclusive Partnerships"
        heading="Partner With Aceworks for Responsible Agri-Food Trade."
        description="Connect with us to explore producer enablement, traceable sourcing, or institutional collaboration."
        buttonLabel="Get in Touch"
        buttonHref="/contact"
        secondaryLabel="View Sourcing Categories"
        secondaryHref="/products"
      />
    </>
  );
}
