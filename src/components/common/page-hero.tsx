import React from "react";
import Image from "next/image";
import { MaskedTextReveal, Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  heading: string;
  description: string;
  image?: string;
  imageAlt?: string;
  tone?: "forest" | "cream";
}

export function PageHero({
  eyebrow,
  heading,
  description,
  image,
  imageAlt = "",
  tone = "cream",
}: PageHeroProps) {
  const isForest = tone === "forest";

  return (
    <section
      className={cn(
        "relative pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-24 border-b",
        isForest
          ? "bg-forest text-white border-forest-muted overflow-hidden"
          : "bg-cream text-charcoal border-forest/10"
      )}
    >
      {isForest && image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/85 to-forest"
            aria-hidden="true"
          />
        </>
      )}

      <div className="container relative z-10">
        <div className="max-w-4xl">
          <Reveal delay={0.04} y={10}>
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-[1px] w-7 bg-gold inline-block" aria-hidden="true" />
              <span
                className={cn(
                  "text-xs font-semibold uppercase tracking-[0.22em]",
                  isForest ? "text-gold" : "text-olive"
                )}
              >
                {eyebrow}
              </span>
            </div>
          </Reveal>
          <MaskedTextReveal immediate delay={0.08}>
            <h1
              className={cn(
                "font-heading display-page font-bold text-balance",
                isForest ? "text-white" : "text-forest"
              )}
            >
              {heading}
            </h1>
          </MaskedTextReveal>
          <Reveal delay={0.18} y={12}>
            <p
              className={cn(
                "mt-6 text-lg sm:text-xl leading-[1.68] max-w-2xl",
                isForest ? "text-cream/85" : "text-charcoal/80"
              )}
            >
              {description}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
