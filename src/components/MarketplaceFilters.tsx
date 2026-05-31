"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const unique = (values: string[]) => ["All", ...Array.from(new Set(values))];

export function MarketplaceFilters() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("All");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [supplierType, setSupplierType] = useState("All");

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesQuery = `${product.name} ${product.supplier} ${product.category}`.toLowerCase().includes(query.toLowerCase());
      return (
        matchesQuery &&
        (country === "All" || product.country === country) &&
        (category === "All" || product.category === category) &&
        (type === "All" || product.type === type) &&
        (supplierType === "All" || product.supplierType === supplierType)
      );
    });
  }, [query, country, category, type, supplierType]);

  const controls = [
    { label: "Country", value: country, set: setCountry, options: unique(products.map((p) => p.country)) },
    { label: "Category", value: category, set: setCategory, options: unique(products.map((p) => p.category)) },
    { label: "Product Type", value: type, set: setType, options: unique(products.map((p) => p.type)) },
    { label: "Supplier Type", value: supplierType, set: setSupplierType, options: unique(products.map((p) => p.supplierType)) }
  ];

  return (
    <div>
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <label className="grid gap-2 text-sm font-bold text-best-navy">
            Search
            <span className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="focus-ring w-full rounded-md border border-slate-300 py-3 pl-10 pr-3 font-normal" placeholder="Search products or suppliers" />
            </span>
          </label>
          {controls.map((control) => (
            <label key={control.label} className="grid gap-2 text-sm font-bold text-best-navy">
              {control.label}
              <select value={control.value} onChange={(event) => control.set(event.target.value)} className="focus-ring rounded-md border border-slate-300 px-3 py-3 font-normal">
                {control.options.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => <ProductCard key={product.name} product={product} />)}
      </div>
    </div>
  );
}
