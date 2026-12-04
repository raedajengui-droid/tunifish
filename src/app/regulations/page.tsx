"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Scale, ExternalLink, AlertTriangle, CheckCircle2, SlidersHorizontal } from "lucide-react";
import { LAST_REGULATORY_AUDIT } from "@/data/regulations";
import { VerificationBadge } from "@/components/verification-badge";
import { useSiteConfig } from "@/components/site-config-provider";

export default function RegulationsPage() {
  const { config } = useSiteConfig();
  const { rules, minimumSizes, citations } = config.regulations;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(rules.map((r) => r.category)))],
    [rules]
  );

  const visibleRules = useMemo(
    () =>
      rules.filter(
        (r) => selectedCategory === "All" || r.category === selectedCategory
      ),
    [rules, selectedCategory]
  );

  return (
    <div className="bg-white">
      <section className="py-14 text-white" style={{ backgroundColor: "var(--navy-950)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
              <Scale className="h-4 w-4" /> Official Legal Reference · Audited {LAST_REGULATORY_AUDIT}
            </div>
            <Link
              href="/admin?tab=laws"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#E8DCC8] hover:bg-white/20"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Update Laws &amp; Regulations
            </Link>
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Tunisian Fishing &amp; Hunting Laws
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Verified regulatory guidance covering recreational vs. commercial fishing, licenses, marine protected areas, minimum legal sizes, freshwater reservoirs, underwater hunting (spearfishing), and terrestrial &amp; wetland hunting.
          </p>
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-300/30 bg-amber-500/10 p-4 text-xs text-amber-100 max-w-3xl">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <p>
              <strong>Strict Verification Policy:</strong> Every rule below cites its official source and verification date. Any specific threshold, decree update, or regional permit not publicly confirmed in current online JORT texts is explicitly marked{" "}
              <span className="rounded bg-amber-400/20 px-1.5 py-0.5 font-semibold">Verification Required</span>{" "}
              rather than invented.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-[#061426] text-[#E8DCC8]"
                  : "border border-slate-200 bg-[#FAF7F2] text-slate-700 hover:bg-[#F3ECDF]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Rules List */}
        <section className="grid gap-6 md:grid-cols-2">
          {visibleRules.map((rule) => {
            const citation = citations.find((c) => c.id === rule.citationId);
            return (
              <article
                id={rule.id}
                key={rule.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#0E4D7B]/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0E4D7B]">
                    {rule.category}
                  </span>
                  <VerificationBadge status={rule.verificationStatus} />
                </div>

                <h2 className="mt-3 font-serif text-xl font-bold text-[#061426]">{rule.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{rule.summary}</p>

                <ul className="mt-4 flex-1 space-y-2 text-xs leading-relaxed text-slate-700">
                  {rule.keyRules.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E4D7B]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {rule.verificationNote && (
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                    <strong>Verification Note:</strong> {rule.verificationNote}
                  </div>
                )}

                {citation && (
                  <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                    <div>
                      <strong>Source:</strong> {citation.title}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono">
                        Published: {citation.publicationDate} · Verified: {citation.lastVerified}
                      </span>
                      <a
                        href={citation.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#0E4D7B] hover:underline"
                      >
                        Official Portal <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </section>

        {/* Minimum Legal Sizes Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-[#061426] px-6 py-4 text-white">
            <h2 className="font-serif text-2xl font-bold">
              Minimum Legal Sizes &amp; Protected Species Table
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Verified Tunisian thresholds alongside items requiring regional DGPA/CRDA confirmation.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] uppercase text-slate-600">
                <tr>
                  <th className="px-5 py-3 font-semibold">Species</th>
                  <th className="px-5 py-3 font-semibold">Minimum Size / Rule</th>
                  <th className="px-5 py-3 font-semibold">Scope</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {minimumSizes.map((row) => (
                  <tr key={row.species} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-[#061426]">{row.species}</div>
                      <div className="font-mono text-[11px] italic text-slate-500">
                        {row.scientificName}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-[#061426]">
                      {row.minimumLimit}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{row.appliesTo}</td>
                    <td className="px-5 py-3.5">
                      <VerificationBadge status={row.status} />
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 max-w-sm">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Official Sources Index */}
        <section className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6">
          <h2 className="font-serif text-2xl font-bold text-[#061426]">
            Official Sources &amp; Citation Registry
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {citations.map((cit) => (
              <div key={cit.id} className="rounded-xl border border-[#E5D8C2] bg-white p-4 text-xs">
                <div className="font-semibold text-[#061426]">{cit.title}</div>
                <div className="mt-1 text-slate-600">{cit.authority}</div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
                  <span>Pub: {cit.publicationDate} · Verified: {cit.lastVerified}</span>
                  <a
                    href={cit.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-sans font-semibold text-[#0E4D7B] hover:underline"
                  >
                    Visit Source <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
