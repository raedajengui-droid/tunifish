import React from "react";
import Image from "next/image";

export function FishIllustration({
  accentColor,
  habitat,
  name,
  image,
  slug,
}: {
  accentColor: string;
  habitat: string;
  name: string;
  image?: string;
  slug?: string;
}) {
  const photoSrc = image || (slug ? `/images/species/${slug}.jpg` : "");

  return (
    <div
      className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200/80"
      style={{
        background: `linear-gradient(135deg, #061426 0%, ${accentColor} 100%)`,
      }}
    >
      {photoSrc ? (
        <Image
          src={photoSrc}
          alt={name}
          fill
          className="object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      ) : (
        <svg
          viewBox="0 0 260 110"
          className="h-24 w-48 drop-shadow-md"
          role="img"
          aria-label={`${name} anatomical silhouette`}
        >
          <polygon points="205,55 245,30 236,55 245,80" fill="#E8DCC8" opacity="0.9" />
          <path d="M90 32 Q 130 10, 168 35 Z" fill="#E8DCC8" opacity="0.75" />
          <path
            d="M25 55 C 60 22, 165 24, 210 55 C 165 86, 60 88, 25 55 Z"
            fill="#FFFFFF"
            opacity="0.95"
          />
          <circle cx="48" cy="49" r="5" fill="#061426" />
        </svg>
      )}
      <span className="absolute bottom-2.5 right-3 rounded-full bg-[#061426]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E8DCC8] backdrop-blur-sm">
        {habitat}
      </span>
    </div>
  );
}
