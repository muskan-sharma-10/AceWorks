import React from "react";
import { cn } from "@/lib/utils";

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
            "inline-flex items-center gap-2.5 mb-4",
            isCentered && "justify-center"
          )}
        >
          <span className="h-[1px] w-6 bg-gold inline-block" aria-hidden="true" />
          <span
            className={cn(
              "text-xs font-medium uppercase tracking-[0.2em]",
              isLightText ? "text-gold" : "text-olive"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={cn(
          "font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-balance",
          isLightText ? "text-white" : "text-forest"
        )}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg leading-relaxed max-w-2xl",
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
