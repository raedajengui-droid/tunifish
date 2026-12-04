"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Anchor,
  ArrowRight,
  Calendar,
  Compass,
  Fish,
  MapPin,
  Scale,
  ShieldAlert,
  Waves,
  Wrench,
  BookOpen,
} from "lucide-react";
import { FISHING_LOCATIONS } from "@/data/locations";
import { LEARNING_ARTICLES } from "@/data/learning";
import { LAST_REGULATORY_AUDIT } from "@/data/regulations";
import { LunarBadge } from "@/components/lunar-badge";
import { useSiteConfig } from "@/components/site-config-provider";

export default function HomePage() {
  const { config } = useSiteConfig();
  const { homepage } = config;
  const featuredDestinations = FISHING_LOCATIONS.filter((l) =>
    ["bizerte", "tabarka", "cap-bon", "kerkennah", "djerba", "sidi-salem-reservoir"].includes(l.slug)
  );
  const featuredArticles = LEARNING_ARTICLES.slice(0, 3);

  const isVisible = (id: "hero" | "pillars" | "destinations" | "editorial") =>
    homepage.sections.find((s) => s.id === id)?.visible ?? true;

  return (
    <div>
      {homepage.sections.map((sec) => {
        if (!sec.visible || !isVisible(sec.id)) return null;

        if (sec.id === "hero") {
          return (
            <section
              key="hero"
              className="relative overflow-hidden text-white"
              style={{ backgroundColor: "var(--navy-950)" }}
            >
              <div className="absolute inset-0">
                <Image
                  src={homepage.heroImage || "/images/hero-mediterranean.jpg"}
                  alt="Angler surfcasting at sunrise along Tunisia's Mediterranean limestone coast"
                  fill
                  priority
                  className="object-cover object-center opacity-50"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, var(--navy-950), color-mix(in srgb, var(--navy-950) 65%, transparent), color-mix(in srgb, var(--navy-950) 40%, transparent))",
                  }}
                />
              </div>

              <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
                <div className="max-w-3xl">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8DCC8]/30 bg-[#061426]/70 px-3.5 py-1 text-xs font-medium text-[#E8DCC8] backdrop-blur-sm">
                    <Compass className="h-3.5 w-3.5" />
                    {homepage.heroBadge}
                  </div>

                  <h1 className="font-serif text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                    {homepage.heroTitle}
                  </h1>
                  <p className="mt-3 font-serif text-xl italic text-[#E8DCC8] sm:text-2xl">
                    &ldquo;{homepage.heroTagline}&rdquo;
                  </p>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                    {homepage.heroDescription}
                  </p>

                  {/* Primary Action Buttons */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/fishing/sea"
                      className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
                      style={{ backgroundColor: "var(--ocean-700)" }}
                    >
                      <Waves className="h-4 w-4 text-[#E8DCC8]" />
                      Explore Fishing
                    </Link>
                    <Link
                      href="/calendar"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      <Calendar className="h-4 w-4 text-[#E8DCC8]" />
                      Fishing Seasons
                    </Link>
                    <Link
                      href="/equipment"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      <Wrench className="h-4 w-4 text-[#E8DCC8]" />
                      Equipment
                    </Link>
                    <Link
                      href="/regulations"
                      className="inline-flex items-center gap-2 rounded-lg border border-amber-300/40 bg-amber-500/15 px-5 py-3 text-sm font-semibold text-[#E8DCC8] backdrop-blur-sm transition-colors hover:bg-amber-500/25"
                    >
                      <Scale className="h-4 w-4" />
                      Regulations
                    </Link>
                    <Link
                      href="/learn"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                    >
                      <BookOpen className="h-4 w-4 text-[#E8DCC8]" />
                      Guides
                    </Link>
                  </div>
                </div>

                {/* Quick Telemetry & Compliance Strip */}
                <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Link
                    href="/conditions"
                    className="rounded-xl border border-white/15 bg-[#0A223D]/80 p-4 backdrop-blur-md transition-colors hover:border-[#E8DCC8]/50"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E8DCC8]">
                      Live Marine Telemetry
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">10 Coastal &amp; Inland Hubs</span>
                      <ArrowRight className="h-4 w-4 text-[#E8DCC8]" />
                    </div>
                    <p className="mt-1 text-xs text-slate-300">Open-Meteo waves, wind, SST &amp; forecast</p>
                  </Link>

                  <LunarBadge />

                  <Link
                    href="/locations"
                    className="rounded-xl border border-white/15 bg-[#0A223D]/80 p-4 backdrop-blur-md transition-colors hover:border-[#E8DCC8]/50"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E8DCC8]">
                      Interactive Map
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">Coast, Dams &amp; MPAs</span>
                      <MapPin className="h-4 w-4 text-[#E8DCC8]" />
                    </div>
                    <p className="mt-1 text-xs text-slate-300">Includes No-Fishing APAL reserve warnings</p>
                  </Link>

                  <Link
                    href="/regulations"
                    className="rounded-xl border border-white/15 bg-[#0A223D]/80 p-4 backdrop-blur-md transition-colors hover:border-[#E8DCC8]/50"
                  >
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E8DCC8]">
                      Verified Legal Audit
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">MARHP · DGPA · DGF · APAL</span>
                      <ShieldAlert className="h-4 w-4 text-amber-300" />
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-300">Audited {LAST_REGULATORY_AUDIT}</p>
                  </Link>
                </div>
              </div>
            </section>
          );
        }

        if (sec.id === "pillars") {
          return (
            <section
              key="pillars"
              className="py-16"
              style={{ backgroundColor: "var(--sand-50)" }}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#0E4D7B]">
                      {homepage.pillarsEyebrow}
                    </span>
                    <h2 className="mt-1 font-serif text-3xl font-bold text-[#061426]">
                      {homepage.pillarsTitle}
                    </h2>
                  </div>
                  <Link
                    href="/species"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4D7B] hover:text-[#061426]"
                  >
                    Browse {config.species.length} Fish Species <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  <Link
                    href="/fishing/sea"
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src="/images/sea-fishing-boat.jpg"
                        alt="Offshore boat fishing in Tunisia"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                        <Anchor className="h-3.5 w-3.5" /> 9 Marine Techniques
                      </div>
                      <h3 className="mt-2 font-serif text-xl font-bold text-[#061426]">
                        Sea Fishing Guide
                      </h3>
                      <p className="mt-2 text-sm text-slate-600">
                        Shore, rock, boat, deep-sea, surfcasting, spinning, jigging, bottom &amp; night fishing—complete with gear, baits, and safety.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/fishing/freshwater"
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src="/images/freshwater-reservoir.jpg"
                        alt="Tunisian northern freshwater reservoir"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                        <Fish className="h-3.5 w-3.5" /> 6 Inland Disciplines
                      </div>
                      <h3 className="mt-2 font-serif text-xl font-bold text-[#061426]">
                        Land &amp; Freshwater
                      </h3>
                      <p className="mt-2 text-sm text-slate-600">
                        River, lake, reservoir, carp, and predator tactics across Sidi Salem, Bir M&rsquo;cherga &amp; Oued Medjerda with CRDA permit guidance.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/equipment"
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src="/images/gear-tackle-flatlay.jpg"
                        alt="Saltwater and freshwater fishing tackle"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                        <Wrench className="h-3.5 w-3.5" /> {config.equipmentCategories.length} Gear Categories
                      </div>
                      <h3 className="mt-2 font-serif text-xl font-bold text-[#061426]">
                        Equipment &amp; Tackle
                      </h3>
                      <p className="mt-2 text-sm text-slate-600">
                        {config.equipmentItems.length} technical profiles covering rods, reels, lines, hooks, lures, natural baits, safety gear &amp; marine electronics with comparison tables.
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </section>
          );
        }

        if (sec.id === "destinations") {
          return (
            <section key="destinations" className="py-16">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#0E4D7B]">
                      {homepage.destinationsEyebrow}
                    </span>
                    <h2 className="mt-1 font-serif text-3xl font-bold text-[#061426]">
                      {homepage.destinationsTitle}
                    </h2>
                  </div>
                  <Link
                    href="/locations"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E4D7B] hover:text-[#061426]"
                  >
                    Open Interactive Tunisia Map <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {featuredDestinations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-[#0E4D7B]/40 hover:shadow-md"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <Image
                          src={loc.image}
                          alt={loc.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-[#061426]/85 px-2.5 py-1 text-[11px] font-semibold text-[#E8DCC8] backdrop-blur-sm">
                          {loc.category} · {loc.governorate}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-serif text-lg font-bold text-[#061426] group-hover:text-[#0E4D7B]">
                          {loc.name}
                        </h3>
                        <p className="mt-1.5 flex-1 text-sm text-slate-600">{loc.tagline}</p>
                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                          <span>{loc.bestMonths}</span>
                          <span className="font-semibold text-[#0E4D7B]">View Spot →</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key="editorial"
            className="border-t border-slate-200 py-16 text-white"
            style={{ backgroundColor: "var(--navy-950)" }}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
                    {homepage.editorialEyebrow}
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-bold text-white">
                    {homepage.editorialTitle}
                  </h2>
                </div>
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8DCC8] hover:text-white"
                >
                  All 9 Educational Articles <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {featuredArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/learn/${art.slug}`}
                    className="flex flex-col rounded-2xl border border-white/10 bg-[#0A223D] p-6 transition-colors hover:border-[#E8DCC8]/40"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-full bg-[#0E4D7B] px-2.5 py-0.5 font-semibold text-[#E8DCC8]">
                        {art.level}
                      </span>
                      <span className="text-slate-400">{art.readTime}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-bold text-white">{art.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{art.summary}</p>
                    <div className="mt-5 text-xs font-semibold text-[#E8DCC8]">Read Guide →</div>
                  </Link>
                ))}
              </div>

              {/* Verified Official Seasonal Notice Banner */}
              <div className="mt-10 rounded-2xl border border-[#E8DCC8]/25 bg-white/5 p-6">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <span className="inline-block rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                      VERIFIED OFFICIAL NOTICE · {LAST_REGULATORY_AUDIT}
                    </span>
                    <h3 className="mt-2 font-serif text-lg font-bold text-white">
                      {homepage.noticeTitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">{homepage.noticeBody}</p>
                  </div>
                  <Link
                    href="/regulations"
                    className="shrink-0 rounded-lg bg-[#E8DCC8] px-5 py-2.5 text-sm font-bold text-[#061426] transition-colors hover:bg-white"
                  >
                    Inspect Legal Rules
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
