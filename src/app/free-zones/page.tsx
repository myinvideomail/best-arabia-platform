import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { FreeZoneAdvantageCard } from "@/components/FreeZoneAdvantageCard";
import { HeroSection } from "@/components/HeroSection";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { freeZoneAdvantages, freeZoneInsights, heroImages } from "@/data/content";

export const metadata: Metadata = {
  title: "Hubs & Corridors",
  description: "Explore BEST Arabia strategic hubs, Red Sea ports, Jeddah-Makkah gateway, Sudan Free Zones, OIC corridors, warehousing, and export processing.",
  keywords: ["BEST Arabia hubs", "Jeddah Makkah gateway", "Red Sea ports", "OIC corridors", "Sudan Free Zones"],
  alternates: { canonical: "/free-zones" }
};

export default function FreeZonesPage() {
  return (
    <>
      <HeroSection
        eyebrow="Hubs and economic corridors"
        title="From the Jeddah-Makkah region to Africa, OIC countries, and global economies"
        subtitle="BEST Arabia is anchored in the strategic Jeddah-Makkah region and connected to Red Sea ports, free zones, warehousing, export processing, industrial development, and modern Silk Road corridors."
        image={heroImages.freeZones}
        ctas={[{ label: "Explore Free Zone Opportunities", href: "/contact", variant: "light" }]}
      />
      <section className="py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Platform advantage" title="A practical route into MENA, Africa, OIC markets, and global trade lanes" description="BEST Arabia links strategic logistics hubs, Saudi industrial capacity, Sudan Free Zones, Red Sea routes, and investor services into an integrated expansion pathway." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {freeZoneAdvantages.map((item) => <FreeZoneAdvantageCard key={item.title} {...item} />)}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {["Access to Sudan Free Zones", "Port Sudan logistics gateway", "Khartoum exhibition and business hub", "Warehousing", "Export processing", "Industrial development"].map((item) => (
              <div key={item} className="rounded-lg border border-slate-200 bg-best-mist p-5 font-bold text-best-navy">{item}</div>
            ))}
          </div>
          <div className="mt-10"><ButtonLink href="/contact">Explore Free Zone Opportunities</ButtonLink></div>
        </div>
      </section>
      <RichInfoSection
        eyebrow="Economic corridor value"
        title="Free zones connected to trade, logistics, processing, and market access"
        description="The strongest free zone strategy combines physical location, commercial demand, investment readiness, and logistics visibility."
        tone="mist"
        items={freeZoneInsights}
      />
    </>
  );
}
