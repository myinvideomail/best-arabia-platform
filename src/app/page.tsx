import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Building2, CheckCircle2, Globe2, Handshake, HeartHandshake, Landmark, Leaf, Lightbulb, Network, Rocket, ShieldCheck, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { HeroSection } from "@/components/HeroSection";
import { Newsletter } from "@/components/Newsletter";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { StatisticsSection } from "@/components/StatisticsSection";
import { heroImages } from "@/data/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: { canonical: "/" }
};

const ecosystemLayers = [
  {
    title: "Layer 1: Inter-Trade Marketplace",
    icon: Globe2,
    href: "/marketplace",
    description: "A premier digital marketplace connecting buyers, sellers, exporters, importers, manufacturers, distributors, wholesalers, and retailers across OIC countries, Africa, and global markets.",
    points: ["B2B marketplace", "Buyer-seller matching", "RFQ management", "Trade leads", "Digital catalogues"]
  },
  {
    title: "Layer 2: Investment Marketplace",
    icon: Landmark,
    href: "/investment-opportunities",
    description: "A gateway for infrastructure, tourism, agriculture, mining, logistics, healthcare, education, technology, manufacturing, PPP, and BOT opportunities.",
    points: ["PPP and BOT projects", "Investor matchmaking", "Due diligence support", "Investment roadshows"]
  },
  {
    title: "Layer 3: Transportation & Logistics",
    icon: Truck,
    href: "/trade-transport-solutions",
    description: "A smart transportation, smart logistics, and smart supply chain corridor linking Saudi Arabia, Sudan, MENA countries, Africa, OIC countries, Red Sea ports, free zones, warehouses, and last-mile networks.",
    points: ["Smart transportation", "Smart logistics", "Smart supply chain", "Cold chain", "Route optimization"]
  },
  {
    title: "Layer 4: FinTech, Payments & Trade Guarantees",
    icon: ShieldCheck,
    href: "/technology-partnerships",
    description: "Trusted cross-border payment infrastructure for escrow, letters of credit, trade finance, settlements, bank integrations, and digital wallets.",
    points: ["Digital payments", "Escrow services", "Trade finance", "Cross-border settlements"]
  },
  {
    title: "Layer 5: Advisory & Consulting",
    icon: Handshake,
    href: "/contact",
    description: "Expert support for legal advisory, market entry, investment advisory, regulatory compliance, distribution networks, and government relations.",
    points: ["100+ expert network", "Market entry strategy", "Investment advisory", "Government relations"]
  },
  {
    title: "Layer 6: Innovation & Entrepreneurship",
    icon: Rocket,
    href: "/technology-partnerships",
    description: "A startup and innovation ecosystem powered by the Golden Key Accelerator, mentorship, investor connections, hackathons, and innovation challenges.",
    points: ["AI", "FinTech", "AgriTech", "HealthTech", "Smart cities"]
  },
  {
    title: "Layer 7: Volunteer, Youth & Community Impact",
    icon: HeartHandshake,
    href: "/contact",
    description: "A volunteer and community engagement layer that mobilizes experts, students, young innovators, mentors, diaspora leaders, and professionals to support sustainable integration and shared prosperity.",
    points: ["Volunteer network", "Youth mentorship", "Expert missions", "Community innovation", "Social responsibility"]
  }
];

const objectives = [
  "Facilitate USD 10 Billion in trade and investment opportunities by 2030.",
  "Connect over 1,000 companies annually.",
  "Establish at least 20 PPP and BOT projects annually.",
  "Organize the annual BEST Arabia Summit with over 5,000 participants.",
  "Support 1,000 SMEs in market expansion.",
  "Create 10 strategic trade and logistics hubs.",
  "Accelerate 100 startups annually.",
  "Establish partnerships with 50 international organizations and development institutions.",
  "Train and mentor 5,000 entrepreneurs and young innovators.",
  "Increase inter-regional trade by 25% by 2030."
];

const countries = ["Sudan", "Syria", "Saudi Arabia", "Egypt", "Turkey", "Indonesia", "Malaysia", "Pakistan", "Nigeria", "Morocco", "Bangladesh", "UAE"];

