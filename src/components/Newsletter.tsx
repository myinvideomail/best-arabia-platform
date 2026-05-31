"use client";

import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const response = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "website", consent: true })
    });
    setLoading(false);
    setMessage(response.ok ? "Thank you. You are on the BEST Platform updates list." : "Please enter a valid business email.");
    if (response.ok) setEmail("");
  }

  return (
    <section className="bg-white py-20">
      <div className="container-padded grid gap-8 rounded-lg border border-slate-200 bg-best-mist p-8 md:p-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow">Newsletter</p>
          <h2 className="mt-3 text-3xl font-bold text-best-navy">Receive market briefs, event updates, and opportunity alerts.</h2>
        </div>
        <form onSubmit={submit} className="self-center">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              placeholder="Business email"
              className="focus-ring min-h-12 flex-1 rounded-md border border-slate-300 px-4"
              aria-label="Business email"
              required
            />
            <button disabled={loading} className="focus-ring rounded-md bg-best-green px-6 py-3 font-bold text-white hover:bg-best-emerald disabled:cursor-not-allowed disabled:opacity-60">
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </div>
          {message ? <p className="mt-3 text-sm font-semibold text-best-navy">{message}</p> : null}
        </form>
      </div>
    </section>
  );
}
