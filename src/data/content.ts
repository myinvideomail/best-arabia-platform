import {
  BadgeCheck,
  Banknote,
  Blocks,
  Building2,
  Cpu,
  Factory,
  Globe2,
  Landmark,
  Leaf,
  Network,
  Ship,
  ShieldCheck,
  Truck,
  Warehouse,
  Wheat
} from "lucide-react";
import { imageFor } from "@/lib/site";

export const heroImages = {
  home: imageFor("photo-1578575437130-527eed3abbec"),
  marketplace: imageFor("photo-1586528116311-ad8dd3c8310d"),
  investment: imageFor("photo-1500382017468-9049fed747ef"),
  logistics: imageFor("photo-1601584115197-04ecc0da31d7"),
  freeZones: imageFor("photo-1494412651409-8963ce7935a7"),
  technology: imageFor("photo-1551288049-bebda4e38f71"),
  events: imageFor("photo-1511578314322-379afb476865"),
  knowledge: imageFor("photo-1497366754035-f200968a6e72"),
  about: imageFor("photo-1521737604893-d14cc237f11d"),
  contact: imageFor("photo-1560179707-f14e90ef3623")
};

export const pillars = [
  {
    title: "Inter-Trade Marketplace",
    description:
      "A digital marketplace for product listings, buyer-seller matching, trade leads, RFQ management, market intelligence, export promotion, and digital catalogues.",
    icon: Globe2
  },
  {
    title: "Investment Gateway",
    description:
      "A gateway for PPP, BOT, government projects, feasibility studies, investor matchmaking, due diligence support, and investment roadshows.",
    icon: Banknote
  },
  {
    title: "Trade and Logistics Corridors",
    description:
      "Freight forwarding, trucking, warehousing, cold chain, customs clearance, route optimization, shipment tracking, and supply chain management.",
    icon: Truck
  },
  {
    title: "Innovation and Digital Economy",
    description:
      "AI, big data, machine learning, FinTech, blockchain, predictive analytics, smart trade systems, and startup acceleration.",
    icon: Cpu
  }
];

export const statistics = [
  "$10B Target Opportunities by 2030",
  "1,000+ Companies Connected Annually",
  "20+ PPP & BOT Projects Annually",
  "5,000+ Summit Participants",
  "1,000 SMEs Supported",
  "10 Smart Trade Hubs",
  "100 Startups Accelerated Annually",
  "50 Institutional Partnerships"
];

export const sectors = [
  { title: "Agriculture", icon: Wheat, image: imageFor("photo-1500382017468-9049fed747ef") },
  { title: "Livestock", icon: Leaf, image: imageFor("photo-1500595046743-cd271d694d30") },
  { title: "Industrial Zones", icon: Factory, image: imageFor("photo-1513828583688-c52646db42da") },
  { title: "Red Sea Logistics", icon: Ship, image: imageFor("photo-1494412651409-8963ce7935a7") },
  { title: "Warehousing", icon: Warehouse, image: imageFor("photo-1586528116311-ad8dd3c8310d") },
  { title: "Strategic Investment", icon: Landmark, image: imageFor("photo-1486406146926-c627a92ad1ab") }
];

export const partners = [
  "Islamic Development Bank Ecosystem",
  "OIC Organizations",
  "Public Investment Fund Ecosystem",
  "Saudi Development Bank",
  "Saudi Fund for Development",
  "SFID-Aligned Institutions",
  "Saudi Vision 2030 Partners",
  "Made in Saudi Manufacturers",
  "Sudan Free Zones Company",
  "Baseera SmartTech",
  "CONNECT2030 Network",
  "International Development Institutions"
];

export const freeZoneAdvantages = [
  {
    title: "Port Sudan Gateway",
    description:
      "Accelerate imports, exports, storage, inspection, and Red Sea connectivity through a strategic logistics gateway.",
    icon: Ship
  },
  {
    title: "Khartoum Business Hub",
    description:
      "Support exhibitions, B2B missions, investor meetings, company registration, and business expansion programs.",
    icon: Building2
  },
  {
    title: "Export Processing",
    description:
      "Create practical pathways for value-added processing, industrial development, packaging, and re-export.",
    icon: Blocks
  },
  {
    title: "Trusted Market Entry",
    description:
      "Help Saudi companies enter Sudan and Africa while enabling Sudanese companies to access Saudi and GCC markets.",
    icon: ShieldCheck
  }
];

