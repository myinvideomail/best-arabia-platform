import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { EventItem } from "@/data/events";

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="premium-card overflow-hidden">
      <div className="relative h-48">
        <Image src={event.image} alt={event.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-best-green">{event.type}</p>
        <h3 className="mt-2 text-xl font-bold text-best-navy">{event.title}</h3>
        <p className="mt-3 leading-7 text-slate-600">{event.description}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-best-gold" /> {event.date}</span>
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-best-red" /> {event.location}</span>
        </div>
        <Link href="/contact" className="focus-ring mt-5 inline-flex rounded-md bg-best-green px-4 py-2 text-sm font-bold text-white hover:bg-best-emerald">
          Register Interest
        </Link>
      </div>
    </article>
  );
}
