import { statistics } from "@/data/content";

export function StatisticsSection() {
  return (
    <section className="bg-best-navy py-20 text-white">
      <div className="container-padded">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((stat) => {
            const [value, ...label] = stat.split(" ");
            return (
              <div key={stat} className="rounded-lg border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-bold text-best-gold">{value}</p>
                <p className="mt-2 font-semibold text-slate-100">{label.join(" ")}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
