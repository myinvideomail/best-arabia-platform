import type { Metadata } from "next";
import { Thermometer, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { HeroSection } from "@/components/HeroSection";
import { LogisticsTrackingPreview } from "@/components/LogisticsTrackingPreview";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { heroImages, logisticsInsights, logisticsServices, smartLogistics } from "@/data/content";

export const metadata: Metadata = {
  title: "Transportation & Logistics",
  description: "BEST Arabia logistics corridor supports freight forwarding, trucking, warehousing, cold chain, shipment tracking, customs clearance, and route optimization.",
  keywords: ["BEST Arabia logistics", "Red Sea logistics", "OIC logistics corridor", "freight forwarding", "route optimization"],
  alternates: { canonical: "/trade-transport-solutions" }
};

export default function TradeTransportSolutionsPage() {
  return (
    <>
      <HeroSection
        eyebrow="Layer 3: Transportation & Logistics"
        title="A smart transportation, logistics, and supply chain corridor linking Saudi Arabia, MENA, Africa, and OIC countries"
        subtitle="BEST Arabia simplifies cross-border movement with smart transportation, freight forwarding, trucking, warehousing, cold chain, shipment tracking, customs clearance, last-mile delivery, route optimization, and supply chain visibility."
        image={heroImages.logistics}
        ctas={[{ label: "Book a Shipment", href: "/contact", variant: "light" }, { label: "Track Your Cargo", href: "#tracking", variant: "secondary" }, { label: "Request Logistics Quote", href: "/contact", variant: "secondary" }]}
      />
      <section className="py-20">
        <div className="container-padded grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Connected services" title="Move products from seller to market with smart supply chain confidence" description="Through Baseera SmartTech's collaboration with Sudan Free Zones and strategic logistics partners, investors can benefit from smart warehousing, free-zone advantages, route optimization, shipment visibility, and sustainable integration that improves competitiveness and reduces costs." />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {logisticsServices.map((service) => (
                <div key={service} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                  <Truck className="h-5 w-5 text-best-green" />
                  <span className="font-semibold text-best-navy">{service}</span>
                </div>
              ))}
            </div>
          </div>
          <div id="tracking"><LogisticsTrackingPreview /></div>
        </div>
      </section>
      <section className="bg-best-mist py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Smart logistics" title="Cold-chain intelligence and delivery visibility" description="Digital logistics features help buyers, sellers, insurers, and operators see what is happening while the cargo is moving." />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {smartLogistics.map((feature) => (
              <div key={feature} className="rounded-lg bg-white p-5 shadow-sm">
                <Thermometer className="h-6 w-6 text-best-gold" />
                <p className="mt-3 font-bold text-best-navy">{feature}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Book a Shipment</ButtonLink>
            <ButtonLink href="#tracking" variant="secondary">Track Your Cargo</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Request Logistics Quote</ButtonLink>
          </div>
        </div>
      </section>
      <RichInfoSection
        eyebrow="Operating model"
        title="A smart logistics layer connected to trade, investment, free zones, and institutional finance"
        description="BEST Arabia is built around the idea that discovery, quote, shipment, tracking, trade finance, warehousing, proof of delivery, and smart supply chain intelligence should be connected in one sustainable business workflow."
        items={logisticsInsights}
      />
    </>
  );
}
