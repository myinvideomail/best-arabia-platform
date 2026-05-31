import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { MarketplaceFilters } from "@/components/MarketplaceFilters";
import { Newsletter } from "@/components/Newsletter";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { heroImages, marketplaceInsights } from "@/data/content";

export const metadata: Metadata = {
  title: "Inter-Trade Marketplace",
  description: "BEST Arabia inter-trade marketplace connects buyers, sellers, Saudi manufacturers, exporters, importers, distributors, and global trade leads.",
  keywords: ["BEST Arabia marketplace", "inter-trade", "B2B marketplace", "RFQ", "OIC trade", "Made in Saudi"],
  alternates: { canonical: "/marketplace" }
};

export default function MarketplacePage() {
  return (
    <>
      <HeroSection
        eyebrow="Layer 1: Inter-Trade Marketplace"
        title="The premier digital marketplace connecting OIC, Africa, and global buyers and sellers"
        subtitle="BEST Arabia facilitates seamless trade between exporters, importers, manufacturers, distributors, wholesalers, retailers, Saudi factories, and international buyers."
        image={heroImages.marketplace}
        ctas={[{ label: "Request for Quotation", href: "/contact", variant: "light" }, { label: "List Your Company", href: "/contact", variant: "secondary" }]}
      />
      <section className="py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Browse products" title="Search, filter, and request quotes from featured suppliers" description="Use the filters to explore product listings, Saudi manufacturing potential, export promotion opportunities, digital catalogues, and RFQ-ready trade leads." />
          <div className="mt-10"><MarketplaceFilters /></div>
        </div>
      </section>
      <RichInfoSection
        eyebrow="Marketplace intelligence"
        title="How BEST Arabia supports trusted inter-regional trade"
        description="The marketplace captures commercial intent, organizes supplier information, reduces trade barriers, and connects product demand with logistics, finance, advisory, and market intelligence."
        tone="mist"
        items={marketplaceInsights}
      />
      <Newsletter />
    </>
  );
}
