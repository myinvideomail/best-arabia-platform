import type { Metadata } from "next";
import { Cpu } from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { HeroSection } from "@/components/HeroSection";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { heroImages, technologyFeatures, technologyInsights } from "@/data/content";

export const metadata: Metadata = {
  title: "Digital Economy & AI",
  description: "BEST Arabia supports AI, big data, machine learning, digital payments, blockchain applications, smart logistics, smart trade systems, and predictive analytics.",
  keywords: ["BEST Arabia AI", "digital economy", "FinTech", "smart trade systems", "predictive analytics"],
  alternates: { canonical: "/technology-partnerships" }
};

export default function TechnologyPartnershipsPage() {
  return (
    <>
      <HeroSection
        eyebrow="Digital Economy & AI"
        title="Digital transformation for trade, investment, smart transportation, finance, innovation, and sustainability"
        subtitle="BEST Arabia embraces artificial intelligence, big data, machine learning, digital payments, blockchain applications, smart transportation, smart logistics, smart supply chain, smart trade systems, predictive analytics, and digital transformation."
        image={heroImages.technology}
        ctas={[{ label: "Become a Technology Partner", href: "/contact", variant: "light" }, { label: "Request Integration Brief", href: "/contact", variant: "secondary" }]}
      />
      <section className="py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Digital capability" title="Tools that make cross-border business easier to trust and scale" description="The platform is designed to integrate technology solutions that help companies move from discovery to verified execution." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {technologyFeatures.map((feature) => (
              <FeatureCard key={feature.title} title={feature.title} description="Designed as a platform capability for verified trade, smarter decisions, lower operating friction, and stronger ecosystem transparency." icon={feature.icon} />
            ))}
          </div>
        </div>
      </section>
      <section className="bg-best-mist py-20">
        <div className="container-padded rounded-lg bg-white p-8 shadow-sm">
          <Cpu className="h-10 w-10 text-best-green" />
          <h2 className="mt-4 text-3xl font-bold text-best-navy">AI market intelligence for a faster opportunity cycle</h2>
          <p className="mt-4 max-w-4xl leading-8 text-slate-600">
            Future modules can recommend buyers, suppliers, routes, free zone pathways, logistics providers, investment matches, and event invitations based on sector, location, compliance needs, and commercial intent.
          </p>
        </div>
      </section>
      <RichInfoSection
        eyebrow="Digital architecture"
        title="Technology capabilities that can become platform modules"
        description="BEST Platform can grow into a connected operating system for Saudi-Sudan trade, finance, logistics, and opportunity intelligence."
        items={technologyInsights}
      />
      <CTASection />
    </>
  );
}
