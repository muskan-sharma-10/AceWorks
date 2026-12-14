import React from "react";
import { cn } from "@/lib/utils";
import { MaskedTextReveal } from "@/components/motion/reveal";

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  description,
  align = "left",
  tone = "dark",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isLightText = tone === "light";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCentered ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-3 mb-4",
            isCentered && "justify-center"
          )}
        >
          <span className="h-[1px] w-7 bg-gold inline-block" aria-hidden="true" />
          <span
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.22em]",
              isLightText ? "text-gold" : "text-olive"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <MaskedTextReveal>
        <h2
          className={cn(
            "font-heading display-section font-bold text-balance",
            isLightText ? "text-white" : "text-forest"
          )}
        >
          {heading}
        </h2>
      </MaskedTextReveal>
      {description && (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg leading-[1.7] max-w-2xl",
            isCentered && "mx-auto",
            isLightText ? "text-cream/85" : "text-charcoal/80"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
