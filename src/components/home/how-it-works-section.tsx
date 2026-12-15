"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/site-content";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import {
  StackingDeck,
  type StackingCardItem,
  type StackingCardTheme,
} from "@/components/motion/stacking-deck";
import type { IconName } from "@/components/common/service-icon";

const STEP_MEDIA: Record<
  string,
  { image: string; alt: string; iconName: IconName }
> = {
  "01": {
    image: "/Website Pics/Copy of Coconut Harvesting from Tree.jpg",
    alt: "Responsible producers harvesting coconuts at origin grove",
    iconName: "Users",
  },
  "02": {
    image: "/Website Pics/Copy of Cashew.jpg",
    alt: "Origin cashew apples and nuts ready for sourcing and aggregation",
    iconName: "Sprout",
  },
  "03": {
    image: "/Website Pics/Copy of Jute Processing.jpg",
    alt: "Primary processing and value-addition operations",
    iconName: "Settings2",
  },
  "04": {
    image: "/Website Pics/Copy of Cumin Seed.jpg",
    alt: "Close-up of clean graded cumin seeds supporting quality and traceability",
    iconName: "ShieldCheck",
  },
  "05": {
    image: "/images/service-logistics.jpg",
    alt: "Coordinated warehousing and agricultural corridor logistics",
    iconName: "Truck",
  },
  "06": {
    image: "/Website Pics/Copy of Foodhall Vasant Kunj New Delhi 1.jpg",
    alt: "Modern farmer market retail interior supporting fulfillment and market access",
    iconName: "Landmark",
  },
  "07": {
    image: "/Website Pics/Copy of Coffee With Milk & Foam 1.jpg",
    alt: "Conscious consumer beverage crafted from responsibly sourced origin coffee",
    iconName: "Globe2",
  },
};

const STEP_THEMES: StackingCardTheme[] = [
  "white",
  "cream",
  "forest",
  "olive",
  "white",
  "cream",
  "forest",
];

export function HowItWorksSection() {
  const cards: StackingCardItem[] = HOW_IT_WORKS_STEPS.map((item, idx) => {
    const media = STEP_MEDIA[item.step];
    return {
      id: `approach-step-${item.step}`,
      number: item.step,
      eyebrow: item.focus,
      title: item.title,
      description: `${item.summary} ${item.detail}`,
      image: media.image,
      imageAlt: media.alt,
      iconName: media.iconName,
      ctaLabel:
        idx === HOW_IT_WORKS_STEPS.length - 1
          ? "Explore Our Full Approach"
          : undefined,
      ctaHref: idx === HOW_IT_WORKS_STEPS.length - 1 ? "/approach" : undefined,
      theme: STEP_THEMES[idx % STEP_THEMES.length],
    };
  });

  return (
    <section className="bg-white py-20 lg:py-28 border-b border-forest/10 [overflow-x:clip]">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <Reveal>
            <SectionHeader
              eyebrow="Our Approach — How It Works"
              heading="From Origin to Opportunity."
              description="A layered value-chain sequence connecting responsible producers at origin with conscious buyers through coordinated execution."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/approach"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest/30 pb-1 hover:border-forest transition-colors shrink-0"
            >
              <span>See Full Value-Chain Approach</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <StackingDeck items={cards} imageSide="right" compact />
      </div>
    </section>
  );
}
