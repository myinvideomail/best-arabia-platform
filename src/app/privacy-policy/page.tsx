import type { Metadata } from "next";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "BEST Platform privacy policy for users, partners, buyers, suppliers, and investors.",
  alternates: { canonical: "/privacy-policy" }
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-20">
      <div className="container-padded max-w-4xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-3 text-4xl font-bold text-best-navy">Privacy Policy</h1>
        <div className="mt-8 space-y-6 leading-8 text-slate-600">
          <p>{env.legalName} collects contact details, company information, inquiry data, newsletter subscriptions, RFQs, product submissions, logistics requests, and partnership requests to operate BEST Platform.</p>
          <p>We use this information to respond to requests, qualify opportunities, provide marketplace and logistics support, improve the website, protect the platform, and comply with legal obligations.</p>
          <p>We do not sell personal data. Information may be shared with trusted platform partners only when needed to respond to a user request or support an opportunity workflow.</p>
          <p>To request access, correction, or deletion, contact {env.email}.</p>
        </div>
      </div>
    </section>
  );
}
