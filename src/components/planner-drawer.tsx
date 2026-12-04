"use client";

import React from "react";
import Link from "next/link";
import { X, MapPin, Fish, Wrench, CheckSquare, Square, RotateCcw } from "lucide-react";
import { usePlanner } from "./planner-provider";
import { FISHING_LOCATIONS } from "@/data/locations";
import { SPECIES_LIST } from "@/data/species";
import { EQUIPMENT_ITEMS } from "@/data/equipment";

export function PlannerDrawer() {
  const {
    drawerOpen,
    setDrawerOpen,
    savedLocations,
    savedSpecies,
    savedGear,
    checklist,
    toggleLocation,
    toggleSpecies,
    toggleGear,
    toggleChecklist,
    resetChecklist,
  } = usePlanner();

  if (!drawerOpen) return null;

  const locations = FISHING_LOCATIONS.filter((l) => savedLocations.includes(l.slug));
  const species = SPECIES_LIST.filter((s) => savedSpecies.includes(s.slug));
  const gear = EQUIPMENT_ITEMS.filter((g) => savedGear.includes(g.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#061426]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Trip Planner and Saved Items"
      onClick={() => setDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#061426] px-5 py-4 text-white">
          <div>
            <h2 className="font-serif text-lg font-bold">Trip Planner &amp; Checklist</h2>
            <p className="text-xs text-[#E8DCC8]/80">Saved locally in your browser</p>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close planner"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* Safety & Legal Checklist */}
          <section>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                Pre-Departure Checklist
              </h3>
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#061426]"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>
            <ul className="space-y-2">
              {checklist.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleChecklist(item.id)}
                    className="flex w-full items-start gap-2.5 rounded-lg border border-slate-200 p-2.5 text-left text-xs transition-colors hover:bg-[#FAF7F2]"
                  >
                    {item.checked ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4D7B]" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span className={item.checked ? "line-through text-slate-400" : "text-slate-700"}>
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Saved Locations */}
          <section>
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              <MapPin className="h-3.5 w-3.5" /> Saved Destinations ({locations.length})
            </h3>
            {locations.length === 0 ? (
              <p className="rounded-lg bg-[#FAF7F2] p-3 text-xs text-slate-500">
                Bookmark destinations from the{" "}
                <Link href="/locations" onClick={() => setDrawerOpen(false)} className="font-semibold text-[#0E4D7B] underline">
                  Interactive Map
                </Link>
                .
              </p>
            ) : (
              <ul className="space-y-2">
                {locations.map((loc) => (
                  <li key={loc.slug} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs">
                    <Link href={`/locations/${loc.slug}`} onClick={() => setDrawerOpen(false)} className="font-semibold text-[#061426] hover:underline">
                      {loc.name}
                    </Link>
                    <button type="button" onClick={() => toggleLocation(loc.slug)} className="text-slate-400 hover:text-red-600">
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Saved Species */}
          <section>
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              <Fish className="h-3.5 w-3.5" /> Target Species ({species.length})
            </h3>
            {species.length === 0 ? (
              <p className="rounded-lg bg-[#FAF7F2] p-3 text-xs text-slate-500">
                Save target fish from the{" "}
                <Link href="/species" onClick={() => setDrawerOpen(false)} className="font-semibold text-[#0E4D7B] underline">
                  Species Encyclopedia
                </Link>
                .
              </p>
            ) : (
              <ul className="space-y-2">
                {species.map((sp) => (
                  <li key={sp.slug} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs">
                    <Link href={`/species/${sp.slug}`} onClick={() => setDrawerOpen(false)} className="font-semibold text-[#061426] hover:underline">
                      {sp.commonName}
                    </Link>
                    <button type="button" onClick={() => toggleSpecies(sp.slug)} className="text-slate-400 hover:text-red-600">
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Saved Gear */}
          <section>
            <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              <Wrench className="h-3.5 w-3.5" /> Gear Shortlist ({gear.length})
            </h3>
            {gear.length === 0 ? (
              <p className="rounded-lg bg-[#FAF7F2] p-3 text-xs text-slate-500">
                Shortlist tackle items in{" "}
                <Link href="/equipment" onClick={() => setDrawerOpen(false)} className="font-semibold text-[#0E4D7B] underline">
                  Equipment &amp; Gear
                </Link>
                .
              </p>
            ) : (
              <ul className="space-y-2">
                {gear.map((item) => (
                  <li key={item.id} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs">
                    <span className="font-medium text-[#061426]">{item.name}</span>
                    <button type="button" onClick={() => toggleGear(item.id)} className="text-slate-400 hover:text-red-600">
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
