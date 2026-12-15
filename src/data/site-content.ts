import type { IconName } from "@/components/common/service-icon";

export interface NavItem {
  label: string;
  href: string;
}

export interface SolutionItem {
  id: string;
  code: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
  iconName: IconName;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
  focus: string;
}

export interface ProductCategory {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  items: string[];
  image: string;
  imageAlt: string;
}

export interface EcosystemStakeholderGroup {
  id: string;
  code: string;
  title: string;
  summary: string;
  stakeholders: string[];
  iconName: IconName;
}

export const BRAND = {
  name: "ACEWORKS",
  coreDefinition:
    "Aceworks — origin-facing agri-commerce and supply chain orchestration. It bridges the “missing middle” between responsible producers and conscious buyers through sourcing, aggregation, processing, quality assurance, logistics, market access, and embedded finance.",
  primaryStatement:
    "Bridging the missing middle between responsible producers and conscious buyers.",
  supportingPositioning:
    "Origin-facing agri-commerce systems for responsible sourcing, value-chain coordination, and better market realization.",
  corePositioning:
    "Origin-facing agri-commerce for differentiated sourcing, supply chain coordination, value addition, quality assurance, logistics, and embedded finance.",
  vision:
    "Unlock the Power of Choice for Conscious Customers and Responsible Producers.",
  mission:
    "Build origin-facing agri-commerce systems that enable responsible producers to access better markets through value-chain coordination, appropriate support systems and stronger market connections.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Our Approach", href: "/approach" },
  { label: "Products", href: "/products" },
  { label: "Our Ecosystem", href: "/ecosystem" },
  { label: "Our Impact", href: "/impact" },
  { label: "Contact", href: "/contact" },
];

