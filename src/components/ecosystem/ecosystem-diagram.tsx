"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ECOSYSTEM_STAKEHOLDER_GROUPS } from "@/data/site-content";
import { ServiceIcon } from "@/components/common/service-icon";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EcosystemDiagram() {
  const [selectedId, setSelectedId] = useState<string>(
    ECOSYSTEM_STAKEHOLDER_GROUPS[0].id
  );
  const prefersReduced = useReducedMotion();

  const activeGroup =
    ECOSYSTEM_STAKEHOLDER_GROUPS.find((g) => g.id === selectedId) ??
    ECOSYSTEM_STAKEHOLDER_GROUPS[0];

  return (
    <div className="bg-white border border-forest/12 rounded-sm p-6 sm:p-10 lg:p-12 shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Visual Hub & Four Quadrants Diagram */}
        <div className="lg:col-span-7">
          <div className="relative bg-cream/70 border border-forest/10 rounded-sm p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
              {ECOSYSTEM_STAKEHOLDER_GROUPS.map((group) => {
                const isSelected = group.id === selectedId;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedId(group.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      "text-left rounded-sm border overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold flex flex-col",
                      isSelected
                        ? "bg-forest text-white border-forest shadow-editorial"
                        : "bg-white text-charcoal border-forest/12 hover:border-forest/35"
                    )}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
                      <Image
                        src={group.image}
                        alt={group.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between mb-3">
                      <span
                        className={cn(
                          "inline-flex h-9 w-9 items-center justify-center rounded-sm",
                          isSelected
                            ? "bg-gold text-forest"
                            : "bg-forest/8 text-forest"
                        )}
                      >
                        <ServiceIcon name={group.iconName} className="h-4 w-4" />
                      </span>
                      <span
                        className={cn(
                          "text-xs font-semibold tracking-[0.18em]",
                          isSelected ? "text-gold" : "text-olive"
                        )}
                      >
                        {group.code}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        "font-heading text-lg font-semibold",
                        isSelected ? "text-white" : "text-forest"
                      )}
                    >
                      {group.title}
                    </h3>
                      <p
                        className={cn(
                          "mt-1.5 text-xs leading-relaxed",
                          isSelected ? "text-cream/85" : "text-charcoal/75"
                        )}
                      >
                        Explore stakeholder participants
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Central Orchestration Hub Strip */}
            <div className="mt-5 bg-forest-deep text-cream rounded-sm p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-gold/30">
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-gold shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Orchestration Layer
                  </p>
                  <p className="font-heading text-base font-semibold text-white">
                    ACEWORKS Value-Chain Coordination
                  </p>
                </div>
              </div>
              <p className="text-xs text-cream/80 max-w-xs">
                Aligning sourcing, preparation, quality, logistics, capital, and
                market access across all four rings.
              </p>
            </div>
          </div>
        </div>

        {/* Active Stakeholder Detail Panel */}
        <motion.div
          key={activeGroup.id}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.35, ease: EASE }}
          className="lg:col-span-5 space-y-5"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-forest/10 bg-cream">
            <Image
              src={activeGroup.image}
              alt={activeGroup.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-gold" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Stakeholder Group {activeGroup.code}
            </span>
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-forest">
            {activeGroup.title}
          </h3>
          <p className="text-base text-charcoal/80 leading-relaxed">
            {activeGroup.summary}
          </p>

          <div className="pt-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest mb-3">
              Participants in Network
            </p>
            <div className="flex flex-wrap gap-2">
              {activeGroup.stakeholders.map((stakeholder) => (
                <span
                  key={stakeholder}
                  className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm font-medium bg-cream border border-forest/12 text-forest rounded-sm"
                >
                  {stakeholder}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
