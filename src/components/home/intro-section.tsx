import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";

export function IntroSection() {
  return (
    <section className="bg-cream py-20 lg:py-28 border-b border-forest/10">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              eyebrow="Why Aceworks Exists"
              heading="Why Aceworks Exists"
            />

            <div className="mt-6 inline-flex items-center gap-3 border-l-2 border-gold pl-4 py-1.5 bg-white/80 pr-5">
              <span className="font-heading text-base sm:text-lg font-bold text-forest tracking-tight">
                Bridging the Missing Middle.
              </span>
            </div>

            <p className="mt-6 text-base sm:text-lg text-charcoal/85 leading-[1.72]">
              Responsible producers are often unable to capture the value of
              responsible production because the supply-chain middle is weak.
              Buyers want reliability, traceability, quality, and choice.
              Producers need better timing, better channels, better forms of
              sale, and more appropriate support systems. Aceworks exists to
              bridge that gap.
            </p>

            <div className="mt-8 pt-6 border-t border-forest/12 flex flex-wrap items-center gap-8">
              <Link
                href="/approach"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-olive transition-colors"
              >
                <span>How We Bridge the Gap</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-charcoal/80 hover:text-forest transition-colors"
              >
                <span>About Aceworks</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <ImageReveal
              parallax
              className="group relative aspect-[4/3] rounded-sm border border-forest/10 shadow-editorial"
            >
              <Image
                src="/Website Pics/Copy of Farmer Reflecting in Makeshift Shed.jpg"
                alt="Indian smallholder farmer beside green agricultural crop fields in morning light"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
