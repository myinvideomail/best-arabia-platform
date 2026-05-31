import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { Newsletter } from "@/components/Newsletter";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { articles, heroImages } from "@/data/content";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description: "Access BEST Arabia market reports, country in focus insights, investment reports, market analysis, government initiatives, and success stories.",
  keywords: ["BEST Arabia knowledge hub", "country in focus", "market reports", "investment reports", "OIC market analysis"],
  alternates: { canonical: "/knowledge-hub" }
};

export default function KnowledgeHubPage() {
  return (
    <>
      <HeroSection
        eyebrow="Knowledge hub"
        title="Market intelligence for the new Silk Road 2030"
        subtitle="Read market reports, country in focus briefs, investment reports, trade opportunities, market analysis, government initiatives, success stories, and digital economy insights."
        image={heroImages.knowledge}
        ctas={[{ label: "Browse Guides", href: "#guides", variant: "light" }, { label: "Request Market Report", href: "/contact", variant: "secondary" }]}
      />
      <section id="guides" className="py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Articles and guides" title="Featured knowledge cards" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {articles.map((article) => (
              <article key={article.title} className="premium-card overflow-hidden">
                <div className="relative h-44">
                  <Image src={article.image} alt={article.title} fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="eyebrow">{article.category}</p>
                  <h3 className="mt-3 text-lg font-bold leading-7 text-best-navy">{article.title}</h3>
                  <p className="mt-4 flex items-center gap-2 text-sm text-slate-600"><Clock className="h-4 w-4 text-best-gold" /> {article.readTime}</p>
                  <p className="mt-3 leading-6 text-sm text-slate-600">{article.excerpt}</p>
                  <Link href={`/knowledge-hub/${article.slug}`} className="focus-ring mt-4 inline-flex items-center gap-2 rounded-md bg-best-green px-4 py-2 text-sm font-bold text-white hover:bg-best-emerald">
                    <BookOpen className="h-4 w-4" /> Read guide
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <RichInfoSection
        eyebrow="Research desk"
        title="What the knowledge hub helps users understand"
        description="The hub is designed to give exporters, investors, logistics teams, and public sector partners practical guidance before they submit an opportunity or request a meeting."
        tone="mist"
        items={[
          {
            title: "Market entry",
            description: "Step-by-step guides explain how companies prepare documentation, find partners, choose corridors, and validate demand.",
            points: ["Export and import guides", "Free zone explainers", "Buyer and supplier readiness"]
          },
          {
            title: "Sector intelligence",
            description: "Sector cards highlight agriculture, livestock, solar, logistics, and reconstruction opportunities between Saudi Arabia and Sudan.",
            points: ["Agriculture and food security", "Solar and infrastructure", "Livestock and processing"]
          },
          {
            title: "Decision support",
            description: "The platform can turn knowledge content into market reports, project briefs, workshops, and partner introductions.",
            points: ["Request market report", "Join workshop", "Submit investment opportunity"]
          }
        ]}
      />
      <Newsletter />
    </>
  );
}