export const technologyFeatures = [
  "AI trade matching",
  "ERP integration",
  "Smart transportation",
  "Smart logistics",
  "Smart supply chain",
  "Digital payments",
  "FinTech settlement",
  "Blockchain product traceability",
  "Supplier verification",
  "AI market intelligence",
  "Smart agriculture technology"
].map((title) => ({ title, icon: title.includes("AI") ? Cpu : title.includes("verification") ? BadgeCheck : Network }));

export const logisticsServices = [
  "Smart transportation corridors",
  "Smart logistics control tower",
  "Smart supply chain management",
  "Heavy truck transport",
  "Refrigerated trucks",
  "Livestock transport",
  "Agricultural product transport",
  "Meat and food transport",
  "Cross-border trucking",
  "Port-to-warehouse delivery",
  "Warehouse-to-market delivery"
];

export const smartLogistics = [
  "Real-time GPS tracking",
  "AI route optimization",
  "Supply chain visibility",
  "Temperature monitoring",
  "Thermostat-controlled cargo",
  "Cold-chain dashboard",
  "Delivery status alerts",
  "Digital proof of delivery",
  "Cargo condition reports"
];

const articleDetails: Record<string, { slug: string; excerpt: string; sections: string[] }> = {
  "How to Export from Saudi Arabia to Sudan": {
    slug: "export-saudi-arabia-to-sudan",
    excerpt: "A practical route map for Saudi manufacturers preparing documentation, buyers, logistics, payment terms, and Sudan market entry.",
    sections: [
      "Start with product classification, HS code confirmation, certificates of origin, commercial invoice structure, packing list standards, and buyer due diligence.",
      "Build a logistics plan that connects factory pickup, port handling, customs clearance, insurance, warehousing, and final delivery responsibilities.",
      "Use BEST Platform to identify buyers, issue RFQs, request shipping quotes, compare corridors, and prepare a partner-ready export file."
    ]
  },
  "How to Export from Sudan to Saudi Arabia": {
    slug: "export-sudan-to-saudi-arabia",
    excerpt: "Guidance for Sudanese suppliers preparing agriculture, livestock, food, and raw material exports for Saudi and GCC buyers.",
    sections: [
      "Prepare supplier verification materials, product specifications, quality certificates, health documents, and clear minimum order terms.",
      "Plan inspection, packaging, cold-chain needs, Port Sudan routing, Saudi customs requirements, and warehouse-to-market delivery.",
      "Use the marketplace to reach Saudi buyers, manage quotation requests, and connect product offers with logistics and payment readiness."
    ]
  },
  "Understanding Sudan Free Zones": {
    slug: "understanding-sudan-free-zones",
    excerpt: "An overview of free zone access, bonded warehousing, export processing, exhibitions, and market-entry use cases.",
    sections: [
      "Free zones can support storage, packaging, light processing, re-export, company presence, exhibitions, and regional distribution.",
      "Port Sudan offers logistics value for Red Sea trade, while Khartoum can support business development, meetings, and national market access.",
      "BEST Platform positions free zones as a structured bridge for Saudi companies entering Sudan and for Sudanese companies expanding outward."
    ]
  },
  "Agriculture Investment in Sudan": {
    slug: "agriculture-investment-sudan",
    excerpt: "A guide to production, irrigation, processing, logistics, and export models for strategic agriculture projects.",
    sections: [
      "Sudan's agriculture opportunity spans crop production, irrigation rehabilitation, storage, aggregation, milling, packaging, and export development.",
      "Investors should assess land access, water, operating partners, logistics, quality systems, offtake agreements, and phased capital deployment.",
      "BEST Platform can organize project briefs, partner discovery, buyer demand, and logistics assumptions into an investable pipeline."
    ]
  },
  "Logistics Corridors Between Saudi Arabia and Sudan": {
    slug: "logistics-corridors-saudi-sudan",
    excerpt: "How ports, trucking, warehousing, customs, and cold-chain services can connect marketplace demand with shipment execution.",
    sections: [
      "Corridor planning should compare cost, speed, cargo sensitivity, port handling, customs requirements, and final-mile delivery needs.",
      "Cold-chain and livestock cargo need temperature monitoring, health documentation, proof of delivery, and exception alerts.",
      "BEST Platform links buyers and sellers with shipment booking, transport quotes, GPS tracking, warehousing, and cargo condition reporting."
    ]
  },
  "Solar Energy Opportunities": {
    slug: "solar-energy-opportunities",
    excerpt: "Where solar parks, productive-use systems, storage, and agricultural energy can support Sudan development and Saudi technology partnerships.",
    sections: [
      "Solar investment can support industrial zones, farms, water pumping, cold storage, logistics hubs, and public infrastructure resilience.",
      "Project preparation should define site data, grid/off-grid model, offtakers, permits, storage needs, operating responsibilities, and financing.",
      "Technology partners can list equipment, services, EPC capacity, and maintenance models through BEST Platform."
    ]
  },
  "Livestock Trade Guide": {
    slug: "livestock-trade-guide",
    excerpt: "A structured look at livestock sourcing, veterinary documentation, transport, processing, and Saudi market delivery.",
    sections: [
      "Livestock trade requires reliable sourcing, health checks, quarantine planning, transport welfare, route timing, and buyer specification alignment.",
      "Processing and cold-chain models can add value through slaughtering, packaging, quality control, and temperature-monitored delivery.",
      "BEST Platform helps connect suppliers, processors, transporters, cold stores, and buyers in one coordinated workflow."
    ]
  },
  "Saudi Vision 2030 and Sudan Reconstruction Opportunities": {
    slug: "vision-2030-sudan-reconstruction",
    excerpt: "How Saudi industrial strength, capital, logistics, and technology can align with Sudan reconstruction and regional development.",
    sections: [
      "Vision 2030 creates momentum around industrial growth, logistics, food security, private-sector expansion, and international partnerships.",
      "Sudan reconstruction needs infrastructure, agriculture, energy, housing, logistics, manufacturing, digital services, and institutional capacity.",
      "BEST Platform can translate strategic alignment into projects, events, procurement opportunities, technology partnerships, and investment briefs."
    ]
  }
};

