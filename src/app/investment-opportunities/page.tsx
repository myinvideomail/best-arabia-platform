import type { Metadata } from "next";
import { LockKeyhole, Tags } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CTASection } from "@/components/CTASection";
import { HeroSection } from "@/components/HeroSection";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { heroImages, investmentInsights } from "@/data/content";
import { investmentCategories } from "@/data/investments";

export const metadata: Metadata = {
  title: "Investment Marketplace",
  description: "Explore BEST Arabia gated investment opportunity categories across transportation, minerals, agriculture, energy, manufacturing, trade, healthcare, technology, education, and more.",
  keywords: ["BEST Arabia investment", "investment categories", "PPP projects", "BOT projects", "premium investment opportunities"],
  alternates: { canonical: "/investment-opportunities" }
};

export default function InvestmentOpportunitiesPage() {
  const opportunityCount = investmentCategories.reduce((total, category) => total + category.opportunities.length, 0);

  return (
    <>
      <HeroSection
        eyebrow="Layer 2: Investment Marketplace"
        title="A gated investment catalogue for serious subscribers"
        subtitle="Browse categories, subcategories, and opportunity names publicly. Full investment details, project briefs, data, and contacts are unlocked for paid BEST Arabia subscribers."
        image={heroImages.investment}
        ctas={[
          { label: "Subscribe to Unlock Details", href: "/subscriptions", variant: "light" },
          { label: "Submit Investment Opportunity", href: "/contact", variant: "secondary" }
        ]}
      />

      <section className="py-20">
        <div className="container-padded">
          <SectionHeader
            eyebrow="Public catalogue"
            title={`${investmentCategories.length} categories and ${opportunityCount} named opportunities`}
            description="The public marketplace shows the structure of the investment database. To protect sponsors and deal flow, opportunity details and contacts are available only to subscribed members."
            align="center"
          />

          <div className="mt-10 grid gap-6">
            {investmentCategories.map((category) => (
              <section key={category.name} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
                  <div>
                    <p className="eyebrow">Investment category</p>
                    <h2 className="mt-3 text-3xl font-bold text-best-navy">{category.name}</h2>
                    <p className="mt-4 leading-8 text-slate-600">{category.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.subcategories.map((subcategory) => (
                        <span key={subcategory} className="inline-flex items-center gap-2 rounded-md bg-best-mist px-3 py-2 text-sm font-bold text-best-navy">
                          <Tags className="h-4 w-4 text-best-green" />
                          {subcategory}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-3">
                    {category.opportunities.map((opportunity) => (
                      <article key={opportunity.name} className="rounded-lg border border-slate-200 bg-best-mist p-5">
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-best-green">{opportunity.subcategory}</p>
                            <h3 className="mt-2 text-xl font-bold text-best-navy">{opportunity.name}</h3>
                            <p className="mt-2 text-sm font-semibold text-slate-600">{opportunity.country} | {opportunity.location}</p>
                          </div>
                          <div className="rounded-md bg-white px-3 py-2 text-sm font-bold text-best-navy">
                            {opportunity.stage}
                          </div>
                        </div>
                        <div className="mt-4 rounded-lg border border-dashed border-best-gold bg-white p-4">
                          <div className="flex gap-3">
                            <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-best-gold" />
                            <div>
                              <p className="font-bold text-best-navy">Details and contacts locked</p>
                              <p className="mt-1 text-sm leading-6 text-slate-600">
                                Subscribers can access the investment brief, ticket size, detailed description, sponsor notes, contact name, email, and phone.
                              </p>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-best-navy py-20 text-white">
        <div className="container-padded grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-best-gold">Premium access rule</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Opportunity names are public. Details are for subscribers.</h2>
            <p className="mt-4 max-w-3xl leading-8 text-slate-200">
              This protects project sponsors, contact information, investor briefings, early-stage PPP/BOT concepts, and premium market intelligence while still showing the breadth of the BEST Arabia opportunity pipeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/subscriptions" variant="light">Subscribe for Details</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Submit Opportunity</ButtonLink>
          </div>
        </div>
      </section>

      <RichInfoSection
        eyebrow="Investor workflow"
        title="From category discovery to paid investment intelligence"
        description="BEST Arabia helps structure opportunities into a premium pipeline for governments, investors, sponsors, developers, operators, and development institutions."
        tone="mist"
        items={investmentInsights}
      />
      <CTASection />
    </>
  );
}
