"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Wrench, Bookmark, Check, X, Table } from "lucide-react";
import {
  EQUIPMENT_CATEGORIES,
  EQUIPMENT_ITEMS,
  type EquipmentCategory,
  type EquipmentItem,
} from "@/data/equipment";
import { usePlanner } from "@/components/planner-provider";

export default function EquipmentPage() {
  const [selectedCategory, setSelectedCategory] = useState<EquipmentCategory | "All">("All");
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<EquipmentItem | null>(null);
  const { savedGear, toggleGear } = usePlanner();

  const filtered = useMemo(() => {
    return EQUIPMENT_ITEMS.filter(
      (item) =>
        (selectedCategory === "All" || item.category === selectedCategory) &&
        (selectedLevel === "All" || item.level === selectedLevel)
    );
  }, [selectedCategory, selectedLevel]);

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
            <Wrench className="h-4 w-4" /> 11 Categories · Technical Specification Guide
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Fishing Equipment &amp; Gear Catalog
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Non-commercial technical reference across 33 items in 11 categories—covering purpose, skill level, pros &amp; cons, maintenance, and side-by-side comparison tables. No fabricated retail prices.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8 space-y-4 rounded-2xl border border-slate-200 bg-[#FAF7F2] p-5">
          <div>
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Category ({EQUIPMENT_CATEGORIES.length})
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === "All"
                    ? "bg-[#061426] text-[#E8DCC8]"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                All Categories ({EQUIPMENT_ITEMS.length})
              </button>
              {EQUIPMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#061426] text-[#E8DCC8]"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E5D8C2]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B] mr-2">
              Skill Level:
            </span>
            {["All", "Beginner", "Intermediate", "Professional"].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`rounded-md px-3 py-1 text-xs font-semibold ${
                  selectedLevel === lvl
                    ? "bg-[#0E4D7B] text-white"
                    : "bg-white text-slate-700 border border-slate-200"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mb-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-200 bg-[#061426] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
            <Table className="h-4 w-4" /> Technical Comparison Table ({filtered.length} items)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] text-slate-600 uppercase">
                <tr>
                  <th className="px-4 py-3 font-semibold">Item</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Level</th>
                  <th className="px-4 py-3 font-semibold">Recommended Use</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-[#061426]">{item.name}</td>
                    <td className="px-4 py-3 text-slate-600">{item.category}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-[#0E4D7B]/10 px-2.5 py-0.5 font-semibold text-[#0E4D7B]">
                        {item.level}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 max-w-xs">{item.recommendedUse}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setActiveItem(item)}
                        className="font-semibold text-[#0E4D7B] hover:underline"
                      >
                        Full Specs →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const isSaved = savedGear.includes(item.id);
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#061426]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E8DCC8]">
                    {item.category}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#061426]">
                    {item.level}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-serif text-lg font-bold text-[#061426]">{item.name}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.description}</p>

                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-[#FAF7F2] p-3 text-[11px]">
                    {Object.entries(item.specs).map(([k, v]) => (
                      <div key={k}>
                        <span className="font-semibold text-slate-500">{k}:</span>{" "}
                        <span className="font-medium text-[#061426]">{v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="rounded-lg bg-[#061426] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0E4D7B]"
                    >
                      Pros, Cons &amp; Care
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleGear(item.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        isSaved
                          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {isSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                      {isSaved ? "Shortlisted" : "Shortlist"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Detail Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061426]/70 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                  {activeItem.category} · {activeItem.level}
                </span>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[#061426]">
                  {activeItem.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-slate-700">
              <p>{activeItem.description}</p>
              <div className="rounded-xl bg-[#FAF7F2] p-4">
                <p><strong>Purpose:</strong> {activeItem.purpose}</p>
                <p className="mt-1"><strong>Recommended Use:</strong> {activeItem.recommendedUse}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">Advantages</h3>
                  <ul className="mt-2 space-y-1 text-xs">
                    {activeItem.advantages.map((a) => <li key={a}>+ {a}</li>)}
                  </ul>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">Disadvantages</h3>
                  <ul className="mt-2 space-y-1 text-xs">
                    {activeItem.disadvantages.map((d) => <li key={d}>– {d}</li>)}
                  </ul>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">Maintenance Tips</h3>
                <ul className="mt-2 space-y-1 text-xs">
                  {activeItem.maintenanceTips.map((m) => <li key={m}>• {m}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
