export interface NavItem {
  label: string;
  href: string;
}

export interface EcosystemService {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  iconName:
    | "Sprout"
    | "Layers"
    | "Settings2"
    | "ShieldCheck"
    | "Globe2"
    | "Landmark"
    | "Truck";
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
  coordinationFocus: string;
}

export interface WhyAceworksItem {
  number: string;
  title: string;
  description: string;
  iconName: "Compass" | "Network" | "Award" | "TrendingUp";
}

export const BRAND = {
  name: "ACEWORKS",
  tagline: "From Origin to Opportunity.",
  supportingMessage:
    "Connecting responsible producers with conscious buyers through an integrated agri-commerce and supply chain ecosystem.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Ecosystem", href: "/ecosystem" },
  { label: "Our Approach", href: "/approach" },
  { label: "Our Impact", href: "/impact" },
  { label: "Contact Us", href: "/contact" },
];

export const HOME_ECOSYSTEM_CARDS: EcosystemService[] = [
  {
    id: "sourcing",
    number: "01",
    title: "Sourcing",
    shortDescription:
      "Connecting directly with responsible producers and origin networks.",
    detailedDescription:
      "We establish structured commercial relationships at origin, partnering with responsible producers, grower collectives, and regional networks to build reliable and transparent supply pipelines.",
    highlights: [
      "Direct engagement with origin producer networks",
      "Alignment on harvest timing and specification standards",
      "Structured provenance and lot-level coordination",
    ],
    image: "/images/service-sourcing.jpg",
    imageAlt:
      "Responsible producer inspecting healthy agricultural crops in golden hour light",
    iconName: "Sprout",
  },
  {
    id: "aggregation",
    number: "02",
    title: "Aggregation",
    shortDescription:
      "Organising and consolidating agricultural produce efficiently.",
    detailedDescription:
      "Fragmented origin harvests are coordinated into commercial-grade volumes through structured collection workflows, lot consolidation, and disciplined inventory handling.",
    highlights: [
      "Coordinated collection from dispersed growing regions",
      "Lot-based consolidation preserving origin integrity",
      "Reduced post-harvest friction and handling bottlenecks",
    ],
    image: "/images/service-aggregation.jpg",
    imageAlt:
      "Clean, organized agricultural collection hub with woven produce sacks stacked on pallets",
    iconName: "Layers",
  },
  {
    id: "processing",
    number: "03",
    title: "Processing",
    shortDescription:
      "Creating value through structured processing and product preparation.",
    detailedDescription:
      "We coordinate value-adding preparation—from cleaning, grading, and drying to specification-aligned sorting—ensuring agricultural output arrives ready for commercial buyers.",
    highlights: [
      "Specification-driven cleaning, grading, and preparation",
      "Coordinated processing workflows with specialized partners",
      "Consistent commercial presentation across lots",
    ],
    image: "/images/service-processing.jpg",
    imageAlt:
      "Stainless steel agricultural sorting and drying tables with graded produce",
    iconName: "Settings2",
  },
  {
    id: "quality-assurance",
    number: "04",
    title: "Quality Assurance",
    shortDescription:
      "Supporting quality consistency and reliable standards.",
    detailedDescription:
      "Every stage is guided by structured inspection protocols, sample verification, and moisture and grade checks so buyers receive dependable, repeatable quality.",
    highlights: [
      "Pre-shipment and intake sample evaluation",
      "Moisture, physical grade, and uniformity verification",
      "Clear documentation supporting buyer specifications",
    ],
    image: "/images/service-quality.jpg",
    imageAlt:
      "Quality specialist inspecting graded beans and grains on a slate tray with testing tools",
    iconName: "ShieldCheck",
  },
  {
    id: "logistics-market-access",
    number: "05",
    title: "Logistics & Market Access",
    shortDescription:
      "Connecting agricultural produce to relevant markets through coordinated logistics.",
    detailedDescription:
      "We orchestrate movement from origin regions to domestic and international demand centers, synchronizing freight partners, export documentation, and commercial off-take.",
    highlights: [
      "Coordinated multimodal transit via logistics partners",
      "Commercial matching with conscious industrial and trade buyers",
      "End-to-end shipment visibility and delivery scheduling",
    ],
    image: "/images/service-logistics.jpg",
    imageAlt:
      "Cargo container vessel moving past an organized coastal port corridor at dawn",
    iconName: "Globe2",
  },
  {
    id: "embedded-finance",
    number: "06",
    title: "Embedded Finance",
    shortDescription:
      "Enabling access to relevant financial solutions across the agricultural ecosystem.",
    detailedDescription:
      "By connecting trade workflows with structured financing mechanisms through financial partners, we help reduce liquidity bottlenecks across harvest, processing, and transit.",
    highlights: [
      "Workflow-linked working capital coordination",
      "Structured settlement visibility across trade milestones",
      "Reduced friction between harvest delivery and market payment",
    ],
    image: "/images/service-finance.jpg",
    imageAlt:
      "Executive desk with graded grain sample jars, financial ledger, and supply chain analytics",
    iconName: "Landmark",
  },
];

