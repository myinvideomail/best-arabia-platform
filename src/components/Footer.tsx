import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navigation } from "@/data/navigation";
import { env } from "@/lib/env";

export function Footer() {
  return (
    <footer className="bg-best-navy text-white">
      <div className="container-padded grid gap-10 py-14 lg:grid-cols-[1.2fr_1.8fr]">
        <div>
          <h2 className="text-2xl font-black">{env.companyName}</h2>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-best-gold">Connecting Horizons, Building Prosperity</p>
          <p className="mt-5 max-w-md leading-8 text-slate-300">
            A smart platform for the digital economy, inter-trade, investment, innovation, logistics, entrepreneurship, and transformation from Makkah to the world.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-300">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-best-gold" /> {env.address}</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-best-gold" /> {env.email}</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-best-gold" /> {env.phone}</p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {navigation.slice(1).map((item) => (
            <div key={item.label}>
              <Link href={item.href} className="font-bold text-white hover:text-best-gold">{item.label}</Link>
              <div className="mt-3 space-y-2">
                {item.children?.slice(0, 5).map((child) => (
                  <Link key={child.label} href={child.href} className="block text-sm text-slate-300 hover:text-white">{child.label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-padded flex flex-col gap-3 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 BEST Arabia. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/cookie-policy" className="hover:text-white">Cookie Policy</Link>
            <Link href="/admin" className="hover:text-white">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
