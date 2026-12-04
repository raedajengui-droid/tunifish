import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldAlert, Compass, CloudSun } from "lucide-react";
import { FISHING_LOCATIONS } from "@/data/locations";

export async function generateStaticParams() {
  return FISHING_LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = FISHING_LOCATIONS.find((l) => l.slug === slug);
  if (!loc) return { title: "Location Not Found" };
  return {
    title: `${loc.name} (${loc.governorate}) — Fishing Guide`,
    description: loc.tagline,
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = FISHING_LOCATIONS.find((l) => l.slug === slug);
  if (!loc) notFound();

  const isProtected = loc.category === "Protected Reserve";

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8DCC8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Interactive Map
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isProtected ? "bg-red-600 text-white" : "bg-[#0E4D7B] text-[#E8DCC8]"
              }`}
            >
              {loc.accessStatus}
            </span>
            <span className="font-mono text-xs text-slate-300">
              {loc.coordinates[0].toFixed(4)}° N, {loc.coordinates[1].toFixed(4)}° E
            </span>
          </div>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">{loc.name}</h1>
          <p className="mt-2 text-base text-slate-300">{loc.tagline}</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-200 sm:h-96">
          <Image src={loc.image} alt={loc.name} fill className="object-cover" />
        </div>

        <section className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[#061426]">Location Overview</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{loc.description}</p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              <Compass className="h-4 w-4" /> Opportunities &amp; Techniques
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
              {loc.opportunities.map((op) => (
                <li key={op}>• {op}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-slate-600">
              <strong>Recommended Techniques:</strong> {loc.recommendedTechniques.join(" · ")}
            </p>
            <p className="mt-1 text-xs text-slate-600">
              <strong>Target Species:</strong> {loc.targetSpecies.join(", ")}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-6 space-y-3 text-sm text-slate-700">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Local Conditions &amp; Access
            </h3>
            <p><strong>Conditions:</strong> {loc.localConditions}</p>
            <p><strong>Access:</strong> {loc.accessInfo}</p>
            <p><strong>Best Months:</strong> {loc.bestMonths}</p>
            <Link
              href={`/conditions?spot=${loc.slug}`}
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#061426] px-4 py-2 text-xs font-semibold text-[#E8DCC8] hover:bg-[#0E4D7B]"
            >
              <CloudSun className="h-4 w-4" /> Check Live Open-Meteo Forecast
            </Link>
          </div>
        </div>

        <section
          className={`rounded-2xl border p-6 ${
            isProtected
              ? "border-red-300 bg-red-50 text-red-950"
              : "border-amber-300 bg-amber-50 text-amber-950"
          }`}
        >
          <h3 className="flex items-center gap-2 font-serif text-lg font-bold">
            <ShieldAlert className="h-5 w-5" /> Applicable Restrictions &amp; Conservation Rules
          </h3>
          <p className="mt-2 text-sm leading-relaxed">{loc.restrictions}</p>
        </section>
      </div>
    </div>
  );
}
