import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { IMPACT_PILLARS } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { SectionHeader } from "@/components/common/section-header";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/common/cta-banner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Creating Value Beyond the Supply Chain — Responsible Producer Connections, Better Market Access, Supply Chain Efficiency, Quality and Reliability, and Sustainable Agricultural Commerce.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Impact"
        heading="Creating Value Beyond the Supply Chain."
        description="When agricultural commerce is thoughtfully organized, commercial reliability and responsible origin stewardship reinforce one another. Our impact focus centers on strengthening every link between producers and conscious buyers."
      />

      {/* Editorial Framing Band */}
      <section className="bg-white py-16 lg:py-20 border-b border-forest/10">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-3">
                Five Pillars of Value Creation
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-forest leading-snug">
                Purposeful structure that benefits origin communities and
                commercial buyers alike.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
                Across agricultural corridors, inefficiencies in the middle of
                the value chain limit producer opportunity while eroding buyer
                confidence. Aceworks focuses on measurable operational discipline
                and transparent commercial relationships rather than surface-level
                claims.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Five Impact Pillars */}
      <section className="bg-cream/50 divide-y divide-forest/10">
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
                    <ImageReveal className="relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial">
                      <Image
                        src={pillar.image}
                        alt={pillar.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </ImageReveal>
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
                        Impact Pillar {pillar.number}
                      </span>
                    </div>

                    <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-forest leading-tight">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium uppercase tracking-[0.12em] text-olive">
                      {pillar.subtitle}
                    </p>

                    <p className="mt-5 text-base text-charcoal/80 leading-relaxed">
                      {pillar.description}
                    </p>

                    <div className="mt-7 bg-white border border-forest/10 rounded-sm p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest mb-3">
                        How This Creates Value
                      </p>
                      <ul className="space-y-2.5">
                        {pillar.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-3 text-sm text-charcoal/85"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-forest/10 text-forest">
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span>{outcome}</span>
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

      <CtaBanner
        eyebrow="Responsible Growth"
        heading="Build Resilient Origin-to-Market Partnerships."
        description="Connect with Aceworks to collaborate on transparent, quality-driven agricultural commerce."
        buttonLabel="Get in Touch"
        buttonHref="/contact"
        secondaryLabel="About Aceworks"
        secondaryHref="/about"
      />
    </>
  );
}