export const SYSTEM_PILLARS: {
  number: string;
  title: string;
  description: string;
  iconName: IconName;
}[] = [
  {
    number: "01",
    title: "Sourcing & Aggregation",
    description:
      "Structured origin procurement with FPOs, producer collectives, and remote farming communities.",
    iconName: "Sprout",
  },
  {
    number: "02",
    title: "Transportation & Warehousing",
    description:
      "Coordinated regional transit, organised storage, and steady round-the-year supply planning.",
    iconName: "Warehouse",
  },
  {
    number: "03",
    title: "Processing & Packaging",
    description:
      "Primary processing, grading, and specification-aligned packaging through ecosystem partners.",
    iconName: "Settings2",
  },
  {
    number: "04",
    title: "Quality & Certification Support",
    description:
      "Disciplined inspection protocols, traceability records, and guidance for buyer-aligned standards.",
    iconName: "ShieldCheck",
  },
  {
    number: "05",
    title: "Marketing & Fulfillment",
    description:
      "Demand alignment, commercial positioning, and reliable B2B execution for conscious buyers.",
    iconName: "PackageCheck",
  },
  {
    number: "06",
    title: "Capital Enhancement Solutions",
    description:
      "Ecosystem coordination linking trade workflows with appropriate financial institutions and partners.",
    iconName: "Landmark",
  },
];

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: "responsible-sourcing",
    code: "A",
    title: "Responsible Sourcing",
    shortDescription:
      "Connecting buyers directly with responsible producers, FPOs, and remote origin communities.",
    detailedDescription:
      "Aceworks builds structured, origin-facing sourcing networks across agricultural and tribal regions. By engaging directly with producer collectives, women farmers, and smallholder networks, we align harvest planning with buyer requirements while fostering fairer commercial participation.",
    capabilities: [
      "Direct origination across FPOs, farmer groups, and remote farming regions",
      "Alignment on responsible cultivation practices and harvest calendars",
      "Structured lot onboarding designed for transparent market participation",
    ],
    image: "/images/service-sourcing.jpg",
    imageAlt:
      "Responsible agricultural producer inspecting healthy crops at origin in golden light",
    iconName: "Sprout",
  },
  {
    id: "aggregation-primary-processing",
    code: "B",
    title: "Aggregation and Primary Processing",
    shortDescription:
      "Coordinating produce aggregation, stocking, primary processing, and organised commercial supply.",
    detailedDescription:
      "Fragmented origin harvests are consolidated into organised, commercial-grade lots through coordinated regional aggregation and primary processing workflows—cleaning, drying, hulling, sorting, and grading—with specialized partner enterprises.",
    capabilities: [
      "Volume consolidation preserving lot integrity and origin identity",
      "Coordinated primary processing, grading, and value addition with partner units",
      "Customised lot sizes and commercial packaging aligned to buyer specifications",
    ],
    image: "/images/service-processing.jpg",
    imageAlt:
      "Stainless steel agricultural sorting and grading tables inside a clean processing unit",
    iconName: "Layers",
  },
  {
    id: "quality-certification-traceability",
    code: "C",
    title: "Quality, Certification and Traceability",
    shortDescription:
      "Supporting quality assurance, certification readiness, lot traceability, and responsible handling.",
    detailedDescription:
      "Buyers require consistency, verifiable provenance, and adherence to clear specifications. Aceworks embeds quality verification, physical grading checks, traceability documentation, and certification support across every coordinated stage.",
    capabilities: [
      "Intake and pre-dispatch quality sampling and physical parameter checks",
      "Lot-level traceability linking origin communities to commercial dispatches",
      "Support for producer collectives navigating relevant certification pathways",
    ],
    image: "/images/service-quality.jpg",
    imageAlt:
      "Quality assurance specialist evaluating graded agricultural samples on a slate tray",
    iconName: "ShieldCheck",
  },
  {
    id: "logistics-supply-chain-coordination",
    code: "D",
    title: "Logistics & Supply Chain Coordination",
    shortDescription:
      "Coordinating transportation, warehousing, storage, and round-the-year supply arrangements.",
    detailedDescription:
      "By synchronizing specialized third-party logistics operators, warehousing partners, and regional storage networks, Aceworks coordinates movement from origin clusters to buyer destinations—supporting consistent inventory flow and round-the-year availability planning.",
    capabilities: [
      "Coordinated regional transport and inter-corridor freight orchestration",
      "Warehousing and storage coordination with vetted partner facilities",
      "Structured dispatch scheduling and trade documentation management",
    ],
    image: "/images/service-logistics.jpg",
    imageAlt:
      "Organized container logistics corridor at morning light representing coordinated freight",
    iconName: "Truck",
  },
  {
    id: "market-development-fulfillment",
    code: "E",
    title: "Market Development & Fulfillment",
    shortDescription:
      "Connecting origin produce with conscious buyers through demand alignment, marketing, and fulfillment.",
    detailedDescription:
      "Better markets require active demand-side orchestration. Aceworks works closely with institutional buyers, processors, retail brands, and export-oriented buyers to translate origin capabilities into stable commercial programs and reliable fulfillment.",
    capabilities: [
      "Commercial matching across domestic, institutional, and export-oriented channels",
      "Alignment on buyer grade standards, pricing stability, and delivery schedules",
      "Dedicated account coordination supporting end-to-end B2B fulfillment",
    ],
    image: "/images/connect-buyers.jpg",
    imageAlt:
      "Commercial buyer evaluating agricultural commodity samples in a sourcing studio",
    iconName: "Globe2",
  },
  {
    id: "embedded-agri-finance",
    code: "F",
    title: "Embedded Agri-Finance",
    shortDescription:
      "Facilitating capital enhancement solutions through suitable financial institutions and ecosystem partners.",
    detailedDescription:
      "Working capital bottlenecks frequently force premature distress sales at origin. Aceworks coordinates trade visibility and commercial structures that enable banks, NBFCs, impact investors, and financial partners to extend appropriate liquidity support across the value chain.",
    capabilities: [
      "Facilitation of value-chain financing partnerships with banks and NBFCs",
      "Trade-milestone visibility helping reduce perceived risk across origin transactions",
      "Supporting better sale timing so producers are not forced into distress liquidation",
    ],
    image: "/images/service-finance.jpg",
    imageAlt:
      "Agricultural sample jars beside trade planning ledger and analytics on an oak desk",
    iconName: "Landmark",
  },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Responsible Producers",
    summary: "Smallholders, FPOs, women, and tribal farming communities.",
    detail:
      "Responsible growers cultivate distinctive produce at origin, supported with clear quality expectations and seasonal crop alignment.",
    focus: "Origin Stewardship",
  },
  {
    step: "02",
    title: "Sourcing and Aggregation",
    summary: "Direct origination and lot consolidation.",
    detail:
      "Dispersed yields are collected through structured regional intake workflows and consolidated without losing lot identity.",
    focus: "Organised Intake",
  },
  {
    step: "03",
    title: "Processing and Value Addition",
    summary: "Cleaning, grading, and primary preparation.",
    detail:
      "Partner micro and small processors prepare produce into standardised, value-added commercial grades and pack formats.",
    focus: "Value Creation",
  },
  {
    step: "04",
    title: "Quality and Certification",
    summary: "Inspection, traceability, and standards support.",
    detail:
      "Lot sampling, moisture and physical verification, traceability records, and certification support ensure specification readiness.",
    focus: "Verified Trust",
  },
  {
    step: "05",
    title: "Logistics and Warehousing",
    summary: "Coordinated storage and corridor transit.",
    detail:
      "Partner warehousing and freight operators handle safe storage and timely dispatch across domestic and export lanes.",
    focus: "Reliable Movement",
  },
  {
    step: "06",
    title: "Market Access and Fulfillment",
    summary: "Demand alignment and commercial execution.",
    detail:
      "Produce is matched to institutional demand with coordinated trade documentation, fulfillment tracking, and capital enablement.",
    focus: "Commercial Alignment",
  },
  {
    step: "07",
    title: "Buyers and Conscious Customers",
    summary: "Dependable supply for discerning markets.",
    detail:
      "Institutional buyers, processors, exporters, and conscious brands receive traceable, quality-consistent agricultural commodities.",
    focus: "Shared Opportunity",
  },
];

