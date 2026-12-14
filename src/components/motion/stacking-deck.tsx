"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { ServiceIcon, type IconName } from "@/components/common/service-icon";
import { cn } from "@/lib/utils";

export type StackingCardTheme = "forest" | "cream" | "olive" | "white";

export interface StackingCardItem {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets?: string[];
  image: string;
  imageAlt: string;
  iconName?: IconName;
  ctaLabel?: string;
  ctaHref?: string;
  theme: StackingCardTheme;
}

const THEME_STYLES: Record<
  StackingCardTheme,
  {
    card: string;
    eyebrow: string;
    heading: string;
    body: string;
    numberBadge: string;
    iconBox: string;
    bulletIcon: string;
    bulletText: string;
    cta: string;
    divider: string;
  }
> = {
  forest: {
    card: "bg-forest border-forest-muted text-cream",
    eyebrow: "text-gold",
    heading: "text-white",
    body: "text-cream/85",
    numberBadge: "bg-gold text-forest",
    iconBox: "bg-white/10 text-gold border border-white/15",
    bulletIcon: "bg-gold/20 text-gold",
    bulletText: "text-cream/90",
    cta: "bg-gold text-forest hover:bg-white",
    divider: "border-white/15",
  },
  cream: {
    card: "bg-cream border-forest/15 text-charcoal",
    eyebrow: "text-olive",
    heading: "text-forest",
    body: "text-charcoal/85",
    numberBadge: "bg-forest text-white",
    iconBox: "bg-forest/8 text-forest border border-forest/12",
    bulletIcon: "bg-forest/10 text-forest",
    bulletText: "text-charcoal/85",
    cta: "bg-forest text-white hover:bg-forest-deep",
    divider: "border-forest/12",
  },
  olive: {
    card: "bg-[#EDF1E5] border-olive/30 text-charcoal",
    eyebrow: "text-forest-muted",
    heading: "text-forest",
    body: "text-charcoal/85",
    numberBadge: "bg-forest text-gold",
    iconBox: "bg-white/75 text-forest border border-olive/25",
    bulletIcon: "bg-olive/20 text-forest",
    bulletText: "text-charcoal/85",
    cta: "bg-forest text-white hover:bg-forest-deep",
    divider: "border-olive/25",
  },
  white: {
    card: "bg-white border-forest/15 text-charcoal",
    eyebrow: "text-olive",
    heading: "text-forest",
    body: "text-charcoal/80",
    numberBadge: "bg-forest text-white",
    iconBox: "bg-cream text-forest border border-forest/12",
    bulletIcon: "bg-forest/10 text-forest",
    bulletText: "text-charcoal/85",
    cta: "bg-forest text-white hover:bg-forest-deep",
    divider: "border-forest/12",
  },
};

function StackingCard({
  item,
  index,
  total,
  scrollYProgress,
  imageSide,
  compact,
}: {
  item: StackingCardItem;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  imageSide: "left" | "right" | "alternate";
  compact: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const styles = THEME_STYLES[item.theme];

  const rangeStart = index / total;
  const targetScale = Math.max(0.86, 1 - (total - 1 - index) * 0.026);
  const scale = useTransform(scrollYProgress, [rangeStart, 1], [1, targetScale]);

  const incomingStart = Math.max(0, (index - 1) / total);
  const incomingY = useTransform(
    scrollYProgress,
    [incomingStart, rangeStart],
    [index === 0 ? 0 : 22, 0]
  );

  const nextStart = Math.min(1, (index + 1) / total);
  const coverDim = useTransform(
    scrollYProgress,
    [rangeStart, nextStart],
    [0, index === total - 1 ? 0 : 0.16]
  );

  const isImageRight =
    imageSide === "right" || (imageSide === "alternate" && index % 2 === 1);

  return (
    <div
      className={cn(
        "sticky [--stack-step:8px] md:[--stack-step:14px]",
        index < total - 1 ? "mb-10 sm:mb-14 lg:mb-20" : "mb-0"
      )}
      style={{
        top: `calc(88px + ${Math.min(index, 6)} * var(--stack-step))`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={
          prefersReduced
            ? undefined
            : {
                scale,
                y: incomingY,
                transformOrigin: "top center",
              }
        }
        className={cn(
          "relative rounded-md border overflow-hidden shadow-[0_22px_54px_-18px_rgba(17,43,30,0.3)] transition-shadow duration-300",
          styles.card
        )}
      >
        {/* Subtle progressive depth scrim when covered by subsequent cards */}
        {!prefersReduced && index < total - 1 && (
          <motion.div
            style={{ opacity: coverDim }}
            className="pointer-events-none absolute inset-0 bg-forest-deep z-20"
            aria-hidden="true"
          />
        )}

        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-12 items-stretch",
            compact ? "lg:min-h-[360px]" : "lg:min-h-[450px]"
          )}
        >
          {/* Editorial Photograph Panel */}
          <div
            className={cn(
              "relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:col-span-5 overflow-hidden bg-forest-deep group",
              isImageRight ? "lg:order-2" : "lg:order-1"
            )}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span
              className={cn(
                "absolute top-4 left-4 inline-flex items-center justify-center px-3 py-1 text-xs font-heading font-bold tracking-[0.18em] rounded-sm shadow-sm",
                styles.numberBadge
              )}
            >
              {item.number}
            </span>
          </div>

          {/* Editorial Content Panel */}
          <div
            className={cn(
              "lg:col-span-7 p-6 sm:p-8 lg:p-11 flex flex-col justify-between",
              isImageRight ? "lg:order-1" : "lg:order-2"
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
                  <span
                    className={cn(
                      "text-[11px] font-semibold uppercase tracking-[0.2em]",
                      styles.eyebrow
                    )}
                  >
                    {item.eyebrow}
                  </span>
                </div>
                {item.iconName && (
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm",
                      styles.iconBox
                    )}
                  >
                    <ServiceIcon name={item.iconName} className="h-4 w-4" />
                  </span>
                )}
              </div>

              <h3
                className={cn(
                  "font-heading font-bold leading-[1.14] tracking-tight text-balance",
                  compact
                    ? "text-2xl sm:text-3xl"
                    : "text-2xl sm:text-3xl lg:text-[2.15rem]",
                  styles.heading
                )}
              >
                {item.title}
              </h3>

              <p
                className={cn(
                  "mt-4 text-sm sm:text-base leading-[1.7] max-w-2xl",
                  styles.body
                )}
              >
                {item.description}
              </p>

              {item.bullets && item.bullets.length > 0 && (
                <ul
                  className={cn(
                    "mt-5 pt-5 border-t space-y-2.5",
                    styles.divider
                  )}
                >
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className={cn(
                        "flex items-start gap-2.5 text-xs sm:text-sm leading-snug",
                        styles.bulletText
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm",
                          styles.bulletIcon
                        )}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {item.ctaLabel && item.ctaHref && (
              <div className={cn("mt-6 pt-5 border-t", styles.divider)}>
                <Link
                  href={item.ctaHref}
                  className={cn(
                    "group inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-sm transition-all duration-300",
                    styles.cta
                  )}
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function StackingDeck({
  items,
  imageSide = "left",
  compact = false,
}: {
  items: StackingCardItem[];
  imageSide?: "left" | "right" | "alternate";
  compact?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative pb-6">
      {items.map((item, index) => (
        <StackingCard
          key={item.id}
          item={item}
          index={index}
          total={items.length}
          scrollYProgress={scrollYProgress}
          imageSide={imageSide}
          compact={compact}
        />
      ))}
    </div>
  );
}
