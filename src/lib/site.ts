import { env } from "@/lib/env";

export const siteConfig = {
  name: "BEST Arabia",
  tagline: "Connecting Horizons, Building Prosperity",
  url: env.siteUrl,
  title: "BEST Arabia | Digital Economy, Inter-Trade, Investment & Innovation Platform",
  description:
    "BEST Arabia connects MENA, Africa, OIC countries, and global economies through trade, investment, logistics, FinTech, innovation, entrepreneurship, and digital transformation.",
  keywords: [
    "BEST Arabia",
    "digital economy",
    "smart transportation",
    "smart logistics",
    "smart supply chain",
    "sustainable integration",
    "PIF",
    "Saudi Development Bank",
    "Saudi Fund for Development",
    "SFID",
    "MENA countries",
    "inter-trade marketplace",
    "OIC investment",
    "MENA Africa trade",
    "Golden Key Accelerator",
    "BEST Arabia Summit",
    "Vision 2030",
    "Made in Saudi",
    "Silk Road 2030",
    "Jeddah Makkah economic corridor"
  ],
  ogImage: "/og-best-platform.svg"
};

export const imageFor = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