export const WHO_WE_SERVE = [
  {
    number: "01",
    title: "FPOs and Producer Groups",
    description:
      "Farmer Producer Organisations, cooperatives, and community collectives seeking organised market channels, better sale timing, and ecosystem support.",
    iconName: "Users" as IconName,
  },
  {
    number: "02",
    title: "Processors and Value-Add Partners",
    description:
      "Micro, small, and regional processing enterprises integrating primary preparation, sorting, and packaging into structured B2B supply chains.",
    iconName: "Settings2" as IconName,
  },
  {
    number: "03",
    title: "Institutional Buyers",
    description:
      "Food manufacturers, ingredient buyers, and hospitality or enterprise procurement teams requiring dependable volume and specification consistency.",
    iconName: "Building2" as IconName,
  },
  {
    number: "04",
    title: "Export-Oriented Buyers",
    description:
      "International traders and importers looking for traceable origin lots, clear documentation, and alignment with cross-border quality norms.",
    iconName: "Globe2" as IconName,
  },
  {
    number: "05",
    title: "Brands Seeking Traceable & Differentiated Supply",
    description:
      "Conscious consumer brands sourcing distinctive regional crops, millets, spices, and natural ingredients backed by transparent origin narratives.",
    iconName: "Leaf" as IconName,
  },
];

