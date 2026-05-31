"use client";

import { useState } from "react";

const resources = ["products", "projects", "articles", "events", "partners", "investment-categories", "investment-opportunities", "submissions", "newsletter", "subscriptions"];
const editableResources = new Set(["products", "projects", "articles", "events", "partners", "investment-categories", "investment-opportunities"]);

const templates: Record<string, Record<string, string>> = {
  products: { name: "", country: "", supplier: "", category: "", productType: "", supplierType: "", minimumOrder: "", description: "", image: "", status: "DRAFT" },
  projects: { title: "", sector: "", size: "", location: "", description: "", image: "", status: "DRAFT" },
  articles: { slug: "", title: "", category: "", excerpt: "", content: "", image: "", status: "DRAFT" },
  events: { title: "", type: "", date: "", location: "", description: "", image: "", status: "DRAFT" },
  partners: { name: "", category: "", website: "", description: "", status: "DRAFT" },
  "investment-categories": { name: "", description: "", order: "0" },
  "investment-opportunities": { name: "", categoryId: "", subcategoryId: "", country: "", location: "", ticketSize: "", stage: "", summary: "", details: "", contactName: "", contactEmail: "", contactPhone: "", status: "PUBLISHED" }
};

export function AdminPanel() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [resource, setResource] = useState("products");
  const [items, setItems] = useState<unknown[]>([]);
  const [form, setForm] = useState<Record<string, string>>(templates.products);
  const [message, setMessage] = useState("");

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    setAuthenticated(response.ok);
    setMessage(response.ok ? "Signed in." : "Invalid admin credentials.");
    if (response.ok) loadResource(resource);
  }

  async function loadResource(nextResource: string) {
    setResource(nextResource);
    setForm(templates[nextResource] ?? {});
    const response = await fetch(`/api/admin/${nextResource}`);
    if (response.ok) {
      const data = await response.json();
      setItems(data.items ?? []);
    } else {
      setItems([]);
      setMessage("Could not load resource.");
    }
  }

  async function createItem(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch(`/api/admin/${resource}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setMessage(response.ok ? "Content item created." : "Could not create content item.");
    if (response.ok) loadResource(resource);
  }

  if (!authenticated) {
    return (
      <section className="bg-best-mist py-20">
        <div className="container-padded max-w-xl rounded-lg bg-white p-8 shadow-premium">
          <p className="eyebrow">Admin</p>
          <h1 className="mt-3 text-3xl font-bold text-best-navy">BEST Platform CMS Login</h1>
          <form onSubmit={login} className="mt-8 grid gap-4">
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required placeholder="Admin email" className="focus-ring rounded-md border border-slate-300 px-4 py-3" />
            <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" required placeholder="Password" className="focus-ring rounded-md border border-slate-300 px-4 py-3" />
            <button className="focus-ring rounded-md bg-best-green px-5 py-3 font-bold text-white hover:bg-best-emerald">Sign in</button>
          </form>
          {message ? <p className="mt-4 font-semibold text-best-red">{message}</p> : null}
        </div>
      </section>
    );
  }

  return (
    <section className="py-12">
      <div className="container-padded">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Admin CMS</p>
            <h1 className="mt-2 text-4xl font-bold text-best-navy">Manage platform content and submissions</h1>
          </div>
          <button
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              setAuthenticated(false);
            }}
            className="focus-ring rounded-md border border-slate-300 px-4 py-2 font-bold text-best-navy"
          >
            Sign out
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {resources.map((item) => (
            <button
              key={item}
              onClick={() => loadResource(item)}
              className={`focus-ring rounded-md px-4 py-2 text-sm font-bold ${resource === item ? "bg-best-green text-white" : "bg-best-mist text-best-navy"}`}
            >
              {item}
            </button>
          ))}
        </div>

        {editableResources.has(resource) ? (
          <form onSubmit={createItem} className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-best-navy">Create {resource.slice(0, -1)}</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {Object.keys(form).map((key) => (
                <label key={key} className="grid gap-2 text-sm font-bold text-best-navy">
                  {key}
                  {["description", "content"].includes(key) ? (
                    <textarea value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" rows={4} />
                  ) : (
                    <input value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="focus-ring rounded-md border border-slate-300 px-4 py-3 font-normal" />
                  )}
                </label>
              ))}
            </div>
            <button className="focus-ring mt-5 rounded-md bg-best-green px-5 py-3 font-bold text-white hover:bg-best-emerald">Create Item</button>
          </form>
        ) : null}

        {message ? <p className="mt-5 font-semibold text-best-green">{message}</p> : null}
        <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
          <pre className="min-h-64 p-5 text-sm text-slate-700">{JSON.stringify(items, null, 2)}</pre>
        </div>
      </div>
    </section>
  );
}
