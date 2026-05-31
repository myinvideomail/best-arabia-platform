import type { Metadata } from "next";
import { CheckCircle2, Crown, Gem } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { SubscriptionForm } from "@/components/SubscriptionForm";
import { heroImages } from "@/data/content";

export const metadata: Metadata = {
  title: "Subscriptions",
  description: "Subscribe to BEST Arabia with annual Standard and Premium membership plans.",
  alternates: { canonical: "/subscriptions" }
};

const plans = [
  {
    id: "STANDARD" as const,
    name: "Standard",
    price: "$100",
    icon: Gem,
    description: "For SMEs, entrepreneurs, exporters, startups, and professionals entering the BEST Arabia ecosystem.",
    benefits: [
      "Access to trade opportunities",
      "Marketplace and RFQ participation",
      "Country in Focus reports",
      "Newsletter and market intelligence",
      "Event and workshop updates",
      "Volunteer network access"
    ]
  },
  {
    id: "PREMIUM" as const,
    name: "Premium",
    price: "$1,000",
    icon: Crown,
    description: "For institutions, investors, manufacturers, logistics providers, advisory firms, and strategic partners.",
    benefits: [
      "All Standard benefits",
      "Priority investment opportunity alerts",
      "Premium market intelligence briefings",
      "Institutional partnership intake",
      "Summit and awards priority access",
      "Smart logistics and supply chain consultation request",
      "Golden Key Accelerator and investor connection access"
    ]
  }
];

export default function SubscriptionsPage() {
  return (
    <>
      <HeroSection
        eyebrow="BEST Arabia Subscriptions"
        title="Join the future frontier of the digital economy"
        subtitle="Subscribe yearly to access trade opportunities, investment opportunities, market intelligence, logistics solutions, advisory services, innovation programs, startup acceleration, FinTech solutions, and global networks."
        image={heroImages.technology}
        ctas={[{ label: "Standard - $100/year", href: "#standard", variant: "light" }, { label: "Premium - $1,000/year", href: "#premium", variant: "secondary" }]}
      />

      <section className="py-20">
        <div className="container-padded">
          <SectionHeader
            eyebrow="Membership plans"
            title="Choose your BEST Arabia annual subscription"
            description="Payment collection can be connected to Stripe, PayPal, HyperPay, Moyasar, bank transfer, or an institutional payment gateway. The current flow captures subscription intent for follow-up."
            align="center"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {plans.map((plan) => (
              <article key={plan.id} id={plan.id === "STANDARD" ? "standard" : "premium"} className={`rounded-lg border p-8 shadow-premium ${plan.id === "PREMIUM" ? "border-best-gold bg-best-navy text-white" : "border-slate-200 bg-white text-best-navy"}`}>
                <plan.icon className={`h-10 w-10 ${plan.id === "PREMIUM" ? "text-best-gold" : "text-best-green"}`} />
                <h2 className="mt-4 text-3xl font-bold">{plan.name}</h2>
                <p className={`mt-2 text-5xl font-black ${plan.id === "PREMIUM" ? "text-best-gold" : "text-best-green"}`}>{plan.price}</p>
                <p className={plan.id === "PREMIUM" ? "mt-2 text-slate-200" : "mt-2 text-slate-600"}>per year</p>
                <p className={plan.id === "PREMIUM" ? "mt-5 leading-8 text-slate-200" : "mt-5 leading-8 text-slate-600"}>{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit} className={`flex gap-3 font-semibold ${plan.id === "PREMIUM" ? "text-slate-100" : "text-slate-700"}`}>
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-best-gold" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ButtonLink href={plan.id === "STANDARD" ? "#standard-form" : "#premium-form"} variant={plan.id === "PREMIUM" ? "light" : "primary"}>
                    Subscribe to {plan.name}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-best-mist py-20">
        <div className="container-padded grid gap-8 lg:grid-cols-2">
          <div id="standard-form"><SubscriptionForm selectedPlan="STANDARD" /></div>
          <div id="premium-form"><SubscriptionForm selectedPlan="PREMIUM" /></div>
        </div>
      </section>
    </>
  );
}
