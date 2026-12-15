import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOCUS_AREAS } from "@/data/site-content";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import { ServiceIcon } from "@/components/common/service-icon";

export function FocusAreasSection() {
  return (
    <section className="bg-white py-20 lg:py-28 border-b border-forest/10">
      <div className="container">
        <Reveal className="mb-14">
          <SectionHeader
            eyebrow="Our Focus Areas"
            heading="Six Operational Pillars Enabling Origin-to-Market Trade."
            description="Every capability in our model is structured to remove middle-chain friction and enable confident participation by both producers and conscious buyers."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOCUS_AREAS.map((area) => (
            <StaggerItem key={area.number}>
              <Link
                href={area.href}
                className="group h-full bg-cream/55 border border-forest/10 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:bg-white hover:border-forest/25 hover:shadow-card"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream">
                    <Image
                      src={area.image}
                      alt={area.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-7 pb-0">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-forest/8 text-forest transition-colors duration-300 group-hover:bg-forest group-hover:text-white">
                        <ServiceIcon name={area.iconName} className="h-5 w-5" />
                      </span>
                      <span className="font-heading text-xs font-semibold tracking-[0.18em] text-olive">
                        {area.number}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-forest leading-snug">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal/80 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-forest/10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-olive group-hover:text-forest transition-colors">
                  <span>Learn More</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