export const FOCUS_AREAS: {
  number: string;
  title: string;
  description: string;
  iconName: IconName;
  href: string;
}[] = [
  {
    number: "01",
    title: "Responsible Sourcing",
    description:
      "Building transparent, direct origin relationships with responsible producers and community-led collectives.",
    iconName: "Sprout",
    href: "/solutions#responsible-sourcing",
  },
  {
    number: "02",
    title: "Aggregation and Primary Processing",
    description:
      "Structuring fragmented regional harvests into clean, graded, commercially viable supply lots.",
    iconName: "Layers",
    href: "/solutions#aggregation-primary-processing",
  },
  {
    number: "03",
    title: "Quality, Certification and Traceability",
    description:
      "Embedding verification protocols, origin documentation, and standards support across every lot.",
    iconName: "ShieldCheck",
    href: "/solutions#quality-certification-traceability",
  },
  {
    number: "04",
    title: "Market Development and Fulfillment",
    description:
      "Aligning origin supply with conscious B2B buyers through structured commercial execution.",
    iconName: "PackageCheck",
    href: "/solutions#market-development-fulfillment",
  },
  {
    number: "05",
    title: "Embedded Agri-Finance",
    description:
      "Connecting value-chain workflows with financial institutions to reduce origin liquidity constraints.",
    iconName: "Landmark",
    href: "/solutions#embedded-agri-finance",
  },
  {
    number: "06",
    title: "FPO and Partner-Enterprise Enablement",
    description:
      "Strengthening operational readiness across producer organisations and regional value-add enterprises.",
    iconName: "Handshake",
    href: "/ecosystem",
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "nuts",
    number: "01",
    name: "Nuts",
    subtitle: "Tree nuts, makhana, and kernel categories",
    items: ["Cashew nuts", "Foxnuts / Makhana", "Groundnuts", "Walnuts"],
    image: "/images/product-nuts.jpg",
    imageAlt:
      "Raw cashew nuts, foxnuts (makhana), groundnuts, and walnuts in natural ceramic bowls",
  },
  {
    id: "spices",
    number: "02",
    name: "Spices",
    subtitle: "Whole aromatic and culinary spices from origin regions",
    items: [
      "Black Pepper",
      "Cardamom",
      "Carom Seed (Ajwain)",
      "Cumin",
      "Fennel",
      "Red Chillies",
      "Turmeric",
    ],
    image: "/images/product-spices.jpg",
    imageAlt:
      "Whole Indian spices including black pepper, cardamom, cumin, fennel, turmeric, and red chillies",
  },
  {
    id: "beverages",
    number: "03",
    name: "Beverages",
    subtitle: "Origin-grown estate and smallholder beverage crops",
    items: ["Coffee", "Tea"],
    image: "/images/product-beverages.jpg",
    imageAlt:
      "Graded coffee beans and highland loose tea leaves in sample jars and cupping bowls",
  },
  {
    id: "seeds-oilseeds",
    number: "04",
    name: "Seeds and Oilseeds",
    subtitle: "Culinary, oil-bearing, and specialty seed crops",
    items: ["Sesame Seeds", "Niger Seeds", "Flax Seeds", "Watermelon Seeds"],
    image: "/images/product-seeds.jpg",
    imageAlt:
      "Sesame seeds, niger seeds, flax seeds, and watermelon seeds arranged in wooden scoops",
  },
  {
    id: "dried-fruits-vegetables",
    number: "05",
    name: "Dried Fruits and Vegetables",
    subtitle: "Dehydrated produce and value-added botanicals",
    items: ["Carrot", "Ginger", "Onion", "Papaya", "Raisins", "Strawberry"],
    image: "/images/product-dried-produce.jpg",
    imageAlt:
      "Naturally dried raisins, papaya, ginger, onion flakes, and dehydrated vegetables",
  },
  {
    id: "sweeteners",
    number: "06",
    name: "Sweeteners",
    subtitle: "Natural, minimally processed sweetening ingredients",
    items: ["Jaggery", "Honey", "Stevia"],
    image: "/images/product-sweeteners.jpg",
    imageAlt:
      "Artisanal cane jaggery blocks, raw honey in glass jar, and dried stevia leaves",
  },
  {
    id: "fibres",
    number: "07",
    name: "Fibres",
    subtitle: "Plant-based natural agricultural and wild fibres",
    items: ["Cotton", "Jute", "Nettle Fibre"],
    image: "/images/product-fibres.jpg",
    imageAlt:
      "Natural cotton bolls, raw golden jute bundles, and wild nettle fibre hanks",
  },
  {
    id: "superfood-grains-millets",
    number: "08",
    name: "Superfood Grains and Millets",
    subtitle: "Climate-resilient ancient grains and nutrient-dense millets",
    items: ["Amaranth", "Ragi", "Quinoa", "Chia Seeds", "Buckwheat"],
    image: "/images/product-millets.jpg",
    imageAlt:
      "Ragi, amaranth, quinoa, chia seeds, and buckwheat in stoneware bowls",
  },
  {
    id: "fruits-vegetables",
    number: "09",
    name: "Fruits and Vegetables",
    subtitle: "Seasonal horticultural produce (depending on availability from target regions)",
    items: [
      "Apple",
      "Carrot",
      "Citrus Fruits",
      "Cucumber",
      "Garlic",
      "Green Chillies",
      "Green Peas",
      "Mango",
      "Onion",
      "Pomegranate",
      "Potato",
      "Tender Coconut",
      "Tomato",
    ],
    image: "/images/product-fresh-produce.jpg",
    imageAlt:
      "Fresh apples, pomegranates, citrus, tender coconuts, green peas, and garlic in wooden crates",
  },
];

export const ECOSYSTEM_STAKEHOLDER_GROUPS: EcosystemStakeholderGroup[] = [
  {
    id: "producer-communities",
    code: "01",
    title: "Producer Communities",
    summary:
      "Farmers in remote, tribal, forest-fringe, drought-prone, hilly, and coastal regions, alongside women farmers, differently-abled farmers, and smallholders.",
    stakeholders: [
      "FPOs & Higher-Level FPO Organisations",
      "Farmer Groups",
      "Smallholders",
      "Women Farmers",
      "Tribal Farmers",
      "Differently-Abled Farmers",
    ],
    iconName: "Users",
  },
  {
    id: "supply-chain-partners",
    code: "02",
    title: "Supply Chain Partners",
    summary:
      "Micro and small processors, community enterprises (especially of women SHG members), and regional service partners enabling value addition and year-round supply.",
    stakeholders: [
      "Micro and Small Processors",
      "Community Enterprises (Women SHG Members)",
      "Warehousing Partners",
      "Logistics Partners",
      "Packaging Partners",
      "Value-Addition Enterprises",
    ],
    iconName: "Truck",
  },
  {
    id: "institutional-partners",
    code: "03",
    title: "Institutional Partners",
    summary:
      "Government agencies, international development agencies, civil society organisations, grassroots NGOs, financial institutions, impact investors, and agri-tech start-ups.",
    stakeholders: [
      "Government Agencies",
      "International Development Agencies",
      "Civil Society Organisations",
      "Grassroots NGOs",
      "Financial Institutions",
      "Banks and NBFCs",
      "Impact Investors",
      "Agri-Tech Start-ups",
    ],
    iconName: "Landmark",
  },
  {
    id: "market-partners",
    code: "04",
    title: "Market Partners",
    summary:
      "Institutional buyers, importers, export-oriented buyers, processors, distributors, and retail brands seeking traceable, responsibly sourced produce.",
    stakeholders: [
      "Institutional Buyers",
      "Importers",
      "Export-Oriented Buyers",
      "Processors",
      "Distributors",
      "Retail Brands",
    ],
    iconName: "Building2",
  },
];

