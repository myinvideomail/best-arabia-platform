"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/data/navigation";
import { LanguageToggle } from "@/components/LanguageToggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container-padded flex h-20 items-center justify-between gap-4">
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-md">
          <span className="relative h-14 w-14 overflow-hidden rounded-md bg-white">
            <Image
              src="/images/baseera-smart-tech-logo.jpeg"
              alt="Baseera Smart Tech logo"
              fill
              sizes="56px"
              className="object-contain"
              priority
            />
          </span>
          <span>
            <span className="block text-lg font-black tracking-normal text-best-navy">BST Arabia</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-best-gold">Connecting Horizons</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <div key={item.label} className="group relative">
              <Link
                href={item.href}
                className={`focus-ring rounded-md px-3 py-2 text-sm font-bold transition hover:bg-best-mist ${
                  pathname === item.href ? "text-best-green" : "text-best-navy"
                }`}
              >
                {item.label}
              </Link>
              {item.children ? (
                <div className="invisible absolute left-0 top-full w-72 translate-y-2 rounded-lg border border-slate-200 bg-white p-3 opacity-0 shadow-premium transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((child) => (
                    <Link key={child.label} href={child.href} className="block rounded-md px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-best-mist hover:text-best-green">
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <LanguageToggle />
          <Link href="/marketplace" aria-label="Search marketplace" className="focus-ring rounded-md border border-slate-200 p-3 text-best-navy hover:bg-best-mist">
            <Search className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="focus-ring rounded-md bg-best-green px-4 py-3 text-sm font-bold text-white hover:bg-best-emerald">
            List Your Company
          </Link>
        </div>

        <div className="xl:hidden">
          <LanguageToggle />
        </div>

        <button
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring rounded-md border border-slate-200 p-3 text-best-navy xl:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white xl:hidden">
          <nav className="container-padded grid max-h-[calc(100vh-80px)] gap-2 overflow-y-auto py-4" aria-label="Mobile navigation">
            <LanguageToggle />
            {navigation.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-3 font-bold text-best-navy hover:bg-best-mist">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
