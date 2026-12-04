"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ShieldAlert, Bookmark, Check } from "lucide-react";
import { FISHING_LOCATIONS, type LocationCategory } from "@/data/locations";
import { usePlanner } from "@/components/planner-provider";

const TunisiaMap = dynamic(
  () => import("@/components/tunisia-map").then((m) => m.TunisiaMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[460px] items-center justify-center rounded-2xl border border-slate-200 bg-[#FAF7F2] text-sm text-slate-500">
        Loading Interactive Tunisia Map...
      </div>
    ),
  }
);

export default function LocationsPage() {
  const [category, setCategory] = useState<LocationCategory | "All">("All");
  const { savedLocations, toggleLocation } = usePlanner();

  const filtered = useMemo(
    () =>
      FISHING_LOCATIONS.filter(
        (loc) => category === "All" || loc.category === category
      ),
    [category]
  );

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
            <MapPin className="h-4 w-4" /> Interactive Tunisia Fishing Map
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Best Fishing Locations in Tunisia
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Explore 10 premier coastal hubs, 5 major freshwater basins/reservoirs (with CRDA verification notices), and 5 strictly marked Protected Reserves where recreational fishing or hunting is prohibited.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        {/* Filter & Legend */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-[#FAF7F2] p-4">
          <div className="flex flex-wrap gap-2">
            {(["All", "Coastal", "Freshwater", "Protected Reserve"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  category === cat
                    ? "bg-[#061426] text-[#E8DCC8]"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#0E4D7B]" /> Coastal Hub
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#059669]" /> Freshwater (CRDA Check)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#DC2626]" /> Protected Reserve (No Fishing)
            </span>
          </div>
        </div>

        {/* Leaflet Interactive Map */}
        <TunisiaMap locations={filtered} />

        {/* Destination Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((loc) => {
            const isProtected = loc.category === "Protected Reserve";
            const isSaved = savedLocations.includes(loc.slug);
            return (
              <article
                key={loc.slug}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm ${
                  isProtected ? "border-red-200" : "border-slate-200"
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden">
                  <Image src={loc.image} alt={loc.name} fill className="object-cover" />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      isProtected
                        ? "bg-red-700 text-white"
                        : loc.category === "Freshwater"
                          ? "bg-emerald-700 text-white"
                          : "bg-[#061426]/90 text-[#E8DCC8]"
                    }`}
                  >
                    {loc.accessStatus}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {loc.category} · {loc.governorate}
                  </div>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="mt-1 font-serif text-xl font-bold text-[#061426] hover:text-[#0E4D7B]"
                  >
                    {loc.name}
                  </Link>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                    {loc.tagline}
                  </p>

                  {isProtected && (
                    <div className="mt-3 flex items-start gap-1.5 rounded-lg bg-red-50 p-2.5 text-[11px] text-red-900">
                      <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-600" />
                      <span>{loc.restrictions}</span>
                    </div>
                  )}

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="text-xs font-semibold text-[#0E4D7B] hover:underline"
                    >
                      Access &amp; Conditions →
                    </Link>
                    {!isProtected && (
                      <button
                        type="button"
                        onClick={() => toggleLocation(loc.slug)}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                          isSaved
                            ? "bg-emerald-50 text-emerald-800"
                            : "text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        {isSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                        {isSaved ? "Saved" : "Save"}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
