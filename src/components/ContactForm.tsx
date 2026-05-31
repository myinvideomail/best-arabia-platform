"use client";

import { useState } from "react";

const inquiryTypes = [
  "General contact",
  "Submit company",
  "Submit product",
  "Submit investment opportunity",
  "Request logistics service",
  "Partner with us",
  "Join volunteer network",
  "Institutional partnership"
];

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setLoading(true);
    setStatus("");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        company: formData.get("company"),
        inquiryType: formData.get("inquiryType"),
        message: formData.get("message")
      })
    });

    setLoading(false);
    if (response.ok) {
      form.reset();
      setStatus("Thank you. Your submission has been captured for the BEST Platform team.");
    } else {
      setStatus("We could not submit the form. Please check the fields and try again.");
    }
  }

  return (
    <form onSubmit={submit} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-best-navy">
          Full name
          <input name="name" required className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-best-navy">
          Business email
          <input name="email" required type="email" className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-best-navy">
          Company
          <input name="company" required className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-best-navy">
          Inquiry type
          <select name="inquiryType" required className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal">
            {inquiryTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-best-navy md:col-span-2">
          Message
          <textarea name="message" required rows={6} className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" />
        </label>
      </div>
      <button disabled={loading} className="focus-ring mt-6 rounded-md bg-best-green px-6 py-3 font-bold text-white hover:bg-best-emerald disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? "Submitting..." : "Submit Request"}
      </button>
      {status ? <p className="mt-4 font-semibold text-best-green">{status}</p> : null}
    </form>
  );
}
