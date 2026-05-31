import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "BEST Platform cookie and analytics policy.",
  alternates: { canonical: "/cookie-policy" }
};

export default function CookiePolicyPage() {
  return (
    <section className="py-20">
      <div className="container-padded max-w-4xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-3 text-4xl font-bold text-best-navy">Cookie Policy</h1>
        <div className="mt-8 space-y-6 leading-8 text-slate-600">
          <p>BEST Platform uses essential cookies for language preference, admin authentication, and consent status.</p>
          <p>When configured, analytics may collect aggregated usage information such as page views, device type, and traffic source. Analytics should be enabled only after a valid consent and compliance review for the deployment market.</p>
          <p>Users can clear browser storage or adjust browser settings to remove cookies.</p>
        </div>
      </div>
    </section>
  );
}
