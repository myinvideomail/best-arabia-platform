export type InvestmentOpportunitySeed = {
  name: string;
  subcategory: string;
  country: string;
  location: string;
  ticketSize: string;
  stage: string;
  summary: string;
  details: string;
  contactName: string;
  contactEmail: string;
};

export type InvestmentCategorySeed = {
  name: string;
  description: string;
  subcategories: string[];
  opportunities: InvestmentOpportunitySeed[];
};

export const investmentCategories: InvestmentCategorySeed[] = [
  {
    name: "Transportation",
    description: "Smart mobility, freight, ports, fleet, rail, aviation, and corridor infrastructure opportunities.",
    subcategories: ["Smart Transportation", "Ports & Maritime", "Rail & Dry Ports", "Fleet & Trucking", "Aviation & Cargo", "Last-Mile Mobility"],
    opportunities: [
      { name: "Red Sea Smart Freight Corridor", subcategory: "Smart Transportation", country: "Saudi Arabia / MENA", location: "Jeddah-Makkah to Red Sea corridor", ticketSize: "Premium detail", stage: "Concept ready", summary: "A smart route optimization and freight visibility corridor.", details: "Premium subscribers receive route assumptions, operating model, partner shortlist, and corridor demand notes.", contactName: "BEST Arabia Transport Desk", contactEmail: "transport@bestarabia.com" },
      { name: "Jeddah Dry Port and Bonded Logistics Node", subcategory: "Rail & Dry Ports", country: "Saudi Arabia", location: "Jeddah region", ticketSize: "Premium detail", stage: "PPP screening", summary: "A dry port and bonded cargo handling opportunity.", details: "Premium access includes site profile, PPP structure, and institutional engagement pathway.", contactName: "BEST Arabia PPP Desk", contactEmail: "ppp@bestarabia.com" },
      { name: "Cold Fleet Leasing Platform", subcategory: "Fleet & Trucking", country: "MENA", location: "Saudi Arabia, Sudan, Egypt", ticketSize: "Premium detail", stage: "Sponsor intake", summary: "Refrigerated fleet leasing for food, pharma, and agriculture cargo.", details: "Premium details include fleet specification, demand sectors, and operating partner requirements.", contactName: "BEST Arabia Logistics Desk", contactEmail: "logistics@bestarabia.com" }
    ]
  },
  {
    name: "Mineral Resources",
    description: "Mining, processing, exploration services, geological data, industrial minerals, and value-added resource projects.",
    subcategories: ["Gold", "Copper", "Industrial Minerals", "Mining Services", "Processing Plants", "Geological Data"],
    opportunities: [
      { name: "Industrial Minerals Processing Hub", subcategory: "Industrial Minerals", country: "Africa / OIC", location: "Country in Focus pipeline", ticketSize: "Premium detail", stage: "Pre-feasibility", summary: "Processing and packaging hub for export-ready industrial minerals.", details: "Premium access includes mineral basket, processing options, and buyer demand notes.", contactName: "BEST Arabia Mining Desk", contactEmail: "mining@bestarabia.com" },
      { name: "Mining Services Equipment Leasing Program", subcategory: "Mining Services", country: "MENA / Africa", location: "Multi-country", ticketSize: "Premium detail", stage: "Operator matching", summary: "Equipment, safety, logistics, and maintenance services for mining operators.", details: "Premium details include service scope, partner targets, and revenue model assumptions.", contactName: "BEST Arabia Mining Desk", contactEmail: "mining@bestarabia.com" }
    ]
  },
  {
    name: "Agriculture and Livestocks",
    description: "Food security, crop production, livestock, aquaculture, processing, storage, irrigation, and export corridors.",
    subcategories: ["Crop Production", "Livestock", "Aquaculture", "Food Processing", "Irrigation", "Storage & Silos", "AgriTech"],
    opportunities: [
      { name: "OIC Food Security Crop Aggregation Program", subcategory: "Crop Production", country: "Sudan / Africa / OIC", location: "Multi-country corridors", ticketSize: "Premium detail", stage: "Investor briefing", summary: "Crop aggregation, quality control, and export program for strategic food commodities.", details: "Premium subscribers receive commodity focus, operating partner map, logistics flow, and buyer profile.", contactName: "BEST Arabia Food Security Desk", contactEmail: "foodsecurity@bestarabia.com" },
      { name: "Livestock Processing and Cold Chain Platform", subcategory: "Livestock", country: "Sudan / Saudi Arabia", location: "Port and inland corridors", ticketSize: "Premium detail", stage: "Partner matching", summary: "Processing, veterinary compliance, cold storage, and export delivery platform.", details: "Premium access includes regulatory pathway, facility model, and buyer segments.", contactName: "BEST Arabia Livestock Desk", contactEmail: "livestock@bestarabia.com" },
      { name: "Solar Irrigation and AgriTech Deployment", subcategory: "AgriTech", country: "MENA / Africa", location: "High-potential farm clusters", ticketSize: "Premium detail", stage: "Technology partner intake", summary: "Smart irrigation, solar pumps, sensors, and farm productivity technologies.", details: "Premium details include technology stack, deployment economics, and partner eligibility.", contactName: "BEST Arabia AgriTech Desk", contactEmail: "agritech@bestarabia.com" }
    ]
  },
  {
    name: "Renewable and Nonrenewable Energy",
    description: "Solar, wind, green hydrogen, storage, oil and gas services, grid, energy efficiency, and transitional energy projects.",
    subcategories: ["Solar", "Wind", "Green Hydrogen", "Battery Storage", "Grid Infrastructure", "Oil & Gas Services", "Energy Efficiency"],
    opportunities: [
      { name: "Solar Parks for Productive Use", subcategory: "Solar", country: "MENA / Africa", location: "Industrial and agriculture zones", ticketSize: "Premium detail", stage: "Site screening", summary: "Solar parks linked to factories, farms, cold stores, and logistics hubs.", details: "Premium access includes offtake structures, site criteria, and development model.", contactName: "BEST Arabia Energy Desk", contactEmail: "energy@bestarabia.com" },
      { name: "Battery Storage for Logistics Hubs", subcategory: "Battery Storage", country: "Saudi Arabia / Africa", location: "Smart trade hubs", ticketSize: "Premium detail", stage: "Technical concept", summary: "Storage systems to stabilize cold chain, warehousing, and smart hub operations.", details: "Premium details include technical sizing, use cases, and procurement pathway.", contactName: "BEST Arabia Energy Desk", contactEmail: "energy@bestarabia.com" },
      { name: "Oil and Gas Services Localization Program", subcategory: "Oil & Gas Services", country: "OIC countries", location: "Multi-country", ticketSize: "Premium detail", stage: "Supplier mapping", summary: "Localization, maintenance, safety, and equipment services for energy operators.", details: "Premium access includes service categories, institutional contacts, and qualification route.", contactName: "BEST Arabia Energy Desk", contactEmail: "energy@bestarabia.com" }
    ]
  },
  {
    name: "Industrial and Manufacturing",
    description: "Made in Saudi export expansion, industrial zones, light manufacturing, packaging, machinery, and localization.",
    subcategories: ["Made in Saudi", "Industrial Zones", "Light Manufacturing", "Packaging", "Machinery", "Localization"],
    opportunities: [
      { name: "Made in Saudi Export Acceleration Program", subcategory: "Made in Saudi", country: "Saudi Arabia", location: "12,000 factory ecosystem", ticketSize: "Premium detail", stage: "Program design", summary: "A platform program connecting Saudi factories with OIC and global buyers.", details: "Premium subscribers receive sector targeting, buyer-market fit, and export promotion pathway.", contactName: "BEST Arabia Manufacturing Desk", contactEmail: "manufacturing@bestarabia.com" },
      { name: "Regional Packaging and Re-Export Facility", subcategory: "Packaging", country: "Saudi Arabia / Free Zones", location: "Red Sea corridor", ticketSize: "Premium detail", stage: "Investor intake", summary: "Packaging and light processing for regional re-export and branded trade.", details: "Premium detail includes facility concept, tenant profile, and logistics assumptions.", contactName: "BEST Arabia Manufacturing Desk", contactEmail: "manufacturing@bestarabia.com" }
    ]
  },
  {
    name: "Trade Opportunities",
    description: "Export promotion, import substitution, commodity trade, wholesale distribution, digital catalogues, and RFQ pipelines.",
    subcategories: ["Export Promotion", "Import Opportunities", "Commodity Trade", "Wholesale Distribution", "Digital Catalogues", "RFQ Pipelines"],
    opportunities: [
      { name: "OIC Digital Trade Leads Exchange", subcategory: "RFQ Pipelines", country: "OIC countries", location: "Digital platform", ticketSize: "Premium detail", stage: "Platform intake", summary: "A curated RFQ and trade leads exchange across OIC and MENA markets.", details: "Premium access includes buyer categories, onboarding workflow, and qualification rules.", contactName: "BEST Arabia Trade Desk", contactEmail: "trade@bestarabia.com" },
      { name: "Country in Focus Export Campaign", subcategory: "Export Promotion", country: "Monthly focus countries", location: "Digital and summit channels", ticketSize: "Premium detail", stage: "Campaign planning", summary: "Monthly export promotion campaigns tied to market reports and investor forums.", details: "Premium details include campaign calendar, sector priorities, and participation route.", contactName: "BEST Arabia Trade Desk", contactEmail: "trade@bestarabia.com" }
    ]
  },
  {
    name: "Healthcare",
    description: "Hospitals, clinics, diagnostics, pharmaceuticals, medical logistics, HealthTech, training, and PPP healthcare projects.",
    subcategories: ["Hospitals & Clinics", "Diagnostics", "Pharmaceuticals", "Medical Logistics", "HealthTech", "Training"],
    opportunities: [
      { name: "Regional Diagnostics Network", subcategory: "Diagnostics", country: "MENA / Africa", location: "Urban and secondary cities", ticketSize: "Premium detail", stage: "PPP screening", summary: "Diagnostics and lab services network for underserved markets.", details: "Premium access includes demand map, PPP model, and operator requirements.", contactName: "BEST Arabia Healthcare Desk", contactEmail: "healthcare@bestarabia.com" },
      { name: "Medical Cold Chain and Pharma Distribution", subcategory: "Medical Logistics", country: "OIC countries", location: "Smart logistics hubs", ticketSize: "Premium detail", stage: "Logistics partner intake", summary: "Temperature-controlled pharma distribution across smart logistics corridors.", details: "Premium details include compliance needs, temperature profiles, and hub model.", contactName: "BEST Arabia Healthcare Desk", contactEmail: "healthcare@bestarabia.com" }
    ]
  },
  {
    name: "Technology and Communications",
    description: "AI, FinTech, telecom infrastructure, cloud, cybersecurity, digital identity, data platforms, and smart city solutions.",
    subcategories: ["AI", "FinTech", "Telecommunications", "Cloud & Data Centers", "Cybersecurity", "Digital Identity", "Smart Cities"],
    opportunities: [
      { name: "BEST Arabia AI Market Intelligence Engine", subcategory: "AI", country: "Global / OIC", location: "Platform layer", ticketSize: "Premium detail", stage: "Technology partner intake", summary: "AI matching for buyers, suppliers, investors, routes, and country opportunities.", details: "Premium access includes data architecture, integration use cases, and partner profile.", contactName: "BEST Arabia AI Desk", contactEmail: "ai@bestarabia.com" },
      { name: "Cross-Border FinTech Settlement Layer", subcategory: "FinTech", country: "Saudi Arabia / OIC", location: "Banking ecosystem", ticketSize: "Premium detail", stage: "Institutional discussion", summary: "Digital payments, escrow, trade finance, and settlement infrastructure.", details: "Premium details include payment flows, compliance needs, and bank integration options.", contactName: "BEST Arabia FinTech Desk", contactEmail: "fintech@bestarabia.com" },
      { name: "Smart City Corridor Services", subcategory: "Smart Cities", country: "MENA", location: "Growth cities and hubs", ticketSize: "Premium detail", stage: "Solution mapping", summary: "Urban technology services linked to logistics, mobility, sustainability, and public services.", details: "Premium subscribers receive solution stack, municipal partner pathway, and pilot options.", contactName: "BEST Arabia Technology Desk", contactEmail: "technology@bestarabia.com" }
    ]
  },
  {
    name: "Education",
    description: "EdTech, vocational training, universities, executive education, entrepreneurship training, and youth innovation.",
    subcategories: ["EdTech", "Vocational Training", "Universities", "Executive Education", "Entrepreneurship Training", "Youth Innovation"],
    opportunities: [
      { name: "Youth Innovators Training and Mentorship Program", subcategory: "Youth Innovation", country: "MENA / OIC", location: "Hybrid", ticketSize: "Premium detail", stage: "Program design", summary: "Training and mentoring 5,000 entrepreneurs and young innovators.", details: "Premium access includes curriculum outline, partner roles, and sponsorship route.", contactName: "BEST Arabia Education Desk", contactEmail: "education@bestarabia.com" },
      { name: "Digital Skills Academy for SMEs", subcategory: "Vocational Training", country: "OIC countries", location: "Hybrid delivery", ticketSize: "Premium detail", stage: "Partner intake", summary: "Digital transformation and export-readiness training for SMEs.", details: "Premium details include training tracks, certification model, and institutional partners.", contactName: "BEST Arabia Education Desk", contactEmail: "education@bestarabia.com" }
    ]
  },
  {
    name: "Others",
    description: "Tourism, advisory, sustainability, volunteer programs, culture, sports, creative economy, and special strategic projects.",
    subcategories: ["Tourism", "Advisory", "Sustainability", "Volunteer Programs", "Creative Economy", "Special Projects"],
    opportunities: [
      { name: "BEST Arabia Volunteer Expert Missions", subcategory: "Volunteer Programs", country: "MENA / Africa / OIC", location: "Hybrid and country missions", ticketSize: "Premium detail", stage: "Volunteer network intake", summary: "Expert and youth volunteer missions supporting sustainable integration and community impact.", details: "Premium details include mission types, eligibility, sponsorship model, and country schedule.", contactName: "BEST Arabia Volunteer Desk", contactEmail: "volunteer@bestarabia.com" },
      { name: "Sustainable Tourism and Heritage Corridor", subcategory: "Tourism", country: "Saudi Arabia / OIC", location: "Makkah-Jeddah and partner countries", ticketSize: "Premium detail", stage: "Concept development", summary: "Tourism, heritage, and events corridor aligned with sustainable development.", details: "Premium access includes destination themes, event model, and investment routes.", contactName: "BEST Arabia Tourism Desk", contactEmail: "tourism@bestarabia.com" }
    ]
  }
];
