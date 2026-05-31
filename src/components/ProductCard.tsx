import Image from "next/image";
import Link from "next/link";
import { MapPin, Package, Factory } from "lucide-react";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="premium-card overflow-hidden">
      <div className="relative h-52">
        <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-best-green">{product.category}</p>
        <h3 className="mt-2 text-xl font-bold text-best-navy">{product.name}</h3>
        <div className="mt-4 space-y-2 text-sm text-slate-600">
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-best-red" /> {product.country}</p>
          <p className="flex items-center gap-2"><Factory className="h-4 w-4 text-best-green" /> {product.supplier}</p>
          <p className="flex items-center gap-2"><Package className="h-4 w-4 text-best-gold" /> Minimum order: {product.minimumOrder}</p>
        </div>
        <Link href="/contact" className="focus-ring mt-5 block w-full rounded-md bg-best-navy px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-best-green">
          Request Quote
        </Link>
      </div>
    </article>
  );
}
