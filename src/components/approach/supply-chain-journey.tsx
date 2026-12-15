"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Landmark,
  Layers,
  Settings2,
  ShieldCheck,
  Sprout,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface JourneyNode {
  id: string;
  code: string;
  stage: string;
  role: string;
  summary: string;
  orchestrationActions: string[];
  handoffOutput: string;
  image: string;
  imageAlt: string;
  icon: React.ComponentType<{ className?: string }>;
}

const JOURNEY_NODES: JourneyNode[] = [
  {
    id: "sourcing",
    code: "01",
    stage: "Responsible Sourcing",
    role: "Origin Alignment",
    summary:
      "We work directly with responsible producer collectives, FPOs, and farming communities—including remote, tribal, women, differently-abled, and smallholder farmers—to connect origin production with market demand.",
    orchestrationActions: [
      "Direct engagement with FPOs and producer groups",
      "Alignment of production activities with buyer demand",
      "Supporting better market participation for origin communities",
    ],
    handoffOutput: "Origin supply connected with market demand",
    image: "/Website Pics/Copy of Cumin in Hand.jpg",
    imageAlt: "Farmer hands holding freshly harvested cumin at origin",
    icon: Sprout,
  },
  {
    id: "aggregation",
    code: "02",
    stage: "Aggregation & Stocking",
    role: "Organised Intake",
    summary:
      "Produce is aggregated and stocked through coordinated partner networks so farmers and FPOs can better manage periods of higher supply and avoid premature distress sales.",
    orchestrationActions: [
      "Coordinated produce aggregation across producer groups",
      "Stocking support to improve timing of sale",
      "Organised aggregation through producer collectives and partner networks",
    ],
    handoffOutput: "Organised agricultural supply ready for value addition",
    image: "/Website Pics/Copy of Coconut Sorting.jpg",
    imageAlt: "Agricultural produce aggregation and sorting at origin grove",
    icon: Layers,
  },
  {
    id: "processing",
    code: "03",
    stage: "Processing & Value Addition",
    role: "Value Preparation",
    summary:
      "Aceworks coordinates primary processing and value addition through partner micro and small processors and community enterprises so origin produce meets buyer demand.",
    orchestrationActions: [
      "Primary processing and value addition with partner enterprises",
      "Support for women SHG and community processing enterprises",
      "Aligning origin preparation with buyer requirements",
    ],
    handoffOutput: "Value-added agricultural produce ready for market",
    image: "/Website Pics/Copy of Cashew Kernels in Bowl.jpg",
    imageAlt: "Processed cashew kernels arranged after primary value addition",
    icon: Settings2,
  },
  {
    id: "quality",
    code: "04",
    stage: "Quality, Certification & Traceability",
    role: "Quality Assurance",
    summary:
      "Quality assurance, certification support, traceability, and responsible handling help bridge producer readiness with the reliability and provenance conscious buyers expect.",
    orchestrationActions: [
      "Quality assurance support aligned with buyer expectations",
      "Traceability linking origin producer groups to buyers",
      "Certification and standards support across the value chain",
    ],
    handoffOutput: "Traceable, quality-assured agricultural supply",
    image: "/Website Pics/Copy of Cumin Seed.jpg",
    imageAlt: "Clean graded cumin seeds reflecting origin quality standards",
    icon: ShieldCheck,
  },
  {
    id: "logistics",
    code: "05",
    stage: "Logistics & Warehousing",
    role: "Supply Chain Coordination",
    summary:
      "We coordinate transportation and warehousing through partner service providers to support safe storage and round-the-year supply arrangements.",
    orchestrationActions: [
      "Coordinated transportation between origin regions and markets",
      "Warehousing and storage coordination with service providers",
      "Round-the-year supply planning for seasonal commodities",
    ],
    handoffOutput: "Dependable storage and coordinated delivery",
    image: "/images/service-logistics.jpg",
    imageAlt: "Coordinated agricultural logistics and warehousing corridor",
    icon: Truck,
  },
  {
    id: "market-finance",
    code: "06",
    stage: "Market Access & Embedded Finance",
    role: "Fulfillment & Capital Support",
    summary:
      "Marketing, fulfillment, and connections to financial institutions, banks, and NBFCs help enable fair market realization for producers and dependable sourcing for institutional buyers.",
    orchestrationActions: [
      "Commercial linkages with institutional and export-oriented buyers",
      "Connections to financial institutions for farmer and FPO credit support",
      "Transparent and fair commercial exchange across stakeholders",
    ],
    handoffOutput: "Better market realization and reliable buyer fulfillment",
    image: "/Website Pics/Copy of Coffee With Milk & Foam 1.jpg",
    imageAlt: "Final beverage craft supported by commercial market access and trade financing",
    icon: Landmark,
  },
];

