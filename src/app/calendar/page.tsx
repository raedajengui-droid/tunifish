"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, AlertTriangle, XCircle, Compass } from "lucide-react";
import {
  CALENDAR_ENTRIES,
  CALENDAR_TRACKS,
  MONTHS,
  type CalendarTrack,
} from "@/data/calendar";
import { VerificationBadge } from "@/components/verification-badge";

export default function CalendarPage() {
  const [selectedMonth, setSelectedMonth] = useState<number>(11);
  const [selectedTrack, setSelectedTrack] = useState<CalendarTrack | "All">("All");

  const entries = useMemo(() => {
    return CALENDAR_ENTRIES.filter(
      (e) =>
        e.monthIndex === selectedMonth &&
        (selectedTrack === "All" || e.track === selectedTrack)
    );
  }, [selectedMonth, selectedTrack]);

  const statusStyle = (status: string) => {
    if (status.startsWith("Permitted"))
      return "bg-emerald-50 text-emerald-800 ring-emerald-200";
    if (status.startsWith("Restricted"))
      return "bg-amber-50 text-amber-900 ring-amber-300";
    if (status.startsWith("Closed"))
      return "bg-red-50 text-red-800 ring-red-200";
    return "bg-amber-50 text-amber-900 ring-amber-300";
  };

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
            <Calendar className="h-4 w-4" /> Ecological vs. Legal Windows
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Tunisian Fishing &amp; Outdoor Calendar
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Select a month and discipline to compare ecological peak seasons against verified Tunisian legal opening and closing windows.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Month Selector */}
        <div className="mb-6">
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
            1. Select Month
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12">
            {MONTHS.map((m, idx) => (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMonth(idx)}
                className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors ${
                  selectedMonth === idx
                    ? "bg-[#061426] text-[#E8DCC8] shadow-sm"
                    : "border border-slate-200 bg-[#FAF7F2] text-slate-700 hover:bg-[#F3ECDF]"
                }`}
              >
                {m.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        {/* Track Filter */}
        <div className="mb-10">
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
            2. Filter Activity Track
          </div>
          <div className="flex flex-wrap gap-2">
            {(["All", ...CALENDAR_TRACKS] as const).map((track) => (
              <button
                key={track}
                type="button"
                onClick={() => setSelectedTrack(track)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  selectedTrack === track
                    ? "bg-[#0E4D7B] text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        {/* Entries */}
        <div className="space-y-6">
          {entries.map((entry) => (
            <article
              key={`${entry.monthName}-${entry.track}`}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#FAF7F2] px-6 py-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                    {entry.monthName}
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#061426]">{entry.track}</h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusStyle(
                      entry.legalStatus
                    )}`}
                  >
                    {entry.legalStatus.startsWith("Permitted") ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : entry.legalStatus.startsWith("Closed") ? (
                      <XCircle className="h-3.5 w-3.5" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5" />
                    )}
                    {entry.legalStatus}
                  </span>
                  <VerificationBadge status={entry.verificationStatus} />
                </div>
              </div>

              <div className="grid gap-6 p-6 md:grid-cols-2">
                {/* Ecological Column */}
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                    <Compass className="h-3.5 w-3.5" /> Ecological Activity &amp; Conditions
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {entry.ecologicalSummary}
                  </p>
                  <div className="mt-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Target Species
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {entry.targetSpecies.map((sp) => (
                        <span
                          key={sp}
                          className="rounded-md bg-[#FAF7F2] px-2.5 py-1 text-xs font-medium text-[#061426] ring-1 ring-[#E5D8C2]"
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 text-xs text-slate-600">
                    <strong>Recommended Conditions:</strong> {entry.recommendedConditions}
                  </div>
                </div>

                {/* Legal Column */}
                <div className="rounded-xl border border-slate-200 bg-[#061426] p-5 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
                    Legal Status &amp; Official Restrictions
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {entry.legalWindowNote}
                  </p>
                  <div className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-400">
                    <strong>Reference:</strong> {entry.citationTitle}
                  </div>
                  <Link
                    href="/regulations"
                    className="mt-3 inline-block text-xs font-semibold text-[#E8DCC8] hover:underline"
                  >
                    Inspect Full Legal Citations →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
