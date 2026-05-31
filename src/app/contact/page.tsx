import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { HeroSection } from "@/components/HeroSection";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { contactInsights, heroImages } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact BEST Platform, submit a company, product, investment opportunity, logistics request, or partnership proposal.",
  keywords: ["contact BEST Platform", "submit product", "submit investment opportunity", "request logistics service", "partner with us"],
  alternates: { canonical: "/contact" }
};

export default function ContactPage() {
  const forms = ["Contact form", "Submit company form", "Submit product form", "Submit investment opportunity form", "Request logistics service form", "Partner with us form", "Join volunteer network form", "Institutional partnership form"];

  return (
    <>
      <HeroSection
        eyebrow="Contact"
        title="Start a trade, investment, logistics, or partnership conversation"
        subtitle="Use one form to reach BEST Platform for company listings, products, opportunities, shipment requests, technology partnerships, and event collaboration."
        image={heroImages.contact}
        ctas={[{ label: "Submit Request", href: "#form", variant: "light" }]}
      />
      <section className="py-20">
        <div className="container-padded grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeader eyebrow="Submission types" title="Tell us what you want to build through BEST Platform" description="The form supports the key workflows needed by companies, investors, logistics providers, and partners." />
            <div className="mt-8 grid gap-3">
              {forms.map((form) => <div key={form} className="rounded-lg border border-slate-200 bg-best-mist p-4 font-bold text-best-navy">{form}</div>)}
            </div>
          </div>
          <div id="form"><ContactForm /></div>
        </div>
      </section>
      <RichInfoSection
        eyebrow="What happens next"
        title="Every submission can become a structured platform workflow"
        description="The contact page is the intake gateway for companies, products, opportunities, logistics needs, event ideas, and strategic partnerships."
        tone="mist"
        items={contactInsights}
      />
    </>
  );
}