export const articles = [
  "How to Export from Saudi Arabia to Sudan",
  "How to Export from Sudan to Saudi Arabia",
  "Understanding Sudan Free Zones",
  "Agriculture Investment in Sudan",
  "Logistics Corridors Between Saudi Arabia and Sudan",
  "Solar Energy Opportunities",
  "Livestock Trade Guide",
  "Saudi Vision 2030 and Sudan Reconstruction Opportunities"
].map((title, index) => ({
  title,
  category: ["Export Guide", "Market Report", "Free Zones", "Investment Guide"][index % 4],
  readTime: `${6 + index} min read`,
  ...articleDetails[title],
  image: [
    imageFor("photo-1497366754035-f200968a6e72"),
    imageFor("photo-1500382017468-9049fed747ef"),
    imageFor("photo-1494412651409-8963ce7935a7"),
    imageFor("photo-1509391366360-2e959784a276")
  ][index % 4]
}));

export const marketplaceInsights = [
  {
    title: "Supplier readiness",
    description: "Company profiles can present trade licenses, product specifications, capacity, certifications, country of origin, and export history.",
    points: ["Verified business identity", "Minimum order terms", "Export documentation checklist"]
  },
  {
    title: "Buyer workflows",
    description: "Buyers can browse products, compare suppliers, send RFQs, request samples, and connect quote decisions with logistics support.",
    points: ["RFQ and procurement support", "Featured buyers and tenders", "Product-to-shipment pathway"]
  },
  {
    title: "Marketplace governance",
    description: "The platform is designed for trusted cross-border trade with clear supplier categories, inquiry capture, and partner onboarding.",
    points: ["Supplier type filters", "Country and category search", "Quote routing to platform team"]
  }
];

export const investmentInsights = [
  {
    title: "Project origination",
    description: "Opportunities are shaped into investor-ready briefs with sector logic, sponsor details, location context, capital needs, and next steps.",
    points: ["Agriculture and livestock pipelines", "Infrastructure and industrial zones", "Solar, mining, and manufacturing"]
  },
  {
    title: "Investor matching",
    description: "BEST Platform can match strategic investors, operators, developers, financiers, technology providers, and public sector stakeholders.",
    points: ["Saudi capital and expertise", "Sudan development priorities", "PPP and operating partner models"]
  },
  {
    title: "Execution support",
    description: "Project preparation can move from initial interest to data room, site visit, term sheet, logistics plan, and implementation roadmap.",
    points: ["Request investment brief", "Schedule roadshow meeting", "Submit new opportunity"]
  }
];

