import React from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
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
        <Reveal className="max-w-4xl">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="h-[1px] w-7 bg-gold inline-block" aria-hidden="true" />
            <span
              className={cn(
                "text-xs font-medium uppercase tracking-[0.22em]",
                isForest ? "text-gold" : "text-olive"
              )}
            >
              {eyebrow}
            </span>
          </div>
          <h1
            className={cn(
              "font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-balance",
              isForest ? "text-white" : "text-forest"
            )}
          >
            {heading}
          </h1>
          <p
            className={cn(
              "mt-6 text-lg sm:text-xl leading-relaxed max-w-2xl",
              isForest ? "text-cream/85" : "text-charcoal/80"
            )}
          >
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
