"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOLUTIONS_LIST } from "@/data/site-content";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/common/section-header";
import {
  StackingDeck,
  type StackingCardItem,
  type StackingCardTheme,
} from "@/components/motion/stacking-deck";

const SOLUTION_THEMES: StackingCardTheme[] = [
  "forest",
  "cream",
  "white",
  "olive",
  "forest",
  "cream",
];

export function SolutionsGridSection() {
  const cards: StackingCardItem[] = SOLUTIONS_LIST.map((sol, idx) => ({
    id: sol.id,
    number: `0${idx + 1}`,
    eyebrow: `Solution ${sol.code}`,
    title: sol.title,
    description: sol.detailedDescription,
    bullets: sol.capabilities,
    image: sol.image,
    imageAlt: sol.imageAlt,
    iconName: sol.iconName,
    ctaLabel: `Explore ${sol.title}`,
    ctaHref: `/solutions#${sol.id}`,
    theme: SOLUTION_THEMES[idx % SOLUTION_THEMES.length],
  }));

  return (
    <section className="bg-cream py-20 lg:py-28 border-b border-forest/10 [overflow-x:clip]">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <Reveal>
            <SectionHeader
              eyebrow="Our Solutions"
              heading="An Integrated Agri-Commerce Ecosystem."
              description="Scroll through our six interconnected capabilities—from origin sourcing and primary processing to quality, logistics, fulfillment, and embedded agri-finance."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/solutions"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-forest border-b border-forest/30 pb-1 hover:border-forest transition-colors shrink-0"
            >
              <span>Explore Full Solutions</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <StackingDeck items={cards} imageSide="left" />
      </div>
    </section>
  );
}
