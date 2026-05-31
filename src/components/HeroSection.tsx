import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";

type CTA = { label: string; href: string; variant?: "primary" | "secondary" | "light" };

type HeroSectionProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  image: string;
  ctas?: CTA[];
};

export function HeroSection({ eyebrow, title, subtitle, image, ctas = [] }: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-best-navy text-white">
      <Image
        src={image}
        alt="Saudi-Sudan business, logistics, investment, and trade gateway"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,23,39,0.95),rgba(7,23,39,0.75),rgba(7,23,39,0.35))]" />
      <div className="container-padded relative min-h-[620px] py-28 md:py-36">
        <div className="max-w-4xl">
          {eyebrow ? <p className="text-sm font-bold uppercase tracking-[0.28em] text-best-gold">{eyebrow}</p> : null}
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-normal md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-100 md:text-xl">{subtitle}</p>
          {ctas.length ? (
            <div className="mt-9 flex flex-wrap gap-3">
              {ctas.map((cta) => (
                <ButtonLink key={cta.label} href={cta.href} variant={cta.variant ?? "light"}>
                  {cta.label}
                </ButtonLink>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
