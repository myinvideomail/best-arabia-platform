import Link from "next/link";
import { Handshake } from "lucide-react";

export function PartnerLogoGrid({ partners }: { partners: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {partners.map((partner) => (
        <Link key={partner} href="/contact" className="focus-ring rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-premium">
          <Handshake className="mx-auto h-7 w-7 text-best-gold" aria-hidden="true" />
          <p className="mt-3 font-bold text-best-navy">{partner}</p>
        </Link>
      ))}
    </div>
  );
}
