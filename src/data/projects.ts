import { imageFor } from "@/lib/site";

export type Project = {
  title: string;
  sector: string;
  size: string;
  location: string;
  description: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: "Jeddah-Makkah Digital Trade Hub",
    sector: "Digital Economy",
    size: "PPP / BOT structure",
    location: "Jeddah-Makkah Region",
    description: "A regional hub connecting Made in Saudi manufacturers, OIC buyers, logistics partners, FinTech providers, and market intelligence services.",
    image: imageFor("photo-1497366754035-f200968a6e72")
  },
  {
    title: "OIC Food Security Investment Platform",
    sector: "Agriculture and Food Security",
    size: "Multi-country investment pipeline",
    location: "Saudi Arabia, Sudan, Africa, OIC markets",
    description: "Structured agriculture, processing, cold-chain, storage, and export projects designed to strengthen regional food security.",
    image: imageFor("photo-1500382017468-9049fed747ef")
  },
  {
    title: "Strategic Trade and Logistics Hubs",
    sector: "Logistics",
    size: "10-hub development target",
    location: "Red Sea, Africa, and OIC corridors",
    description: "Warehousing, freight forwarding, customs support, free-zone access, route optimization, and shipment tracking infrastructure.",
    image: imageFor("photo-1586528116311-ad8dd3c8310d")
  },
  {
    title: "Golden Key Accelerator Fund",
    sector: "Innovation and Entrepreneurship",
    size: "100 startups annually",
    location: "MENA, Africa, OIC countries",
    description: "Acceleration, mentorship, investment readiness, demo days, and investor connections for startups in AI, FinTech, AgriTech, HealthTech, and climate technology.",
    image: imageFor("photo-1551288049-bebda4e38f71")
  },
  {
    title: "Tourism and Heritage Investment Corridor",
    sector: "Tourism",
    size: "Investor brief available",
    location: "Saudi Arabia and partner countries",
    description: "Tourism technology, hospitality, cultural routes, exhibitions, conferences, and destination development opportunities.",
    image: imageFor("photo-1511578314322-379afb476865")
  },
  {
    title: "Cross-Border FinTech Settlement Network",
    sector: "FinTech",
    size: "Bank and FinTech partnership model",
    location: "Saudi Arabia, Sudan, OIC countries",
    description: "Digital payments, escrow, letters of credit, trade finance, cross-border settlements, bank integrations, and digital wallets.",
    image: imageFor("photo-1556742049-0cfed4f6a45d")
  },
  {
    title: "Manufacturing Export Promotion Program",
    sector: "Manufacturing",
    size: "12,000 factory linkage potential",
    location: "Kingdom of Saudi Arabia",
    description: "A program to connect Saudi factories with global buyers, distributors, importers, trade leads, and digital catalogues.",
    image: imageFor("photo-1513828583688-c52646db42da")
  },
  {
    title: "Healthcare and Education PPP Pipeline",
    sector: "Healthcare and Education",
    size: "PPP project pipeline",
    location: "Africa and OIC countries",
    description: "Investment-ready healthcare, training, EdTech, capacity-building, and institutional partnership opportunities.",
    image: imageFor("photo-1576091160399-112ba8d25d1d")
  }
];
