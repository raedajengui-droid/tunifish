"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Fish, Search, Bookmark, Check, SlidersHorizontal } from "lucide-react";
import { type HabitatType } from "@/data/species";
import { FishIllustration } from "@/components/fish-illustration";
import { VerificationBadge } from "@/components/verification-badge";
import { usePlanner } from "@/components/planner-provider";
import { useSiteConfig } from "@/components/site-config-provider";

export default function SpeciesPage() {
  const { config } = useSiteConfig();
  const [query, setQuery] = useState("");
  const [habitat, setHabitat] = useState<HabitatType | "All">("All");
  const { savedSpecies, toggleSpecies } = usePlanner();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return config.species.filter(
      (sp) =>
        (habitat === "All" || sp.habitat === habitat) &&
        (!q ||
          sp.commonName.toLowerCase().includes(q) ||
          sp.scientificName.toLowerCase().includes(q) ||
          sp.localNames.toLowerCase().includes(q))
    );
  }, [config.species, query, habitat]);

  return (
    <div className="bg-white">
      <section className="py-14 text-white" style={{ backgroundColor: "var(--navy-950)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
              <Fish className="h-4 w-4" /> Marine &amp; Freshwater Encyclopedia
            </div>
            <Link
              href="/admin?tab=species"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#E8DCC8] hover:bg-white/20"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Edit Fish Species Data
            </Link>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Fish Species of Tunisia
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Visual identification, scientific taxonomy, habitat, feeding habits, angling techniques, IUCN status, and Tunisia legal minimum sizes across {config.species.length} key species.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search & Filter */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-[#FAF7F2] p-5 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search English, scientific, or Tunisian local name..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-[#0E4D7B] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "Marine", "Freshwater", "Brackish / Coastal"] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHabitat(h)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                  habitat === h
                    ? "bg-[#061426] text-[#E8DCC8]"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sp) => {
            const isSaved = savedSpecies.includes(sp.slug);
            return (
              <article
                key={sp.slug}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <FishIllustration
                  accentColor={sp.accentColor}
                  habitat={sp.habitat}
                  name={sp.commonName}
                  image={sp.image}
                  slug={sp.slug}
                />

                <div className="mt-4 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/species/${sp.slug}`}
                        className="font-serif text-xl font-bold text-[#061426] hover:text-[#0E4D7B]"
                      >
                        {sp.commonName}
                      </Link>
                      <p className="font-mono text-xs italic text-slate-500">{sp.scientificName}</p>
                    </div>
                  </div>

                  <p className="mt-1 text-xs text-slate-600">
                    <strong>Local:</strong> {sp.localNames}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {sp.identification}
                  </p>

                  <div className="mt-3 space-y-1.5 rounded-xl bg-[#FAF7F2] p-3 text-xs">
                    <div>
                      <span className="font-semibold text-slate-500">Min Legal Size:</span>{" "}
                      <span className="font-medium text-[#061426]">{sp.minimumLegalSize}</span>
                    </div>
                    <div>
                      <VerificationBadge status={sp.legalVerification} />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <Link
                    href={`/species/${sp.slug}`}
                    className="text-xs font-semibold text-[#0E4D7B] hover:underline"
                  >
                    Full Species Profile →
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSpecies(sp.slug)}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                      isSaved
                        ? "bg-emerald-50 text-emerald-800"
                        : "text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    {isSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                    {isSaved ? "Saved" : "Save"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
