export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Inter-Trade Marketplace",
    href: "/marketplace",
    children: [
      "B2B Marketplace",
      "Product Listings",
      "Buyer-Seller Matching",
      "Trade Leads",
      "RFQ Management",
      "Export Promotion",
      "Digital Catalogues"
    ].map((label) => ({ label, href: "/marketplace" }))
  },
  {
    label: "Investment Marketplace",
    href: "/investment-opportunities",
    children: [
      "Agriculture",
      "Food Security",
      "Infrastructure",
      "Tourism",
      "Healthcare",
      "Education",
      "Mining",
      "Manufacturing",
      "PPP & BOT Projects"
    ].map((label) => ({ label, href: "/investment-opportunities" }))
  },
  {
    label: "Transportation & Logistics",
    href: "/trade-transport-solutions",
    children: [
      "Freight Forwarding",
      "Trucking Services",
      "Warehousing",
      "Cold Chain Logistics",
      "Shipment Tracking",
      "Customs Clearance",
      "Last-Mile Delivery",
      "Route Optimization",
      "Supply Chain Management"
    ].map((label) => ({ label, href: "/trade-transport-solutions" }))
  },
  {
    label: "Hubs & Corridors",
    href: "/free-zones",
    children: [
      "Jeddah-Makkah Gateway",
      "Red Sea Ports",
      "Sudan Free Zones",
      "Strategic Logistics Hubs",
      "OIC Economic Corridors",
      "Export Processing"
    ].map((label) => ({ label, href: "/free-zones" }))
  },
  {
    label: "Digital Economy & AI",
    href: "/technology-partnerships",
    children: [
      "AI Solutions",
      "Big Data",
      "Machine Learning",
      "FinTech",
      "Digital Payments",
      "Smart Logistics",
      "Blockchain Applications",
      "Predictive Analytics"
    ].map((label) => ({ label, href: "/technology-partnerships" }))
  },
  {
    label: "Summit & Awards",
    href: "/events-workshops",
    children: [
      "BEST Arabia Summit",
      "Investment Forum",
      "Trade Exhibition",
      "Excellence Awards",
      "Startup Demo Day",
      "Government Roundtables"
    ].map((label) => ({ label, href: "/events-workshops" }))
  },
  {
    label: "Volunteer Network",
    href: "/contact",
    children: [
      "Youth Volunteers",
      "Expert Volunteers",
      "Mentorship Missions",
      "Community Innovation",
      "Sustainability Programs",
      "Social Responsibility"
    ].map((label) => ({ label, href: "/contact" }))
  },
  {
    label: "Subscriptions",
    href: "/subscriptions",
    children: [
      "Standard Membership",
      "Premium Membership",
      "Trade Opportunities",
      "Investment Alerts",
      "Market Intelligence",
      "Institutional Access"
    ].map((label) => ({ label, href: "/subscriptions" }))
  },
  {
    label: "Knowledge Hub",
    href: "/knowledge-hub",
    children: [
      "Market Reports",
      "Country in Focus",
      "Investment Reports",
      "Market Analysis",
      "Government Initiatives",
      "Success Stories",
      "Digital Economy Insights"
    ].map((label) => ({ label, href: "/knowledge-hub" }))
  },
  {
    label: "About",
    href: "/about",
    children: [
      "Our Vision",
      "Our Mission",
      "Leadership",
      "Strategic Partners",
      "Ethics & Values"
    ].map((label) => ({ label, href: "/about" }))
  },
  {
    label: "Contact",
    href: "/contact",
    children: [
      "Contact Form",
      "Partner With Us",
      "Submit Opportunity",
      "List Your Company"
    ].map((label) => ({ label, href: "/contact" }))
  }
];