export function SupplyChainJourney() {
  const [activeId, setActiveId] = useState<string>(JOURNEY_NODES[0].id);
  const prefersReduced = useReducedMotion();

  const activeNode =
    JOURNEY_NODES.find((node) => node.id === activeId) ?? JOURNEY_NODES[0];
  const ActiveIcon = activeNode.icon;

  return (
    <div className="space-y-12">
      {/* Interactive Stage Selector Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {JOURNEY_NODES.map((node) => {
          const Icon = node.icon;
          const isActive = node.id === activeId;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              aria-pressed={isActive}
              className={cn(
                "group text-left p-4 rounded-sm border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                isActive
                  ? "bg-forest text-white border-forest shadow-card"
                  : "bg-white text-charcoal border-forest/12 hover:border-forest/35 hover:bg-cream/60"
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={cn(
                    "text-[11px] font-semibold tracking-[0.18em]",
                    isActive ? "text-gold" : "text-olive"
                  )}
                >
                  {node.code}
                </span>
                <Icon
                  className={cn(
                    "h-4 w-4 transition-colors",
                    isActive ? "text-gold" : "text-forest/65 group-hover:text-forest"
                  )}
                  aria-hidden="true"
                />
              </div>
              <span
                className={cn(
                  "block font-heading text-sm font-semibold leading-snug",
                  isActive ? "text-white" : "text-forest"
                )}
              >
                {node.stage}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Deep View */}
      <motion.div
        key={activeNode.id}
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0 : 0.35, ease: EASE }}
        className="bg-white border border-forest/12 rounded-sm p-8 sm:p-10 lg:p-12 shadow-card"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-forest text-gold">
                <ActiveIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-olive block">
                  Stage {activeNode.code} — {activeNode.role}
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-forest">
                  {activeNode.stage}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-base sm:text-lg text-charcoal/85 leading-relaxed">
              {activeNode.summary}
            </p>

            <div className="mt-7 inline-flex items-center gap-2.5 bg-cream px-4 py-2.5 rounded-sm border border-forest/10 text-sm">
              <Globe2 className="h-4 w-4 text-olive shrink-0" aria-hidden="true" />
              <span className="font-medium text-forest">Stage Output:</span>
              <span className="text-charcoal/80">{activeNode.handoffOutput}</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-forest/10 bg-cream">
              <Image
                src={activeNode.image}
                alt={activeNode.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="bg-cream/70 border border-forest/10 rounded-sm p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-4">
                Coordination Focus
              </p>
              <ul className="space-y-3.5">
                {activeNode.orchestrationActions.map((action) => (
                  <li
                    key={action}
                    className="flex items-start gap-3 text-sm text-charcoal/85 leading-relaxed"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-forest mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Complete End-to-End Connected Sequence */}
      <div className="pt-4">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            End-to-End Connected Flow
          </p>
          <span className="text-xs text-charcoal/65">
            Coordinated across ecosystem partners
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {JOURNEY_NODES.map((node, index) => {
            const Icon = node.icon;
            return (
              <div
                key={node.id}
                className="bg-cream/55 border border-forest/10 rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream">
                    <Image
                      src={node.image}
                      alt={node.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div
                    className={cn(
                      "p-6",
                      index < JOURNEY_NODES.length - 1 && "pb-0"
                    )}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-forest text-white text-xs font-semibold">
                          {node.code}
                        </span>
                        <span className="text-xs font-medium uppercase tracking-[0.15em] text-olive">
                          {node.role}
                        </span>
                      </div>
                      <Icon className="h-4 w-4 text-forest/70" aria-hidden="true" />
                    </div>
                    <h4 className="font-heading text-lg font-semibold text-forest">
                      {node.stage}
                    </h4>
                    <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                      {node.summary}
                    </p>
                  </div>
                </div>

                {index < JOURNEY_NODES.length - 1 && (
                  <div className="mx-6 mb-6 mt-5 pt-3 border-t border-forest/10 flex items-center gap-2 text-xs font-medium text-olive">
                    <span>Feeds into {JOURNEY_NODES[index + 1].stage}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
