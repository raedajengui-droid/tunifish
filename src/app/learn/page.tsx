"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { LEARNING_ARTICLES, type LearningLevel } from "@/data/learning";

export default function LearnPage() {
  const [level, setLevel] = useState<LearningLevel | "All">("All");

  const filtered = useMemo(
    () =>
      LEARNING_ARTICLES.filter((a) => level === "All" || a.level === level),
    [level]
  );

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
            <BookOpen className="h-4 w-4" /> Education &amp; Stewardship
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Professional Tips &amp; Learning Center
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Structured guides across Beginner, Intermediate, and Advanced levels—covering knots, casting, bait preparation, reading sea conditions, rod selection, safety, and sustainable Posidonia stewardship.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                level === lvl
                  ? "bg-[#061426] text-[#E8DCC8]"
                  : "border border-slate-200 bg-[#FAF7F2] text-slate-700 hover:bg-[#F3ECDF]"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art) => (
            <Link
              key={art.slug}
              href={`/learn/${art.slug}`}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0E4D7B]/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-[#0E4D7B]/10 px-2.5 py-0.5 font-semibold text-[#0E4D7B]">
                  {art.level}
                </span>
                <span className="text-slate-500">{art.readTime}</span>
              </div>
              <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {art.category}
              </div>
              <h2 className="mt-1 font-serif text-xl font-bold text-[#061426] group-hover:text-[#0E4D7B]">
                {art.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{art.summary}</p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#0E4D7B]">
                <span>Read Lesson</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
