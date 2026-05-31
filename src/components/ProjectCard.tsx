import Image from "next/image";
import Link from "next/link";
import { Banknote, MapPin } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="premium-card overflow-hidden">
      <div className="relative h-56">
        <Image src={project.image} alt={project.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="p-6">
        <p className="eyebrow">{project.sector}</p>
        <h3 className="mt-3 text-2xl font-bold text-best-navy">{project.title}</h3>
        <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
        <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
          <p className="flex gap-2"><Banknote className="h-4 w-4 shrink-0 text-best-gold" /> {project.size}</p>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-best-red" /> {project.location}</p>
        </div>
        <Link href="/contact" className="focus-ring mt-6 inline-flex rounded-md bg-best-green px-5 py-3 text-sm font-bold text-white transition hover:bg-best-emerald">
          Request Investment Brief
        </Link>
      </div>
    </article>
  );
}
