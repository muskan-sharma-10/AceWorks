import React from "react";
import {
  Award,
  Building2,
  Compass,
  Globe2,
  Handshake,
  Landmark,
  Layers,
  Leaf,
  Network,
  PackageCheck,
  Scale,
  Settings2,
  ShieldCheck,
  Sprout,
  Target,
  TrendingUp,
  Truck,
  Users,
  Warehouse,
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
  Users,
  Building2,
  Warehouse,
  PackageCheck,
  Handshake,
  Scale,
  Leaf,
  Target,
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
