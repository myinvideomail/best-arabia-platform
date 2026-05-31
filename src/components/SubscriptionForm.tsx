"use client";

import { useState } from "react";

type Plan = "STANDARD" | "PREMIUM";

export function SubscriptionForm({ selectedPlan }: { selectedPlan: Plan }) {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setLoading(true);
    setStatus("");

    const response = await fetch("/api/subscriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        plan: selectedPlan,
        name: formData.get("name"),
        email: formData.get("email"),
        company: formData.get("company"),
        phone: formData.get("phone"),
        message: formData.get("message")
      })
    });

    const result = await response.json().catch(() => null);
    setLoading(false);
    if (response.ok) {
      form.reset();
      setStatus(`Subscription request received. Reference: ${result?.id ?? "created"}.`);
    } else {
      setStatus("Could not create the subscription request. Please check the form and try again.");
    }
  }

  return (
    <form onSubmit={submit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-2xl font-bold text-best-navy">Subscribe to {selectedPlan === "STANDARD" ? "Standard" : "Premium"}</h3>
      <p className="mt-2 text-slate-600">{selectedPlan === "STANDARD" ? "$100 yearly" : "$1,000 yearly"}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <input name="name" required placeholder="Full name" className="focus-ring rounded-md border border-slate-300 px-4 py-3" />
        <input name="email" required type="email" placeholder="Business email" className="focus-ring rounded-md border border-slate-300 px-4 py-3" />
        <input name="company" placeholder="Company" className="focus-ring rounded-md border border-slate-300 px-4 py-3" />
        <input name="phone" placeholder="Phone" className="focus-ring rounded-md border border-slate-300 px-4 py-3" />
        <textarea name="message" placeholder="Tell us what you want to access through BEST Arabia" rows={4} className="focus-ring rounded-md border border-slate-300 px-4 py-3 md:col-span-2" />
      </div>
      <button disabled={loading} className="focus-ring mt-5 rounded-md bg-best-green px-6 py-3 font-bold text-white hover:bg-best-emerald disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? "Submitting..." : "Request Subscription"}
      </button>
      {status ? <p className="mt-4 font-semibold text-best-green">{status}</p> : null}
    </form>
  );
}
