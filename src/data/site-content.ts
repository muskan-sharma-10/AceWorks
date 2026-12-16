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
  videoSrc?: string;
  videoTitle?: string;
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
  image: string;
  imageAlt: string;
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
  image: string;
  imageAlt: string;
}[] = [
  {
    number: "01",
    title: "Sourcing & Aggregation",
    description:
      "Structured origin procurement with FPOs, producer collectives, and remote farming communities.",
    iconName: "Sprout",
    image: "/Website Pics/Copy of Green Fields with Fresh Crops.jpg",
    imageAlt: "Expansive green origin farmland supplying organised producer harvests",
  },
  {
    number: "02",
    title: "Transportation & Warehousing",
    description:
      "Coordination of transportation, warehousing, storage, and round-the-year supply support.",
    iconName: "Warehouse",
    image: "/images/service-logistics.jpg",
    imageAlt: "Coordinated agricultural transportation and regional warehousing corridor",
  },
  {
    number: "03",
    title: "Processing & Value Addition",
    description:
      "Primary processing and value addition support through micro, small, and regional partner enterprises.",
    iconName: "Settings2",
    image: "/Website Pics/Copy of Cashew Kernel from Bag.jpg",
    imageAlt: "Processed cashew kernels spilling from burlap aggregation sack",
  },
  {
    number: "04",
    title: "Quality & Certification Support",
    description:
      "Quality assurance, certification support, and traceability coordination across the value chain.",
    iconName: "ShieldCheck",
    image: "/Website Pics/Copy of IMG_Assortment of Spices.jpg",
    imageAlt: "Curated rows of whole spices inspected for quality consistency",
  },
  {
    number: "05",
    title: "Marketing & Fulfillment",
    description:
      "Demand alignment, market development, and fulfillment coordination for conscious buyers.",
    iconName: "PackageCheck",
    image: "/Website Pics/Copy of Grape Vineyard.jpg",
    imageAlt: "Healthy vineyard harvest aligned with structured buyer fulfillment",
  },
  {
    number: "06",
    title: "Capital Enhancement Solutions",
    description:
      "Coordination connecting farmers and FPOs with suitable financial institutions and ecosystem partners.",
    iconName: "Landmark",
    image: "/images/service-finance.jpg",
    imageAlt: "Origin commodity samples paired with institutional financing coordination",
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
      "Aceworks supports origin-facing sourcing with FPOs, farmer groups, women farmers, tribal farmers, and smallholder networks, helping align cultivation and harvest timing with buyer demand.",
    capabilities: [
      "Sourcing support with FPOs, farmer groups, and remote farming communities",
      "Coordination connecting origin producers with market demand",
      "Support for responsible production and fairer market participation",
    ],
    image: "/Website Pics/Copy of Cumin in Hand.jpg",
    imageAlt:
      "Farmer hands holding freshly harvested cumin at origin",
    videoSrc:
      "https://nruxwrwy1xdq5hca.public.blob.vercel-storage.com/121557022-team-farmers-raise-their-hands_H264HD1080-compressed.mp4",
    videoTitle: "Farming team celebrating harvest collaboration at origin",
    iconName: "Sprout",
  },
  {
    id: "aggregation-primary-processing",
    code: "B",
    title: "Aggregation and Primary Processing",
    shortDescription:
      "Coordinating produce aggregation, stocking, primary processing, and organised commercial supply.",
    detailedDescription:
      "Origin harvests are brought together through coordinated aggregation, stocking support, primary processing, and value addition with partner micro and small processors and community enterprises.",
    capabilities: [
      "Aggregation and stocking support to help manage periods of higher supply",
      "Primary processing and value-addition coordination through ecosystem partners",
      "Supply coordination aligned with buyer requirements",
    ],
    image: "/Website Pics/Copy of Coconut Sorting.jpg",
    imageAlt:
      "Origin workers aggregating and sorting agricultural produce at grove",
    videoSrc:
      "https://nruxwrwy1xdq5hca.public.blob.vercel-storage.com/128511980-burmese-factory-workers-produc.mp4",
    videoTitle: "Agricultural produce sorting and processing workflow",
    iconName: "Layers",
  },
  {
    id: "quality-certification-traceability",
    code: "C",
    title: "Quality, Certification and Traceability",
    shortDescription:
      "Supporting quality assurance, certification readiness, lot traceability, and responsible handling.",
    detailedDescription:
      "Buyers look for quality consistency, traceability, and responsible handling. Aceworks supports quality assurance, certification alignment, and traceability through ecosystem coordination.",
    capabilities: [
      "Quality assurance support aligned with buyer expectations",
      "Traceability coordination connecting origin producer communities with buyers",
      "Certification and labeling support for producer collectives",
    ],
    image: "/Website Pics/Copy of IMG_Quality Parchment Coffee from Tribals.jpg",
    imageAlt:
      "Tribal woman producer holding quality parchment coffee beans at origin",
    iconName: "ShieldCheck",
  },
  {
    id: "logistics-supply-chain-coordination",
    code: "D",
    title: "Logistics & Supply Chain Coordination",
    shortDescription:
      "Coordinating transportation, warehousing, storage, and round-the-year supply arrangements.",
    detailedDescription:
      "By coordinating with logistics partners and warehousing service providers, Aceworks supports transportation, storage, and round-the-year supply arrangements.",
    capabilities: [
      "Logistics coordination across origin regions and buyer markets",
      "Warehousing and storage coordination through ecosystem partners",
      "Support for round-the-year supply arrangements",
    ],
    image: "/images/service-logistics.jpg",
    imageAlt:
      "Coordinated agricultural logistics and supply chain corridor at morning light",
    iconName: "Truck",
  },
  {
    id: "market-development-fulfillment",
    code: "E",
    title: "Market Development & Fulfillment",
    shortDescription:
      "Connecting origin produce with conscious buyers through demand alignment, marketing, and fulfillment.",
    detailedDescription:
      "Aceworks works to connect origin collectives with institutional buyers, processors, retail brands, and export-oriented buyers through marketing and fulfillment coordination.",
    capabilities: [
      "Demand-driven supply chain coordination with conscious buyers",
      "Marketing and fulfillment support aligned with buyer requirements",
      "Supporting market access and transparent pricing alignment",
    ],
    image: "/Website Pics/Copy of Foodhall Vasant Kunj New Delhi 2.jpg",
    imageAlt:
      "Modern food retail shelves displaying packaged grains, oils, nuts, and natural produce",
    iconName: "Globe2",
  },
  {
    id: "embedded-agri-finance",
    code: "F",
    title: "Embedded Agri-Finance",
    shortDescription:
      "Facilitating capital enhancement solutions through suitable financial institutions and ecosystem partners.",
    detailedDescription:
      "Access to credit and infrastructure often limits how farmers and FPOs participate in agricultural markets. Aceworks helps connect producers and producer collectives with financial institutions, banks, NBFCs, and impact investors.",
    capabilities: [
      "Connecting farmers and FPOs with banks, NBFCs, and impact investors",
      "Capital enhancement solutions addressing credit and infrastructure gaps",
      "Supporting better timing of sale so producers are not forced into distress sales",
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
    summary: "Origin sourcing and aggregation support.",
    detail:
      "Produce is sourced and aggregated through FPOs and regional producer collectives to improve market readiness.",
    focus: "Organised Intake",
  },
  {
    step: "03",
    title: "Processing and Value Addition",
    summary: "Primary processing and value addition.",
    detail:
      "Partner micro and small processors support primary processing and value addition for origin produce.",
    focus: "Value Creation",
  },
  {
    step: "04",
    title: "Quality and Certification",
    summary: "Quality assurance, traceability, and certification support.",
    detail:
      "Quality assurance, traceability, responsible handling, and certification support help align origin supply with buyer needs.",
    focus: "Verified Trust",
  },
  {
    step: "05",
    title: "Logistics and Warehousing",
    summary: "Coordinated storage and transportation.",
    detail:
      "Partner warehousing and logistics providers support stocking, safe storage, and round-the-year supply arrangements.",
    focus: "Reliable Movement",
  },
  {
    step: "06",
    title: "Market Access and Fulfillment",
    summary: "Marketing, fulfillment, and market access.",
    detail:
      "Produce connects to conscious buyers through coordinated marketing, fulfillment, and embedded agri-finance support.",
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
      "Micro, small, and regional processing enterprises integrating primary processing and value addition into structured B2B supply chains.",
    iconName: "Settings2" as IconName,
  },
  {
    number: "03",
    title: "Institutional Buyers",
    description:
      "Institutional food buyers and enterprise procurement teams seeking reliable, traceable, and responsibly sourced supply.",
    iconName: "Building2" as IconName,
  },
  {
    number: "04",
    title: "Export-Oriented Buyers",
    description:
      "International traders and importers looking for traceable origin lots, certification support, and round-the-year supply continuity.",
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
  image: string;
  imageAlt: string;
}[] = [
  {
    number: "01",
    title: "Responsible Sourcing",
    description:
      "Building transparent, direct origin relationships with responsible producers and community-led collectives.",
    iconName: "Sprout",
    href: "/solutions#responsible-sourcing",
    image: "/Website Pics/Copy of Honey.jpg",
    imageAlt: "Wild forest beehive and responsible natural sourcing at origin",
  },
  {
    number: "02",
    title: "Aggregation and Primary Processing",
    description:
      "Structuring fragmented regional harvests into clean, graded, commercially viable supply lots.",
    iconName: "Layers",
    href: "/solutions#aggregation-primary-processing",
    image: "/Website Pics/Copy of Inshell and Deshelled Peanuts.jpg",
    imageAlt: "Inshell and deshelled groundnuts prepared through primary aggregation",
  },
  {
    number: "03",
    title: "Quality, Certification and Traceability",
    description:
      "Supporting quality assurance, traceability, and certification across agricultural supply.",
    iconName: "ShieldCheck",
    href: "/solutions#quality-certification-traceability",
    image: "/Website Pics/Copy of Honeybee on Wild Flower.jpg",
    imageAlt: "Honeybee pollinating wild agricultural flora representing ecological stewardship",
  },
  {
    number: "04",
    title: "Market Development and Fulfillment",
    description:
      "Connecting origin supply with conscious buyers through marketing and fulfillment coordination.",
    iconName: "PackageCheck",
    href: "/solutions#market-development-fulfillment",
    image: "/Website Pics/Copy of Berries Mix.jpg",
    imageAlt: "Fresh market-ready berries aligned with discerning buyer demand",
  },
  {
    number: "05",
    title: "Embedded Agri-Finance",
    description:
      "Connecting value-chain workflows with financial institutions to reduce origin liquidity constraints.",
    iconName: "Landmark",
    href: "/solutions#embedded-agri-finance",
    image: "/Website Pics/Copy of Business Targets.jpg",
    imageAlt: "Structured financial and commercial planning for agricultural enterprises",
  },
  {
    number: "06",
    title: "FPO and Partner-Enterprise Enablement",
    description:
      "Strengthening operational readiness across producer organisations and regional value-add enterprises.",
    iconName: "Handshake",
    href: "/ecosystem",
    image: "/Website Pics/Copy of Brainstorming & Planning.jpg",
    imageAlt: "Collaborative planning and capacity enablement with partner enterprises",
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "nuts",
    number: "01",
    name: "Nuts",
    subtitle: "Tree nuts, makhana, and kernel categories",
    items: ["Cashew nuts", "Foxnuts / Makhana", "Groundnuts", "Walnuts"],
    image: "/Website Pics/Copy of Cashew Kernel from Bag.jpg",
    imageAlt:
      "Cashew kernels in natural burlap sack on timber surface",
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
    image: "/Website Pics/Copy of IMG_Assortment of Spices.jpg",
    imageAlt:
      "Assortment of whole spices including cumin, peppercorns, cinnamon, and dried spices",
  },
  {
    id: "beverages",
    number: "03",
    name: "Beverages",
    subtitle: "Origin-grown estate and smallholder beverage crops",
    items: ["Coffee", "Tea"],
    image: "/Website Pics/Copy of Coffee Cherry and Parchment.jpg",
    imageAlt:
      "Fresh red coffee cherries alongside dried coffee parchment beans",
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
    image: "/Website Pics/Copy of Dried Fruits Assortment.jpg",
    imageAlt:
      "Assortment of naturally dried fruits, raisins, papaya, and dehydrated produce",
  },
  {
    id: "sweeteners",
    number: "06",
    name: "Sweeteners",
    subtitle: "Natural, minimally processed sweetening ingredients",
    items: ["Jaggery", "Honey", "Stevia"],
    image: "/Website Pics/Copy of Honey Dripping in Jar.jpg",
    imageAlt:
      "Pure natural honey dripping from wooden dipper into glass jar",
  },
  {
    id: "fibres",
    number: "07",
    name: "Fibres",
    subtitle: "Plant-based natural agricultural and wild fibres",
    items: ["Cotton", "Jute", "Nettle Fibre"],
    image: "/Website Pics/Copy of Jute Products.jpg",
    imageAlt:
      "Natural jute burlap fabric, twine spools, and braided fibre ropes",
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
    image: "/Website Pics/Copy of F&V for Website.jpg",
    imageAlt:
      "Fresh apples, citrus fruits, cucumber, tomatoes, onion, green chillies, and garlic",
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
    image: "/Website Pics/Copy of Carrying Coconut on Shoulders.jpg",
    imageAlt: "Coastal producer carrying harvested coconuts at origin",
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
    image: "/Website Pics/Copy of Cashew Strip for Packaging.jpg",
    imageAlt: "Sorted cashew kernels prepared by primary processing and packaging partners",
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
    image: "/Website Pics/Copy of Brainstorming & Planning.jpg",
    imageAlt: "Institutional ecosystem planning and collaborative governance",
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
    image: "/Website Pics/Copy of Foodhall Vasant Kunj New Delhi 2.jpg",
    imageAlt: "Modern food retail shelves carrying natural agricultural produce for conscious buyers",
  },
];

export const ABOUT_VALUES = [
  {
    title: "Responsible Production and Fair Value",
    description:
      "Helping responsible producers capture the value of responsible production through better timing, better channels, better forms of sale, and fair terms of exchange.",
    image: "/Website Pics/Copy of Honeybee on Pink Flower.jpg",
    imageAlt: "Pollinator on vibrant pink blossom in responsible farming landscape",
  },
  {
    title: "Unlocking Value through Synergistic Agri-Food Ecosystems",
    description:
      "Delivering higher value to producers and consumers by eliminating non-value-adding intermediation and coordinating multi-stakeholder networks.",
    image: "/Website Pics/Copy of Honeybee on Blue Flowers.jpg",
    imageAlt: "Synergistic natural pollination among blue agricultural flowers",
  },
  {
    title: "Collaborative Value Chains",
    description:
      "Demonstrating the innate strengths of collaborative value-chain structures where farmers, FPOs, processors, buyers, and financial institutions pursue win-win outcomes.",
    image: "/Website Pics/Copy of Honeybee Butterfly on Flower.jpg",
    imageAlt: "Coexisting pollinators on flowering crops symbolizing collaborative ecosystems",
  },
  {
    title: "Inclusive Business Model",
    description:
      "Rooted in trusteeship and social-business principles to unlock latent value for producer collectives and conscious consumers through eco-friendly, traceable, fair, safe agri-food produce.",
    image: "/Website Pics/Copy of Joyful Children walking to School.jpg",
    imageAlt: "Rural farming community children walking together in sunlight",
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
      "Stronger market connections between producer collectives and conscious buyers",
    ],
    image: "/Website Pics/Copy of Coconut Harvesting from Tree.jpg",
    imageAlt:
      "Producer harvesting coconuts at height in coastal origin grove",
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
    image: "/Website Pics/Copy of Farmer Reflecting in Makeshift Shed.jpg",
    imageAlt:
      "Smallholder farmer standing beside maize field in morning origin landscape",
    videoSrc:
      "https://nruxwrwy1xdq5hca.public.blob.vercel-storage.com/099076499-happy-asian-senior-farmer-and-_H264HD1080.mov",
    videoTitle: "Senior farmer and rural farming community at origin",
  },
  {
    number: "03",
    title: "Responsible, Traceable & Fair Trade",
    description:
      "Conscious buyers increasingly ask where their ingredients originate and how they are handled. Traceability, quality assurance, and fair, transparent terms build trust across the value chain.",
    highlights: [
      "Traceability support connecting commercial supply to origin networks",
      "Quality assurance and certification support aligned with buyer expectations",
      "Collaborative and inclusive business partnerships across stakeholders",
    ],
    image: "/Website Pics/Copy of IMG_Quality Parchment Coffee from Tribals.jpg",
    imageAlt:
      "Tribal woman farmer holding quality parchment coffee beans",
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
