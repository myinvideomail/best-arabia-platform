import { CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

export type RichInfoItem = {
  title: string;
  description: string;
  points?: string[];
};

type RichInfoSectionProps = {
  eyebrow: string;
  title: string;
  description?: string;
  items: RichInfoItem[];
  tone?: "white" | "mist" | "navy";
};

export function RichInfoSection({ eyebrow, title, description, items, tone = "white" }: RichInfoSectionProps) {
  const sectionClass = tone === "navy" ? "bg-best-navy text-white" : tone === "mist" ? "bg-best-mist" : "bg-white";
  const cardClass = tone === "navy" ? "border-white/10 bg-white/5 text-white" : "border-slate-200 bg-white text-best-navy";
  const bodyClass = tone === "navy" ? "text-slate-200" : "text-slate-600";

  return (
    <section className={`${sectionClass} py-20`}>
      <div className="container-padded">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className={`rounded-lg border p-6 shadow-sm ${cardClass}`}>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className={`mt-3 leading-7 ${bodyClass}`}>{item.description}</p>
              {item.points?.length ? (
                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className={`flex gap-3 text-sm font-semibold ${bodyClass}`}>
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-best-gold" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
