import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { SPECIES_LIST } from "@/data/species";
import { FishIllustration } from "@/components/fish-illustration";
import { VerificationBadge } from "@/components/verification-badge";

export async function generateStaticParams() {
  return SPECIES_LIST.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sp = SPECIES_LIST.find((s) => s.slug === slug);
  if (!sp) return { title: "Species Not Found" };
  return {
    title: `${sp.commonName} (${sp.scientificName}) — Tunisia Species Guide`,
    description: sp.identification,
  };
}

export default async function SpeciesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sp = SPECIES_LIST.find((s) => s.slug === slug);
  if (!sp) notFound();

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/species"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8DCC8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Species Encyclopedia
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#0E4D7B] px-3 py-1 text-xs font-semibold text-[#E8DCC8]">
              {sp.habitat}
            </span>
            <span className="font-mono text-xs text-slate-300">Family: {sp.family}</span>
          </div>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">{sp.commonName}</h1>
          <p className="mt-1 font-mono text-lg italic text-[#E8DCC8]">{sp.scientificName}</p>
          <p className="mt-2 text-sm text-slate-300">Tunisian Names: {sp.localNames}</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <FishIllustration
          accentColor={sp.accentColor}
          habitat={sp.habitat}
          name={sp.commonName}
          image={sp.image}
          slug={sp.slug}
        />

        {/* Legal Size & Conservation */}
        <section className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-[#061426]">
              <ShieldAlert className="h-5 w-5 text-[#0E4D7B]" /> Conservation &amp; Legal Size in Tunisia
            </h2>
            <VerificationBadge status={sp.legalVerification} />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Minimum Legal Size / Rule
              </span>
              <p className="mt-1 font-semibold text-[#061426]">{sp.minimumLegalSize}</p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Conservation Status
              </span>
              <p className="mt-1 font-semibold text-[#061426]">{sp.conservationStatus}</p>
            </div>
          </div>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Identification &amp; Appearance
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{sp.identification}</p>
            <p className="mt-3 text-sm text-slate-700">
              <strong>Average Size:</strong> {sp.averageSize}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Natural Habitat &amp; Feeding Habits
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{sp.naturalHabitat}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              <strong>Feeding:</strong> {sp.feedingHabits}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Fishing Techniques &amp; Recommended Bait
            </h3>
            <p className="mt-2 text-sm text-slate-700">
              <strong>Techniques:</strong> {sp.techniques.join(" · ")}
            </p>
            <p className="mt-2 text-sm text-slate-700">
              <strong>Recommended Bait:</strong> {sp.recommendedBait.join(", ")}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#061426] p-6 text-white">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
              Seasonal Information
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{sp.seasonalInfo}</p>
            <Link
              href="/calendar"
              className="mt-4 inline-block text-xs font-semibold text-[#E8DCC8] hover:underline"
            >
              Check Monthly Calendar →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