export default function HomePage() {
  return (
    <>
      <HeroSection
        eyebrow="BEST Arabia - Connecting Horizons, Building Prosperity"
        title="Your Smart Platform for the Digital Economy, Inter-Trade, Investment, Innovation, and Transformation"
        subtitle="Anchored in the strategic Jeddah-Makkah region, BEST Arabia connects MENA countries, East Africa, West Africa, OIC countries, and major global economies including China, India, and South Korea."
        image={heroImages.home}
        ctas={[
          { label: "Join the Platform", href: "/contact", variant: "light" },
          { label: "Explore Inter-Trade", href: "/marketplace", variant: "secondary" },
          { label: "View Investment Gateway", href: "/investment-opportunities", variant: "secondary" },
          { label: "Discover BEST Summit", href: "/events-workshops", variant: "secondary" }
        ]}
      />

      <section className="py-20">
        <div className="container-padded grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeader
            eyebrow="Welcome onboard"
            title="From Makkah to the World, and from the World to Makkah."
            description="BEST Arabia is a next-generation digital platform connecting governments, investors, entrepreneurs, manufacturers, logistics providers, innovators, and financial institutions through one integrated ecosystem."
          />
          <div className="space-y-5 text-lg leading-9 text-slate-600">
            <p>
              Leveraging Saudi Vision 2030, the Made in Saudi initiative, Saudi Arabia&apos;s 12,000 factories, strategic Red Sea ports, and the presence of key institutions such as the Islamic Development Bank, OIC organizations, PIF, Saudi Development Bank, Saudi Fund for Development, and SFID-aligned development institutions, BEST Arabia is positioned to become a catalyst for regional economic integration.
            </p>
            <p>
              The platform is designed as a modern Silk Road corridor, connecting markets, industries, entrepreneurs, governments, institutional investors, development banks, volunteers, and innovators to create sustainable integration and prosperity for future generations.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-best-mist py-20">
        <div className="container-padded grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <p className="eyebrow">Vision</p>
            <h2 className="mt-3 text-3xl font-bold text-best-navy">To position the Middle East, North Africa, Africa, and OIC countries as the world&apos;s leading economic corridor.</h2>
            <p className="mt-4 leading-8 text-slate-600">BEST Arabia focuses on trade, investment, innovation, entrepreneurship, and digital transformation as the pillars of shared prosperity.</p>
          </div>
          <div className="rounded-lg bg-best-navy p-8 text-white shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-best-gold">Mission</p>
            <h2 className="mt-3 text-3xl font-bold">To empower governments, investors, entrepreneurs, SMEs, startups, manufacturers, exporters, and service providers.</h2>
            <p className="mt-4 leading-8 text-slate-200">The platform facilitates trade, investment, logistics, innovation, and economic cooperation through a secure and intelligent digital ecosystem.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Ecosystem architecture" title="The BEST Arabia ecosystem" description="Seven integrated layers connect market demand, capital, smart logistics, finance, expertise, innovation, volunteering, and sustainable integration into one corridor for growth." align="center" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ecosystemLayers.map((layer) => (
              <a key={layer.title} href={layer.href} className="premium-card block p-6">
                <layer.icon className="h-8 w-8 text-best-green" />
                <h3 className="mt-4 text-xl font-bold text-best-navy">{layer.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{layer.description}</p>
                <ul className="mt-5 space-y-2">
                  {layer.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm font-semibold text-slate-600">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-best-gold" /> {point}
                    </li>
                  ))}
                </ul>
              </a>
            ))}
          </div>
        </div>
      </section>

      <RichInfoSection
        eyebrow="Strategic objectives"
        title="BEST Arabia 2030 targets"
        description="The platform is designed around measurable outcomes for trade, investment, entrepreneurship, smart transportation, smart logistics, smart supply chain, institutional partnerships, volunteer engagement, and sustainable integration."
        tone="mist"
        items={[
          { title: "Trade and investment scale", description: "Facilitate USD 10 Billion in opportunities by 2030 while increasing inter-regional trade by 25%.", points: objectives.slice(0, 3) },
          { title: "Events, SMEs, and hubs", description: "Create an annual deal-making calendar, practical market-expansion support, and strategic logistics hubs.", points: objectives.slice(3, 6) },
          { title: "Innovation and partnerships", description: "Accelerate startups, mentor innovators, and build institutional partnerships across OIC and global economies.", points: objectives.slice(6) }
        ]}
      />

      <section className="py-20">
        <div className="container-padded grid gap-8 lg:grid-cols-3">
          <div className="rounded-lg bg-best-navy p-8 text-white shadow-premium lg:col-span-1">
            <Network className="h-10 w-10 text-best-gold" />
            <h2 className="mt-4 text-3xl font-bold">Smart Sustainable Integration</h2>
            <p className="mt-4 leading-8 text-slate-200">
              BEST Arabia connects smart transportation, smart logistics, smart supply chain, digital payments, institutional finance, and volunteer expertise into one sustainable economic integration model.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:col-span-2">
            {[
              { title: "Smart Transportation", text: "Route optimization, fleet intelligence, multimodal corridors, port-to-hub planning, and last-mile delivery visibility." },
              { title: "Smart Logistics", text: "GPS tracking, cold-chain monitoring, warehouse visibility, digital proof of delivery, and customs workflow coordination." },
              { title: "Smart Supply Chain", text: "Supplier verification, demand forecasting, inventory planning, procurement workflows, traceability, and resilience dashboards." },
              { title: "Sustainable Integration", text: "Trade and investment programs aligned with sustainability, social responsibility, youth engagement, and long-term institutional cooperation." }
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold text-best-navy">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-padded grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeader eyebrow="Country in Focus" title="A monthly country gateway for trade and investment" description="Every month, BEST Arabia highlights one country with investment reports, trade opportunities, market analysis, government initiatives, success stories, and investor forums." />
            <div className="mt-8 flex flex-wrap gap-3">
              {countries.map((country) => (
                <Link key={country} href="/knowledge-hub" className="focus-ring rounded-md border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-best-navy hover:border-best-green hover:text-best-green">{country}</Link>
              ))}
            </div>
          </div>
          <Image src={heroImages.knowledge} alt="Country in focus market intelligence" width={720} height={520} className="rounded-lg object-cover shadow-premium" />
        </div>
      </section>

      <section className="bg-best-navy py-20 text-white">
        <div className="container-padded grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <Award className="h-9 w-9 text-best-gold" />
            <h3 className="mt-4 text-2xl font-bold">BEST Arabia Excellence Awards</h3>
            <p className="mt-3 leading-7 text-slate-200">Recognizing excellence in investment, manufacturing, trade, logistics, innovation, entrepreneurship, digital transformation, tourism, agriculture, sustainability, and FDI attraction.</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <Building2 className="h-9 w-9 text-best-gold" />
            <h3 className="mt-4 text-2xl font-bold">Annual BEST Arabia Summit</h3>
            <p className="mt-3 leading-7 text-slate-200">Held every February with investment forums, trade exhibitions, country showcases, government roundtables, investor meetings, workshops, awards, and startup demo day.</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-6">
            <Lightbulb className="h-9 w-9 text-best-gold" />
            <h3 className="mt-4 text-2xl font-bold">Golden Key Accelerator</h3>
            <p className="mt-3 leading-7 text-slate-200">A flagship accelerator for AI, FinTech, AgriTech, HealthTech, EdTech, smart logistics, tourism technology, climate technology, and smart cities.</p>
          </div>
        </div>
      </section>

      <section className="bg-best-mist py-20">
        <div className="container-padded">
          <SectionHeader
            eyebrow="Institutional ecosystem"
            title="Development finance, investment, and institutional partnerships"
            description="BEST Arabia is designed to collaborate with institutional anchors and development partners including PIF, Saudi Development Bank, Saudi Fund for Development, SFID-aligned institutions, Islamic Development Bank, OIC organizations, export agencies, chambers, and MENA country institutions."
            align="center"
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {["PIF-aligned investment opportunities", "Saudi Development Bank SME enablement", "Saudi Fund for Development and SFID cooperation", "MENA and OIC institutional partnerships", "Islamic Development Bank ecosystem", "Development finance and guarantees", "Chambers and export agencies", "Volunteer and expert networks"].map((item) => (
              <div key={item} className="rounded-lg bg-white p-5 shadow-sm">
                <Landmark className="h-6 w-6 text-best-green" />
                <p className="mt-3 font-bold text-best-navy">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-padded grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Digital economy and AI" title="Intelligence for the new Silk Road 2030" description="BEST Arabia embraces artificial intelligence, big data, machine learning, digital payments, blockchain applications, smart transportation, smart logistics, smart supply chain, smart trade systems, predictive analytics, and digital transformation." />
            <div className="mt-8 flex flex-wrap gap-3">
              {["Artificial Intelligence", "Big Data", "Machine Learning", "Digital Payments", "Blockchain", "Smart Transportation", "Smart Logistics", "Smart Supply Chain", "Predictive Analytics"].map((item) => (
                <span key={item} className="rounded-md bg-best-mist px-4 py-3 text-sm font-bold text-best-navy">{item}</span>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-best-mist p-8">
            <Leaf className="h-10 w-10 text-best-green" />
            <h3 className="mt-4 text-3xl font-bold text-best-navy">Sustainability and ethics are not optional.</h3>
            <p className="mt-4 leading-8 text-slate-600">Integrity, transparency, professionalism, trust, accountability, inclusiveness, sustainability, and social responsibility define the platform&apos;s operating culture.</p>
            <div className="mt-6"><ButtonLink href="/about">Meet the Vision</ButtonLink></div>
          </div>
        </div>
      </section>

      <StatisticsSection />
      <Newsletter />
      <CTASection />
    </>
  );
}
