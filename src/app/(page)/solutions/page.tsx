import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SOLUTIONS_LIST } from "@/data/site-content";
import { PageHero } from "@/components/common/page-hero";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { ServiceIcon } from "@/components/common/service-icon";
import { ClientVideo } from "@/components/common/client-video";
import { CtaBanner } from "@/components/common/cta-banner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Solutions That Connect Origin to Market — Responsible Sourcing, Aggregation and Primary Processing, Quality, Certification and Traceability, Market Development, Logistics Coordination, and Embedded Agri-Finance.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Aceworks Solutions"
        heading="Solutions That Connect Origin to Market."
        description="Aceworks designs and operates managed agri-commerce systems across six interconnected pillars—helping responsible producers capture stronger market value while delivering reliability and provenance to conscious buyers."
        asideImage="/Website Pics/Copy of Cashew.jpg"
        asideAlt="Cashew apple and raw nuts on canopy tree branch at origin"
      />

      {/* Sticky Section Anchor Bar */}
      <div className="bg-white border-b border-forest/10 sticky top-20 z-30">
        <div className="container">
          <nav
            aria-label="Aceworks solutions navigation"
            className="flex items-center gap-6 overflow-x-auto py-4 text-xs sm:text-sm font-medium text-charcoal/75 whitespace-nowrap"
          >
            {SOLUTIONS_LIST.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center gap-2 hover:text-forest transition-colors py-1"
              >
                <span className="text-[11px] font-semibold text-gold">
                  {item.code}.
                </span>
                <span>{item.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Six Detailed Solution Sections */}
      <section className="bg-white divide-y divide-forest/10">
        {SOLUTIONS_LIST.map((solution, index) => {
          const isReversed = index % 2 === 1;

          return (
            <div
              key={solution.id}
              id={solution.id}
              className={cn(
                "py-20 lg:py-28 scroll-mt-32",
                index % 2 === 1 ? "bg-cream/60" : "bg-white"
              )}
            >
              <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  {/* Visual Media (Video when mapped, otherwise Photograph) */}
                  <div
                    className={cn(
                      "lg:col-span-6",
                      isReversed ? "lg:order-2" : "lg:order-1"
                    )}
                  >
                    {solution.videoSrc ? (
                      <ClientVideo
                        src={solution.videoSrc}
                        poster={solution.image}
                        title={solution.videoTitle || solution.title}
                      />
                    ) : (
                      <ImageReveal
                        parallax
                        className="group relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial"
                      >
                        <Image
                          src={solution.image}
                          alt={solution.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </ImageReveal>
                    )}
                  </div>

                  {/* Details */}
                  <Reveal
                    delay={0.08}
                    className={cn(
                      "lg:col-span-6",
                      isReversed ? "lg:order-1" : "lg:order-2"
                    )}
                  >
                    <div className="flex items-center gap-3.5 mb-5">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-forest text-white">
                        <ServiceIcon name={solution.iconName} className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive block">
                          Solution {solution.code}
                        </span>
                        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-forest leading-tight">
                          {solution.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-lg font-medium text-forest/90 leading-relaxed">
                      {solution.shortDescription}
                    </p>

                    <p className="mt-4 text-base text-charcoal/80 leading-relaxed">
                      {solution.detailedDescription}
                    </p>

                    <ul className="mt-7 space-y-3 pt-6 border-t border-forest/10">
                      {solution.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-3 text-sm sm:text-base text-charcoal/85"
                        >
                          <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-olive/15 text-forest">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 bg-forest text-white px-6 py-3 text-sm font-semibold rounded-sm hover:bg-forest-deep transition-colors"
                      >
                        <span>Enquire About {solution.title}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <CtaBanner
        eyebrow="Managed B2B Systems"
        heading="Align Your Sourcing or Supply Program With Aceworks."
        description="Explore our sourcing categories or speak directly with our team regarding producer enablement and institutional procurement."
        buttonLabel="Explore Products"
        buttonHref="/products"
        secondaryLabel="Get in Touch"
        secondaryHref="/contact"
      />
    </>
  );
}
