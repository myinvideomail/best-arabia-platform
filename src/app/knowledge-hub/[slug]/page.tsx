import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { SectionHeader } from "@/components/SectionHeader";
import { articles } from "@/data/content";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  return {
    title: article?.title ?? "Knowledge Guide",
    description: article?.excerpt ?? "BEST Platform knowledge guide.",
    alternates: { canonical: `/knowledge-hub/${slug}` }
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug) ?? articles[0];

  return (
    <>
      <section className="bg-best-navy py-20 text-white">
        <div className="container-padded">
          <Link href="/knowledge-hub" className="focus-ring inline-flex items-center gap-2 rounded-md text-sm font-bold text-best-gold hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to Knowledge Hub
          </Link>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-best-gold">{article.category}</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">{article.title}</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">{article.excerpt}</p>
            </div>
            <Image src={article.image} alt={article.title} width={720} height={480} className="rounded-lg object-cover shadow-premium" priority />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-padded grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="h-fit rounded-lg border border-slate-200 bg-best-mist p-6">
            <BookOpen className="h-8 w-8 text-best-green" />
            <h2 className="mt-4 text-2xl font-bold text-best-navy">Guide summary</h2>
            <p className="mt-3 leading-7 text-slate-600">Use this guide as a starting point, then request a market report, investment brief, logistics quote, or partner introduction through BEST Platform.</p>
            <div className="mt-6"><ButtonLink href="/contact">Request Support</ButtonLink></div>
          </aside>
          <article>
            <SectionHeader eyebrow="Practical guide" title="Key points and implementation notes" />
            <div className="mt-8 space-y-6">
              {article.sections.map((section, index) => (
                <div key={section} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex gap-4">
                    <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-best-green" />
                    <div>
                      <h3 className="text-xl font-bold text-best-navy">Step {index + 1}</h3>
                      <p className="mt-2 leading-8 text-slate-600">{section}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
