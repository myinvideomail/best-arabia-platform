import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { HeroSection } from "@/components/HeroSection";
import { PartnerLogoGrid } from "@/components/PartnerLogoGrid";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { aboutInsights, heroImages, partners } from "@/data/content";

export const metadata: Metadata = {
  title: "About BEST Arabia",
  description: "Learn about BEST Arabia's vision, mission, leadership, ethics, values, and role as a modern Silk Road 2030 platform.",
  keywords: ["BEST Arabia", "Raed H Habiss", "CONNECT2030", "Baseera SmartTech", "OIC countries"],
  alternates: { canonical: "/about" }
};

export default function AboutPage() {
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

  return (
    <>
      <HeroSection
        eyebrow="About BEST Arabia"
        title="Connecting horizons, building prosperity from Makkah to the world"
        subtitle="BEST Arabia connects governments, investors, entrepreneurs, manufacturers, logistics providers, innovators, financial institutions, and development partners through one trusted digital economy ecosystem."
        image={heroImages.about}
        ctas={[{ label: "Why BEST Arabia", href: "#why", variant: "light" }, { label: "Our Leadership", href: "#leadership", variant: "secondary" }]}
      />
      <section id="why" className="py-20">
        <div className="container-padded grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg bg-best-mist p-8">
            <p className="eyebrow">Vision</p>
            <h2 className="mt-3 text-3xl font-bold text-best-navy">To position the Middle East, North Africa, Africa, and OIC countries as the world&apos;s leading economic corridor for trade, investment, innovation, entrepreneurship, and digital transformation.</h2>
          </div>
          <div className="rounded-lg bg-best-navy p-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-best-gold">Mission</p>
            <h2 className="mt-3 text-3xl font-bold">To empower governments, investors, entrepreneurs, SMEs, startups, manufacturers, exporters, and service providers through a secure, intelligent, and integrated digital platform.</h2>
          </div>
        </div>
      </section>
      <section className="bg-best-mist py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Strategic objectives" title="What BEST Arabia is designed to achieve by 2030" />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {objectives.map((objective) => (
              <div key={objective} className="flex items-center gap-3 rounded-lg bg-white p-5 shadow-sm">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-best-green" />
                <p className="font-bold text-best-navy">{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="leadership" className="py-20">
        <div className="container-padded grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="Our leadership"
            title="Mr. Raed H. Habiss"
            description="Founder and Strategic Visionary of BEST Arabia, bringing decades of experience in aviation, trade development, investment promotion, tourism, technology, and international business."
          />
          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-best-navy">Leadership experience</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Saudi Arabian Airlines", "IATA-related industry experience", "Islamic Chamber of Commerce and Industry", "Inter-Trade Development", "Investment Promotion", "OIC Country Engagement", "International Conferences & Exhibitions", "Founder of CONNECT2030", "Baseera SmartTech innovation initiatives"].map((item) => (
                <div key={item} className="flex gap-3 rounded-lg bg-best-mist p-4 font-semibold text-best-navy">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-best-green" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="partners" className="bg-best-mist py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Strategic partners" title="Partner-ready by design" align="center" />
          <div className="mt-10"><PartnerLogoGrid partners={partners} /></div>
        </div>
      </section>
      <RichInfoSection
        eyebrow="Why it matters"
        title="A platform model for long-term economic cooperation"
        description="BEST Arabia is designed to create a true win-win ecosystem where governments, businesses, investors, entrepreneurs, and communities prosper together."
        items={aboutInsights}
      />
      <CTASection />
    </>
  );
}
