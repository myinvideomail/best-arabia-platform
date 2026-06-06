import type { Metadata } from "next";
import Image from "next/image";
import { HeroSection } from "@/components/HeroSection";
import { MarketplaceFilters } from "@/components/MarketplaceFilters";
import { Newsletter } from "@/components/Newsletter";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { heroImages, marketplaceInsights } from "@/data/content";

export const metadata: Metadata = {
  title: "Inter-Trade Marketplace",
  description: "BST Arabia inter-trade marketplace connects buyers, sellers, Saudi manufacturers, exporters, importers, distributors, and global trade leads.",
  keywords: ["BST Arabia marketplace", "inter-trade", "B2B marketplace", "RFQ", "OIC trade", "Made in Saudi"],
  alternates: { canonical: "/marketplace" }
};

export default function MarketplacePage() {
  return (
    <>
      <HeroSection
        eyebrow="Layer 1: Inter-Trade Marketplace"
        title="The premier digital marketplace connecting OIC, Africa, and global buyers and sellers"
        subtitle="BST Arabia facilitates seamless trade between exporters, importers, manufacturers, distributors, wholesalers, retailers, Saudi factories, and international buyers."
        image={heroImages.marketplace}
        contentImage={{
          src: "/images/baseera-partner-strip.png",
          alt: "BST Arabia, Baseera SmartTech, Baseera Exhibition and Conferences, and Raha partners"
        }}
        ctas={[
          { label: "Request for Quotation", href: "/contact", variant: "light" },
          { label: "List Your Company", href: "/contact", variant: "secondary" }
        ]}
      />

      <section className="bg-white py-10">
        <div className="container-padded">
          <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-best-navy shadow-premium">
            <Image
              src="/images/makkah-haram-banner.jfif"
              alt="Makkah Haram and Abraj Al Bait overlooking the Holy Mosque"
              width={1400}
              height={460}
              className="h-[220px] w-full object-cover md:h-[360px]"
              priority
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,23,39,0.82),rgba(7,23,39,0.32),rgba(7,23,39,0.04))]" />
            <div className="absolute inset-0 flex items-end">
              <div className="max-w-3xl p-6 text-white md:p-10">
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-best-gold">From Makkah to the world</p>
                <h2 className="mt-3 text-3xl font-bold md:text-5xl">A trusted gateway for trade, investment, and digital economy corridors.</h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-padded">
          <SectionHeader
            eyebrow="Browse products"
            title="Search, filter, and request quotes from featured suppliers"
            description="Use the filters to explore product listings, Saudi manufacturing potential, export promotion opportunities, digital catalogues, and RFQ-ready trade leads."
          />
          <div className="mt-10"><MarketplaceFilters /></div>
        </div>
      </section>
      <RichInfoSection
        eyebrow="Marketplace intelligence"
        title="How BST Arabia supports trusted inter-regional trade"
        description="The marketplace captures commercial intent, organizes supplier information, reduces trade barriers, and connects product demand with logistics, finance, advisory, and market intelligence."
        tone="mist"
        items={marketplaceInsights}
      />
      <Newsletter />
    </>
  );
}
