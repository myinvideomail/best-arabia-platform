import type { Metadata } from "next";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "BEST Platform website and service terms of use.",
  alternates: { canonical: "/terms" }
};

export default function TermsPage() {
  return (
    <section className="py-20">
      <div className="container-padded max-w-4xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-3 text-4xl font-bold text-best-navy">Terms of Use</h1>
        <div className="mt-8 space-y-6 leading-8 text-slate-600">
          <p>By using BEST Platform, users agree to provide accurate information and to use the website for legitimate trade, investment, logistics, technology, and partnership purposes.</p>
          <p>Marketplace listings, investment opportunities, events, and guides are informational unless a separate written agreement is executed. Users are responsible for commercial, legal, tax, regulatory, and technical due diligence.</p>
          <p>{env.legalName} may review, approve, reject, suspend, or remove submissions to protect platform quality and user trust.</p>
          <p>These terms are governed by the laws applicable to the deployed legal entity and should be reviewed by counsel before final launch.</p>
        </div>
      </div>
    </section>
  );
}