export const ECOSYSTEM_PAGE_SERVICES: EcosystemService[] = [
  HOME_ECOSYSTEM_CARDS[0],
  HOME_ECOSYSTEM_CARDS[1],
  HOME_ECOSYSTEM_CARDS[2],
  HOME_ECOSYSTEM_CARDS[3],
  {
    id: "logistics",
    number: "05",
    title: "Logistics",
    shortDescription:
      "Coordinating movement from regional origin hubs to destination markets.",
    detailedDescription:
      "Through coordinated third-party freight, warehousing, and port logistics networks, Aceworks synchronizes dispatch schedules, documentation, and transit milestones to keep supply chains moving reliably.",
    highlights: [
      "Coordinated origin-to-port and regional freight orchestration",
      "Export documentation and compliance workflow alignment",
      "Schedule predictability tailored to commercial buyers",
    ],
    image: "/images/service-logistics.jpg",
    imageAlt:
      "Organized container logistics terminal along a green coastal trade corridor",
    iconName: "Truck",
  },
  {
    id: "market-access-embedded-finance",
    number: "06",
    title: "Market Access & Embedded Finance",
    shortDescription:
      "Bridging commercial off-take with trade-aligned financial enablement.",
    detailedDescription:
      "Access to organized markets requires both commercial buyers and dependable liquidity. Aceworks pairs structured market connections with embedded financial coordination across the supply journey.",
    highlights: [
      "Structured buyer linkage for organized origin supply",
      "Trade-milestone visibility supporting financial partner participation",
      "Commercial continuity for producers and procurement teams alike",
    ],
    image: "/images/service-finance.jpg",
    imageAlt:
      "Sample jars of agricultural commodities paired with financial planning ledger and analytics",
    iconName: "Landmark",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Producers",
    summary: "Responsible cultivation at origin.",
    detail:
      "We engage responsible producers and producer collectives at origin, aligning on crop calendars, responsible practices, and commercial readiness.",
    coordinationFocus: "Origin Network Alignment",
  },
  {
    step: "02",
    title: "Sourcing & Aggregation",
    summary: "Structured intake and lot consolidation.",
    detail:
      "Produce is sourced and aggregated into organized, traceable commercial lots through coordinated regional collection workflows.",
    coordinationFocus: "Volume Consolidation",
  },
  {
    step: "03",
    title: "Processing & Quality",
    summary: "Value addition and specification checks.",
    detail:
      "Partner preparation workflows—cleaning, drying, sorting, and grading—are paired with disciplined quality assurance protocols.",
    coordinationFocus: "Standard Verification",
  },
  {
    step: "04",
    title: "Logistics",
    summary: "Coordinated transit and trade execution.",
    detail:
      "Specialized logistics partners move prepared inventory smoothly across regional and international corridors with clear milestone coordination.",
    coordinationFocus: "Corridor Orchestration",
  },
  {
    step: "05",
    title: "Buyers & Markets",
    summary: "Consistent delivery to conscious buyers.",
    detail:
      "Conscious institutional buyers, processors, and brands receive specification-aligned agricultural supply backed by dependable trade execution.",
    coordinationFocus: "Commercial Fulfillment",
  },
];

export const WHY_ACEWORKS: WhyAceworksItem[] = [
  {
    number: "01",
    title: "Origin-Focused Approach",
    description:
      "Every decision begins at origin—respecting producer realities, crop cycles, and regional nuances so supply chains remain resilient from the ground up.",
    iconName: "Compass",
  },
  {
    number: "02",
    title: "Integrated Supply Chain",
    description:
      "Rather than treating sourcing, quality, logistics, and finance as disconnected silos, Aceworks orchestrates them as one cohesive commercial journey.",
    iconName: "Network",
  },
  {
    number: "03",
    title: "Quality-Driven Operations",
    description:
      "Structured inspection standards and clear lot specifications help protect product integrity and give international buyers confidence in every shipment.",
    iconName: "Award",
  },
  {
    number: "04",
    title: "Market-Led Solutions",
    description:
      "We align origin preparation directly with evolving buyer requirements, ensuring producers connect to real commercial demand and long-term opportunity.",
    iconName: "TrendingUp",
  },
];