export const ABOUT_VALUES = [
  {
    title: "Fair Value Realization",
    description:
      "Strengthening producer channels, timing, and product forms so value generated at origin is shared more equitably across the chain.",
  },
  {
    title: "Responsible Production",
    description:
      "Supporting agricultural practices and origin stewardship that respect soil, ecosystems, and long-term community resilience.",
  },
  {
    title: "Transparent Transactions",
    description:
      "Clear specifications, lot traceability, and honest commercial terms across producers, operational partners, and buyers.",
  },
  {
    title: "Collaborative Value Chains",
    description:
      "Bringing producer groups, processors, logistics providers, institutions, and buyers together in mutually reinforcing partnerships.",
  },
];

export const IMPACT_PILLARS = [
  {
    number: "01",
    title: "Better Market Realization & Producer Participation",
    description:
      "By replacing fragmented, urgent distress sales with structured aggregation, appropriate timing, and direct commercial linkage, producers gain stronger participation in organised agri-food value chains.",
    highlights: [
      "Stronger alignment between harvest preparation and market demand",
      "Support for better forms of sale beyond raw, unsorted spot trades",
      "Durable buyer relationships built on quality and consistency",
    ],
    image: "/images/community-india.jpg",
    imageAlt:
      "Indian farming community producers inspecting agricultural crops in terraced fields",
  },
  {
    number: "02",
    title: "Empowering Remote, Tribal, Women & Differently-Abled Farmers",
    description:
      "Geographic isolation and social barriers often leave remote, tribal, women, and differently-abled farmers outside organised agricultural commerce. Aceworks focuses on origin-facing inclusion that brings these communities into structured value chains.",
    highlights: [
      "Origin-level engagement tailored to remote and tribal growing belts",
      "Inclusive participation pathways for women and differently-abled growers",
      "Strengthening FPO capabilities to represent collective producer interests",
    ],
    image: "/images/connect-producers.jpg",
    imageAlt:
      "Agricultural cooperative producers inspecting harvest together in warm sunlight",
  },
  {
    number: "03",
    title: "Responsible, Traceable & Fair Trade",
    description:
      "Conscious buyers increasingly ask where their ingredients originate and how they are handled. Structured lot documentation, quality verification, and transparent pricing norms create trust from farm to fulfillment.",
    highlights: [
      "Lot-level traceability connecting commercial supply to origin networks",
      "Quality assurance and certification support aligned to market standards",
      "Reliable supply continuity backed by inclusive business partnerships",
    ],
    image: "/images/service-quality.jpg",
    imageAlt:
      "Quality specialist inspecting graded agricultural commodities with testing tools",
  },
];

export const FOOTER_BUSINESS_LINKS = [
  {
    label: "Producer / FPO Partnership",
    href: "/contact?type=Producer%20%2F%20FPO%20Partnership",
  },
  {
    label: "Buyer / Sourcing Enquiry",
    href: "/contact?type=Buyer%20%2F%20Sourcing%20Enquiry",
  },
  {
    label: "Processing & Value Addition",
    href: "/contact?type=Processing%20%2F%20Value%20Addition%20Partnership",
  },
  {
    label: "Institutional & Financial",
    href: "/contact?type=Institutional%20Collaboration",
  },
];

export const CONTACT_PLACEHOLDERS = {
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "aceworks@naturalimpact.global",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 97172 45823",
  address:
    process.env.NEXT_PUBLIC_CONTACT_LOCATION ||
    "Noida One, Block B Industrial Area, Sector-62, Noida, Delhi NCR, India",
};
