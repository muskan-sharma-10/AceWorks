import React from "react";
import {
  Award,
  Compass,
  Globe2,
  Landmark,
  Layers,
  Network,
  Settings2,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Truck,
} from "lucide-react";

const ICON_MAP = {
  Sprout,
  Layers,
  Settings2,
  ShieldCheck,
  Globe2,
  Landmark,
  Truck,
  Compass,
  Network,
  Award,
  TrendingUp,
} as const;

export type IconName = keyof typeof ICON_MAP;

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Sprout;
  return <Icon className={className} aria-hidden="true" />;
}