export const logisticsInsights = [
  {
    title: "Smart transportation corridors",
    description: "A product inquiry can become a smart transportation request with route planning, pickup, customs, warehousing, cold chain, and delivery status tied together.",
    points: ["Route optimization", "Port-to-hub planning", "Track cargo status"]
  },
  {
    title: "Smart logistics operations",
    description: "Agriculture, meat, food, livestock, machinery, and construction materials each need different handling, timing, temperature visibility, and documentation.",
    points: ["Control tower visibility", "Temperature-controlled food movement", "Heavy and project cargo routing"]
  },
  {
    title: "Smart supply chain resilience",
    description: "Smart supply chain features help reduce uncertainty with supplier verification, demand forecasting, GPS location, temperature history, delivery alerts, and digital proof of delivery.",
    points: ["Supply chain dashboard", "Cold-chain intelligence", "Cargo condition reports"]
  }
];

export const freeZoneInsights = [
  {
    title: "Market-entry base",
    description: "Free zones can support company presence, bonded storage, exhibitions, re-export, and controlled entry into Sudan and Africa.",
    points: ["Port Sudan access", "Khartoum business hub", "Saudi company entry support"]
  },
  {
    title: "Value-added processing",
    description: "Packaging, inspection, grading, light manufacturing, and export processing can raise product value before regional distribution.",
    points: ["Warehousing", "Export processing", "Industrial development"]
  },
  {
    title: "Corridor connectivity",
    description: "Free zones become stronger when connected with marketplace demand, logistics booking, technology systems, and event programs.",
    points: ["Saudi-Sudan trade corridor", "Africa-facing distribution", "GCC market access"]
  }
];

export const technologyInsights = [
  {
    title: "AI matching layer",
    description: "AI can recommend buyers, suppliers, investors, smart transportation routes, events, volunteer experts, and free zone pathways based on sector and commercial intent.",
    points: ["Buyer-supplier matching", "Investment recommendations", "Market intelligence alerts"]
  },
  {
    title: "Enterprise integration",
    description: "ERP, CRM, inventory, payments, smart logistics, and smart supply chain integrations can reduce manual friction across procurement and shipment execution.",
    points: ["ERP and supplier data", "Digital payment readiness", "Supply chain status integration"]
  },
  {
    title: "Trust infrastructure",
    description: "Verification, traceability, compliance, development finance, and institutional reporting tools help make cross-border trade more transparent and easier to finance.",
    points: ["Supplier verification", "Blockchain traceability", "Institutional reporting"]
  }
];

export const eventInsights = [
  {
    title: "Deal-focused forums",
    description: "Programs are designed around concrete sectors, project pipelines, buyer needs, supplier readiness, and follow-up meetings.",
    points: ["Business forums", "B2B matchmaking", "Investor roundtables"]
  },
  {
    title: "Trade missions",
    description: "Delegations can include site visits, port and free zone briefings, factory tours, project presentations, and logistics workshops.",
    points: ["Saudi missions to Sudan", "Sudanese supplier missions", "Port and zone visits"]
  },
  {
    title: "Training and capability building",
    description: "Workshops can help SMEs and large companies understand export documentation, quality systems, financing, and digital tools.",
    points: ["Export readiness", "Investment preparation", "Smart logistics training"]
  }
];

export const aboutInsights = [
  {
    title: "Trusted bridge",
    description: "BEST Platform is positioned as a practical economic bridge, not only a directory, connecting opportunity discovery with execution.",
    points: ["Trade", "Investment", "Logistics and events"]
  },
  {
    title: "Development focus",
    description: "The platform supports Sudan reconstruction and development while helping Saudi companies expand into Sudan and Africa.",
    points: ["Infrastructure", "Food security", "Industrial growth"]
  },
  {
    title: "Bilingual ecosystem",
    description: "The website now supports English and Arabic interactions, preparing the platform for government, investor, and business audiences.",
    points: ["English interface", "Arabic RTL support", "Partner-ready communications"]
  }
];

export const contactInsights = [
  {
    title: "One gateway for all requests",
    description: "Companies can use the contact workflow to submit products, investment opportunities, shipment needs, event ideas, and partnerships.",
    points: ["Company listing", "Product submission", "Investment brief request"]
  },
  {
    title: "Structured follow-up",
    description: "Submissions can be routed to marketplace, investment, logistics, technology, events, or free zone teams for next-step qualification.",
    points: ["Inquiry type selection", "Business email capture", "Message context"]
  },
  {
    title: "Partner onboarding",
    description: "Strategic partners can express interest in free zones, government programs, logistics capacity, technology integrations, and events.",
    points: ["Partner with us", "List your company", "Submit opportunity"]
  }
];