export const ABOUT_VALUES = [
  {
    title: "Accountability at Origin",
    description:
      "We build commercial relationships rooted in transparency, clear agreements, and respect for the communities cultivating agricultural value.",
  },
  {
    title: "Operational Rigour",
    description:
      "Disciplined coordination across aggregation, quality checks, documentation, and dispatch reduces friction across complex trade routes.",
  },
  {
    title: "Partnership Over Transaction",
    description:
      "We approach every producer, service partner, and buyer relationship as a long-term ecosystem collaboration rather than a one-off trade.",
  },
  {
    title: "Responsible Commercial Growth",
    description:
      "Economic opportunity and environmental stewardship belong together; well-structured supply chains support both reliable livelihoods and conscious sourcing.",
  },
];

export const IMPACT_PILLARS = [
  {
    number: "01",
    title: "Responsible Producer Connections",
    subtitle: "Strengthening commercial inclusion at origin",
    description:
      "Small and mid-scale producers often face fragmented intermediaries and unpredictable market terms. By establishing structured sourcing channels, Aceworks helps connect responsible producers into organized commercial supply networks.",
    outcomes: [
      "Clearer alignment on buyer specifications and quality expectations",
      "More predictable pathways into organized B2B trade channels",
      "Stronger continuity across seasonal harvest cycles",
    ],
    image: "/images/connect-producers.jpg",
    imageAlt: "Two highland producers inspecting freshly harvested produce in golden light",
  },
  {
    number: "02",
    title: "Better Market Access",
    subtitle: "Opening durable routes from regional harvests to global demand",
    description:
      "Geographic distance and logistical complexity often isolate quality origin produce from conscious international buyers. Aceworks bridges commercial discovery, trade coordination, and fulfillment so origin output reaches aligned markets.",
    outcomes: [
      "Direct linkage between origin networks and institutional buyers",
      "Reduced reliance on opaque, multi-layered brokerage chains",
      "Alignment with buyers seeking provenance and responsible sourcing",
    ],
    image: "/images/connect-buyers.jpg",
    imageAlt: "Procurement specialist inspecting agricultural samples in a minimalist studio",
  },
  {
    number: "03",
    title: "Supply Chain Efficiency",
    subtitle: "Eliminating friction across the missing middle",
    description:
      "Disconnected handoffs between harvest, aggregation, preparation, and freight create delays, waste, and hidden costs. Integrated orchestration synchronizes each stage under a single operational rhythm.",
    outcomes: [
      "Coordinated scheduling across collection, preparation, and dispatch",
      "Reduced administrative and documentation delays across trade lanes",
      "Better inventory visibility across participating ecosystem partners",
    ],
    image: "/images/service-aggregation.jpg",
    imageAlt: "Organized agricultural collection warehouse with neatly stacked produce sacks",
  },
  {
    number: "04",
    title: "Quality and Reliability",
    subtitle: "Building buyer confidence through repeatable standards",
    description:
      "Commercial buyers depend on uniform specifications, reliable moisture levels, and consistent grading. Embedding structured quality assurance throughout the workflow helps ensure deliveries meet expectations.",
    outcomes: [
      "Standardized lot assessment and pre-dispatch verification",
      "Consistent preparation tailored to end-buyer technical requirements",
      "Greater trust between origin suppliers and international procurement teams",
    ],
    image: "/images/service-quality.jpg",
    imageAlt: "Quality assurance specialist inspecting graded grains with precision tools",
  },
  {
    number: "05",
    title: "Sustainable Agricultural Commerce",
    subtitle: "Aligning long-term resilience with commercial viability",
    description:
      "Sustainable agriculture thrives when commercial systems reward responsible practices. By integrating transparent sourcing, structured trade, and financial enablement, Aceworks supports durable value creation across the ecosystem.",
    outcomes: [
      "Encouragement of responsible cultivation and post-harvest care",
      "Long-term commercial relationships that reward consistent stewardship",
      "Shared resilience for producers, partners, and conscious buyers",
    ],
    image: "/images/hero-origin.jpg",
    imageAlt: "Lush terraced green agricultural valley illuminated by early morning sunlight",
  },
];

export const FOOTER_BUSINESS_LINKS = [
  {
    label: "Producer Partnerships",
    href: "/contact?type=Producer%20Partnership",
  },
  {
    label: "Buyer Partnerships",
    href: "/contact?type=Buyer%20Partnership",
  },
  {
    label: "Business Enquiries",
    href: "/contact?type=Business%20Collaboration",
  },
];

export const CONTACT_PLACEHOLDERS = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "[Business Email — To Be Configured]",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "[Business Phone — To Be Configured]",
  location:
    process.env.NEXT_PUBLIC_CONTACT_LOCATION ||
    "[Business Location — To Be Configured]",
};
