import React from "react";

export function TechnicalDiagram({
  type,
}: {
  type: "knots" | "casting" | "sea-reading" | "catch-release" | "none";
}) {
  if (type === "none") return null;

  if (type === "knots") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
          Technical Schematic · Braid-to-Leader &amp; Terminal Knots
        </div>
        <svg viewBox="0 0 680 200" className="w-full h-auto" role="img" aria-label="Palomar and FG knot schematic">
          <rect width="680" height="200" rx="12" fill="#061426" />
          {/* Palomar */}
          <text x="28" y="34" fill="#E8DCC8" fontSize="13" fontWeight="bold">1. PALOMAR KNOT (~95% Strength)</text>
          <circle cx="80" cy="105" r="22" fill="none" stroke="#E8DCC8" strokeWidth="4" />
          <path d="M80 83 L185 83 C210 83, 210 127, 185 127 L80 127" fill="none" stroke="#38BDF8" strokeWidth="3.5" />
          <path d="M135 73 C145 105, 145 105, 135 137" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="4 3" />
          <text x="28" y="168" fill="#94A3B8" fontSize="11">Pass doubled loop through hook eye, tie overhand, pass hook through loop, wet &amp; cinch.</text>

          {/* Divider */}
          <line x1="340" y1="20" x2="340" y2="180" stroke="#1E3A5F" strokeWidth="1.5" />

          {/* FG Knot */}
          <text x="368" y="34" fill="#E8DCC8" fontSize="13" fontWeight="bold">2. FG KNOT (Slim Guide Passage)</text>
          <line x1="375" y1="105" x2="640" y2="105" stroke="#E8DCC8" strokeWidth="5" strokeLinecap="round" />
          <path d="M410 95 L425 115 L440 95 L455 115 L470 95 L485 115 L500 95 L515 115 L530 95 L545 115" fill="none" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="565" cy="105" r="7" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          <circle cx="582" cy="105" r="7" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="368" y="168" fill="#94A3B8" fontSize="11">16–20 tensioned braid wraps over taut fluorocarbon + 4 half-hitches to lock.</text>
        </svg>
      </div>
    );
  }

  if (type === "casting") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
          Technical Schematic · Optimal 45° Surf &amp; Lure Release Arc
        </div>
        <svg viewBox="0 0 680 180" className="w-full h-auto" role="img" aria-label="45 degree casting trajectory diagram">
          <rect width="680" height="180" rx="12" fill="#061426" />
          <line x1="30" y1="145" x2="650" y2="145" stroke="#0E4D7B" strokeWidth="3" />
          <path d="M90 145 L125 85" stroke="#E8DCC8" strokeWidth="4" strokeLinecap="round" />
          <path d="M125 85 Q 340 5, 600 143" fill="none" stroke="#38BDF8" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="600" cy="143" r="5" fill="#F59E0B" />
          <text x="145" y="95" fill="#E8DCC8" fontSize="12" fontWeight="bold">45° Release</text>
          <text x="310" y="34" fill="#38BDF8" fontSize="12">Clean parabolic arc minimizes wind drag</text>
          <text x="535" y="165" fill="#94A3B8" fontSize="11">Target Trough Zone</text>
        </svg>
      </div>
    );
  }

  if (type === "sea-reading") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
          Technical Schematic · Reading Coastal Sandbars &amp; Feeding Troughs
        </div>
        <svg viewBox="0 0 680 190" className="w-full h-auto" role="img" aria-label="Beach sandbar and feeding trough cross-section">
          <rect width="680" height="190" rx="12" fill="#061426" />
          {/* Water */}
          <path d="M160 80 Q 250 70, 340 80 T 520 75 L 660 75 L 660 170 L 110 170 Z" fill="#0E4D7B" opacity="0.55" />
          {/* Seabed & Sandbar */}
          <path d="M20 75 L 130 120 Q 220 155, 310 135 Q 400 100, 470 110 Q 560 140, 660 155 L 660 175 L 20 175 Z" fill="#E8DCC8" />
          <text x="35" y="155" fill="#061426" fontSize="12" fontWeight="bold">Beach</text>
          <text x="210" y="110" fill="#FFFFFF" fontSize="12" fontWeight="bold">Inner Trough (Cast Here)</text>
          <text x="395" y="96" fill="#FDE68A" fontSize="12" fontWeight="bold">Sandbar (Breaking Surf)</text>
          <text x="530" y="120" fill="#FFFFFF" fontSize="12" fontWeight="bold">Outer Drop</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6">
      <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
        Conservation Protocol · Horizontal Support &amp; Rapid Release
      </div>
      <svg viewBox="0 0 680 150" className="w-full h-auto" role="img" aria-label="Horizontal fish support diagram">
        <rect width="680" height="150" rx="12" fill="#061426" />
        <text x="30" y="42" fill="#E8DCC8" fontSize="14" fontWeight="bold">1. Wet Hands &amp; Mat  →  2. Single/Circle Hook  →  3. Horizontal Belly Support  →  4. &lt; 20s Air Exposure</text>
        <path d="M140 95 C 210 65, 340 65, 420 95 C 340 120, 210 120, 140 95 Z" fill="#38BDF8" opacity="0.8" />
        <polygon points="415,95 450,75 450,115" fill="#38BDF8" opacity="0.8" />
        <text x="480" y="99" fill="#94A3B8" fontSize="12">Revive facing gentle current</text>
      </svg>
    </div>
  );
}
