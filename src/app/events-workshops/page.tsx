import type { Metadata } from "next";
import { CalendarCheck } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { HeroSection } from "@/components/HeroSection";
import { Newsletter } from "@/components/Newsletter";
import { RichInfoSection } from "@/components/RichInfoSection";
import { SectionHeader } from "@/components/SectionHeader";
import { eventInsights, heroImages } from "@/data/content";
import { events } from "@/data/events";

export const metadata: Metadata = {
  title: "BEST Arabia Summit & Awards",
  description: "Join the annual BEST Arabia Summit, Excellence Awards, investment forum, trade exhibition, country showcases, startup demo day, and government roundtables.",
  keywords: ["BEST Arabia Summit", "BEST Arabia Excellence Awards", "Golden Key Accelerator", "investment forum", "trade exhibition"],
  alternates: { canonical: "/events-workshops" }
};

export default function EventsWorkshopsPage() {
  const formats = ["Business forums", "Trade missions", "Investment conferences", "Workshops", "Training programs", "B2B matchmaking", "Silk Road Forum", "Sector-specific events"];

  return (
    <>
      <HeroSection
        eyebrow="Summit and awards"
        title="The annual BEST Arabia Summit, Excellence Awards, and Golden Key Accelerator showcase"
        subtitle="Held every February, BEST Arabia brings together investment forums, trade exhibitions, country showcases, excellence awards, startup demo day, accelerator graduation, government roundtables, investor meetings, and industry workshops."
        image={heroImages.events}
        ctas={[{ label: "Register Interest", href: "/contact", variant: "light" }, { label: "Host an Event", href: "/contact", variant: "secondary" }]}
      />
      <section className="py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Program formats" title="Designed for deal flow, learning, recognition, and long-term partnerships" />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {formats.map((format) => (
              <div key={format} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <CalendarCheck className="h-6 w-6 text-best-green" />
                <p className="mt-3 font-bold text-best-navy">{format}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-best-mist py-20">
        <div className="container-padded">
          <SectionHeader eyebrow="Upcoming events" title="Sample upcoming programs" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {events.map((event) => <EventCard key={event.title} event={event} />)}
          </div>
        </div>
      </section>
      <RichInfoSection
        eyebrow="Program design"
        title="Events built to create meetings, projects, and transactions"
        description="The events program can connect forums, missions, training, and matchmaking with marketplace, investment, logistics, and free zone workflows."
        items={eventInsights}
      />
      <Newsletter />
    </>
  );
}
