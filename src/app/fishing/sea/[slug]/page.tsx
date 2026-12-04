import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertTriangle, CheckCircle2, Clock, CloudSun, Compass, ShieldAlert } from "lucide-react";
import { SEA_TECHNIQUES } from "@/data/techniques";

export async function generateStaticParams() {
  return SEA_TECHNIQUES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tech = SEA_TECHNIQUES.find((t) => t.slug === slug);
  if (!tech) return { title: "Technique Not Found" };
  return {
    title: `${tech.name} in Tunisia — Sea Fishing Guide`,
    description: tech.subtitle,
  };
}

export default async function SeaTechniqueDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tech = SEA_TECHNIQUES.find((t) => t.slug === slug);
  if (!tech) notFound();

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/fishing/sea"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8DCC8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Sea Fishing Guide
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#0E4D7B] px-3 py-1 text-xs font-semibold text-[#E8DCC8]">
              {tech.difficulty}
            </span>
            <span className="text-xs uppercase tracking-wider text-slate-400">
              Marine Technique
            </span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">{tech.name}</h1>
          <p className="mt-3 text-base text-slate-300">{tech.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative mb-10 h-72 w-full overflow-hidden rounded-2xl border border-slate-200 sm:h-96">
          <Image src={tech.image} alt={tech.name} fill className="object-cover" />
        </div>

        {/* How It Works */}
        <section className="mb-10 rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[#061426]">How It Works</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{tech.howItWorks}</p>
        </section>

        {/* Equipment & Rigging Matrix */}
        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Rod &amp; Reel Types
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{tech.rodAndReel}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Fishing Lines &amp; Hooks
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{tech.linesAndHooks}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Recommended Baits &amp; Lures
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{tech.baitsAndLures}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Essential Supporting Equipment
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{tech.recommendedEquipment}</p>
          </div>
        </section>

        {/* Weather & Timing */}
        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-[#061426] p-6 text-white">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
              <CloudSun className="h-4 w-4" /> Best Weather &amp; Sea Conditions
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{tech.weatherAndSea}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#0E4D7B] p-6 text-white">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
              <Clock className="h-4 w-4" /> Best Fishing Times
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-100">{tech.bestTimes}</p>
          </div>
        </section>

        {/* Beginner & Pro Tips */}
        <section className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-[#061426]">
              <Compass className="h-4 w-4 text-[#0E4D7B]" /> Beginner Tips
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {tech.beginnerTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-[#061426]">
              <Compass className="h-4 w-4 text-[#0E4D7B]" /> Professional Tips
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {tech.proTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4D7B]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Safety Precautions */}
        <section className="rounded-2xl border border-amber-300 bg-amber-50 p-6">
          <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-amber-950">
            <ShieldAlert className="h-5 w-5 text-amber-700" /> Safety &amp; Legal Precautions
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-amber-950">
            {tech.safetyPrecautions.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
