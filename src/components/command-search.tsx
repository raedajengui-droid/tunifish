"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { SPECIES_LIST } from "@/data/species";
import { FISHING_LOCATIONS } from "@/data/locations";
import { SEA_TECHNIQUES, FRESHWATER_DISCIPLINES } from "@/data/techniques";
import { EQUIPMENT_ITEMS } from "@/data/equipment";
import { REGULATION_RULES } from "@/data/regulations";
import { LEARNING_ARTICLES } from "@/data/learning";

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  href: string;
}

export function CommandSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const allItems = useMemo<SearchResult[]>(() => {
    return [
      ...SPECIES_LIST.map((s) => ({
        id: `sp-${s.slug}`,
        title: s.commonName,
        subtitle: `${s.scientificName} · ${s.habitat}`,
        category: "Species",
        href: `/species/${s.slug}`,
      })),
      ...FISHING_LOCATIONS.map((l) => ({
        id: `loc-${l.slug}`,
        title: l.name,
        subtitle: `${l.governorate} · ${l.category}`,
        category: "Location",
        href: `/locations/${l.slug}`,
      })),
      ...SEA_TECHNIQUES.map((t) => ({
        id: `sea-${t.slug}`,
        title: t.name,
        subtitle: t.subtitle,
        category: "Sea Fishing",
        href: `/fishing/sea/${t.slug}`,
      })),
      ...FRESHWATER_DISCIPLINES.map((f) => ({
        id: `fw-${f.slug}`,
        title: f.name,
        subtitle: f.subtitle,
        category: "Freshwater",
        href: `/fishing/freshwater/${f.slug}`,
      })),
      ...EQUIPMENT_ITEMS.map((e) => ({
        id: `eq-${e.id}`,
        title: e.name,
        subtitle: `${e.category} · ${e.level}`,
        category: "Equipment",
        href: `/equipment?category=${encodeURIComponent(e.category)}`,
      })),
      ...REGULATION_RULES.map((r) => ({
        id: `reg-${r.id}`,
        title: r.title,
        subtitle: `${r.category} · ${r.verificationStatus}`,
        category: "Laws & Hunting",
        href: `/regulations#${r.id}`,
      })),
      ...LEARNING_ARTICLES.map((a) => ({
        id: `lrn-${a.slug}`,
        title: a.title,
        subtitle: `${a.level} · ${a.category}`,
        category: "Learning Center",
        href: `/learn/${a.slug}`,
      })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [allItems, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#061426]/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global platform search"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-5 w-5 text-[#0E4D7B]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search species, Tunisia locations, gear, laws, or knots..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              No matching results for &ldquo;{query}&rdquo;. Try &ldquo;sea bass&rdquo;, &ldquo;Bizerte&rdquo;, or &ldquo;spearfishing&rdquo;.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      router.push(item.href);
                      onClose();
                      setQuery("");
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[#FAF7F2]"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#0E4D7B]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0E4D7B]">
                          {item.category}
                        </span>
                        <span className="text-sm font-semibold text-[#061426]">{item.title}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
