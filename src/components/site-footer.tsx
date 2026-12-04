"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Anchor, ExternalLink, AlertTriangle, CheckCircle2, X } from "lucide-react";
import { LAST_REGULATORY_AUDIT } from "@/data/regulations";

export function SiteFooter() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="border-t border-white/10 bg-[#061426] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E4D7B] text-[#E8DCC8]">
                <Anchor className="h-5 w-5" />
              </span>
              <div>
                <div className="font-serif text-lg font-bold text-white">TUNIFISH</div>
                <div className="text-[11px] uppercase tracking-widest text-[#E8DCC8]/80">
                  Discover. Explore. Fish Responsibly.
                </div>
              </div>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              An independent English-language knowledge platform for marine fishing, freshwater angling, underwater hunting, and legal outdoor stewardship in Tunisia.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E8DCC8]/30 bg-white/5 px-3 py-2 text-xs font-medium text-[#E8DCC8] transition-colors hover:bg-white/10"
            >
              Submit a Legal Correction / Source Update
            </button>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">
              Fishing &amp; Destinations
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/fishing/sea" className="hover:text-[#E8DCC8]">Sea Fishing Guide (9 Techniques)</Link></li>
              <li><Link href="/fishing/freshwater" className="hover:text-[#E8DCC8]">Land &amp; Freshwater Fishing</Link></li>
              <li><Link href="/locations" className="hover:text-[#E8DCC8]">Interactive Tunisia Map</Link></li>
              <li><Link href="/conditions" className="hover:text-[#E8DCC8]">Live Weather &amp; Sea Conditions</Link></li>
              <li><Link href="/calendar" className="hover:text-[#E8DCC8]">Seasonal Calendar</Link></li>
            </ul>
          </div>

          {/* Knowledge */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">
              Encyclopedia &amp; Gear
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/species" className="hover:text-[#E8DCC8]">Fish Species Encyclopedia</Link></li>
              <li><Link href="/equipment" className="hover:text-[#E8DCC8]">Equipment &amp; Gear Catalog</Link></li>
              <li><Link href="/regulations" className="hover:text-[#E8DCC8]">Fishing &amp; Hunting Laws</Link></li>
              <li><Link href="/learn" className="hover:text-[#E8DCC8]">Learning Center</Link></li>
            </ul>
          </div>

          {/* Official Tunisian Authorities */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white">
              Official Tunisian Authorities
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://www.agriculture.tn/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#E8DCC8]">
                  MARHP / DGPA / DGF <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://www.apal.nat.tn/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#E8DCC8]">
                  APAL (Marine Protected Areas) <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://www.instm.agrinet.tn/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#E8DCC8]">
                  INSTM (Marine Sciences) <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://www.iccat.int/en/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#E8DCC8]">
                  ICCAT (Bluefin Tuna Rules) <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Bar */}
        <div className="mt-12 rounded-xl border border-amber-400/20 bg-white/5 p-4 text-xs text-slate-300">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <p className="leading-relaxed">
              <strong className="text-white">Educational &amp; Legal Verification Disclaimer:</strong> TUNIFISH is an independent educational guide, not an official government portal. Regulations, closed seasons, and dam permits are subject to ministerial updates in the Official Gazette (JORT) and regional CRDA / Maritime Guard directives. Items marked{" "}
              <span className="rounded bg-amber-400/20 px-1.5 py-0.5 font-mono text-[10px] text-amber-200">
                Verification Required
              </span>{" "}
              must be confirmed locally before departure. Last regulatory audit: <span className="font-mono text-[#E8DCC8]">{LAST_REGULATORY_AUDIT}</span>.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; 2026 TUNIFISH — Tunisia Fishing &amp; Outdoor Guide.</p>
          <p>Weather &amp; Marine Telemetry powered by Open-Meteo · Map tiles by OpenStreetMap.</p>
        </div>
      </div>

      {/* Legal Correction Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061426]/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Submit a Legal Correction"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-serif text-lg font-bold text-[#061426]">
                Submit a Legal Correction or JORT Reference
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <p className="mt-3 text-sm font-semibold text-[#061426]">
                  Correction Draft Logged Locally
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Thank you for helping keep Tunisia&rsquo;s fishing and hunting citations accurate. Please ensure any update references an official MARHP, DGPA, DGF, APAL, or JORT source.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-5 rounded-lg bg-[#061426] px-4 py-2 text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-4 space-y-3 text-xs"
              >
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Regulation / Species / Location
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g., Octopus biological rest 2026–2027 or Sidi Salem CRDA"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-[#0E4D7B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Official JORT / MARHP / APAL Source URL
                  </label>
                  <input
                    required
                    type="url"
                    placeholder="https://www.agriculture.tn/..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-[#0E4D7B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    Summary of Official Change
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Provide decree number, publication date, and updated rule..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-[#0E4D7B] focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0E4D7B] px-4 py-2 font-semibold text-white hover:bg-[#061426]"
                  >
                    Submit Reference
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
