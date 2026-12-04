"use client";

import React, { useEffect, useState } from "react";
import { getMoonPhase, type MoonPhaseInfo } from "@/lib/astronomy";

export function LunarBadge() {
  const [moon, setMoon] = useState<MoonPhaseInfo | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setMoon(getMoonPhase());
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  if (!moon) {
    return (
      <div className="rounded-xl border border-white/15 bg-[#0A223D]/80 p-4 backdrop-blur-md">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E8DCC8]">
          Astronomical Lunar Phase
        </div>
        <div className="mt-1 text-sm font-semibold text-white">Calculating live cycle...</div>
        <p className="mt-1 text-xs text-slate-300">29.53-day synodic ephemeris</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/15 bg-[#0A223D]/80 p-4 backdrop-blur-md">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E8DCC8]">
        Astronomical Lunar Phase
      </div>
      <div className="mt-1 text-sm font-semibold text-white">
        {moon.phaseName} ({moon.illumination}%)
      </div>
      <p className="mt-1 text-xs text-slate-300 line-clamp-1">{moon.fishingNote}</p>
    </div>
  );
}
