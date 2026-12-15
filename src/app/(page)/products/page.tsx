import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/common/cta-banner";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Distinctive Produce. Responsible Origins. Explore Aceworks' nine agricultural sourcing categories—from nuts, spices, and beverages to superfood grains, millets, fibres, and fresh produce.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sourcing Categories"
        heading="Distinctive Produce. Responsible Origins."
        description="Aceworks focuses on diverse agricultural and value-added commodity categories cultivated across India's varied agro-climatic and origin belts."
      />

      {/* Important Scope & Availability Framing */}
      <section className="bg-white border-b border-forest/10 py-10">
        <div className="container space-y-5">
          <Reveal>
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-2">
                Offering Distinctive Products and Services
              </p>
              <p className="text-base text-charcoal/85 leading-relaxed">
                Aceworks sources primary produce from farmers in tribal,
                forest-fringe, drought-prone, hilly, and coastal regions with
                challenging access—focusing on high-value crops subject to
                frequent price fluctuations where stocking, processing, and
                marketing carry business risk. Through partnerships with
                processors, warehousing service providers, and financial
                institutions, Aceworks works toward transparently priced,
                round-the-year supply arrangements of quality-assured raw
                commodities and primary value-added products.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="flex items-start gap-3.5 bg-cream border border-forest/12 rounded-sm p-5">
              <Info
                className="h-5 w-5 text-olive shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-sm text-charcoal/85 leading-relaxed">
                <strong className="text-forest">Sourcing Focus Overview:</strong>{" "}
                The categories below reflect agricultural commodities and areas
                of focus within Aceworks&apos; origin-facing ecosystem. Specific
                grades, seasonal harvests, processing formats, and commercial lot
                availability depend on active origin programs and buyer
                specifications.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9-Category Image-Led Grid */}
      <section className="bg-cream/60 py-20 lg:py-28">
        <div className="container">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCT_CATEGORIES.map((category) => (
              <StaggerItem key={category.id}>
                <article className="group h-full bg-white border border-forest/12 rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-editorial">
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center justify-center bg-cream/95 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-forest rounded-sm">
                      {category.number}
                    </span>
                  </div>

                  <div className="p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <h2 className="font-heading text-2xl font-semibold text-forest">
                        {category.name}
                      </h2>
                      <p className="mt-1.5 text-sm text-charcoal/70">
                        {category.subtitle}
                      </p>

                      <div className="mt-5 pt-5 border-t border-forest/10">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-olive mb-3">
                          Focus Commodities
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {category.items.map((item) => (
                            <li
                              key={item}
                              className="inline-flex items-center px-2.5 py-1 text-xs font-medium bg-cream border border-forest/10 text-forest rounded-sm"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-forest/10">
                      <Link
                        href="/contact?type=Buyer%20%2F%20Sourcing%20Enquiry"
                        className="group/link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-olive hover:text-forest transition-colors"
                      >
                        <span>Enquire About {category.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Buyer CTA */}
      <CtaBanner
        eyebrow="B2B Sourcing Enquiries"
        heading="Looking for responsibly sourced agricultural commodities?"
        description="Share your required commodity specifications, quality parameters, grade standards, and seasonal timelines with our sourcing team."
        buttonLabel="Discuss Your Sourcing Requirements"
        buttonHref="/contact?type=Buyer%20%2F%20Sourcing%20Enquiry"
        secondaryLabel="Explore Our Solutions"
        secondaryHref="/solutions"
      />
    </>
  );
}
