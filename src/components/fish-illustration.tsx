import React from "react";

export function FishIllustration({
  accentColor,
  habitat,
  name,
}: {
  accentColor: string;
  habitat: string;
  name: string;
}) {
  return (
    <div
      className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/80"
      style={{
        background: `linear-gradient(135deg, #061426 0%, ${accentColor} 100%)`,
      }}
    >
      <svg
        viewBox="0 0 260 110"
        className="h-24 w-48 drop-shadow-md"
        role="img"
        aria-label={`${name} anatomical silhouette`}
      >
        {/* Tail fin */}
        <polygon points="205,55 245,30 236,55 245,80" fill="#E8DCC8" opacity="0.9" />
        {/* Dorsal fin */}
        <path d="M90 32 Q 130 10, 168 35 Z" fill="#E8DCC8" opacity="0.75" />
        {/* Body */}
        <path
          d="M25 55 C 60 22, 165 24, 210 55 C 165 86, 60 88, 25 55 Z"
          fill="#FFFFFF"
          opacity="0.95"
        />
        {/* Lateral line */}
        <path
          d="M65 50 Q 135 42, 195 55"
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          opacity="0.6"
        />
        {/* Gill plate */}
        <path
          d="M72 36 Q 82 55, 70 73"
          fill="none"
          stroke={accentColor}
          strokeWidth="2.5"
          opacity="0.75"
        />
        {/* Eye */}
        <circle cx="48" cy="49" r="5" fill="#061426" />
        <circle cx="46.5" cy="47.5" r="1.8" fill="#FFFFFF" />
      </svg>
      <span className="absolute bottom-2.5 right-3 rounded-full bg-black/35 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E8DCC8] backdrop-blur-sm">
        {habitat}
      </span>
    </div>
  );
}
