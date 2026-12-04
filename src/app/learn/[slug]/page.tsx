import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Lightbulb } from "lucide-react";
import { LEARNING_ARTICLES } from "@/data/learning";
import { TechnicalDiagram } from "@/components/technical-diagrams";

export async function generateStaticParams() {
  return LEARNING_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const art = LEARNING_ARTICLES.find((a) => a.slug === slug);
  if (!art) return { title: "Article Not Found" };
  return {
    title: `${art.title} — TUNIFISH Learning Center`,
    description: art.summary,
  };
}

export default async function LearningDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const art = LEARNING_ARTICLES.find((a) => a.slug === slug);
  if (!art) notFound();

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8DCC8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Learning Center
          </Link>
          <div className="mt-4 flex items-center gap-3 text-xs">
            <span className="rounded-full bg-[#0E4D7B] px-3 py-1 font-semibold text-[#E8DCC8]">
              {art.level}
            </span>
            <span className="text-slate-300">{art.category}</span>
            <span className="text-slate-400">· {art.readTime}</span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">{art.title}</h1>
          <p className="mt-3 text-base text-slate-300">{art.summary}</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <TechnicalDiagram type={art.diagramType} />

        {art.sections.map((sec) => (
          <section key={sec.heading} className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-[#061426]">{sec.heading}</h2>
            <p className="leading-relaxed text-slate-700">{sec.body}</p>
            {sec.bullets && (
              <ul className="space-y-2 rounded-xl border border-slate-200 bg-[#FAF7F2] p-5 text-sm text-slate-700">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4D7B]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="rounded-2xl bg-[#061426] p-6 text-white">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
            <Lightbulb className="h-4 w-4" /> Key Takeaway
          </div>
          <p className="mt-2 text-base font-medium text-slate-100">{art.keyTakeaway}</p>
        </div>
      </article>
    </div>
  );
}
