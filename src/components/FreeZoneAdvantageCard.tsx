import type { LucideIcon } from "lucide-react";

export function FreeZoneAdvantageCard({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <Icon className="h-8 w-8 text-best-green" aria-hidden="true" />
      <h3 className="mt-4 text-xl font-bold text-best-navy">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </article>
  );
}
