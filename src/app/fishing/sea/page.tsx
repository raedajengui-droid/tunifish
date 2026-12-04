import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Waves, ArrowRight, ShieldAlert } from "lucide-react";
import { SEA_TECHNIQUES } from "@/data/techniques";

export const metadata: Metadata = {
  title: "Sea Fishing Guide in Tunisia — 9 Marine Techniques",
  description:
    "Complete Mediterranean sea fishing guide for Tunisia: shore, rock, boat, deep-sea, surfcasting, spinning, jigging, bottom & night fishing.",
};

export default function SeaFishingPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
            <Waves className="h-4 w-4" /> Mediterranean Marine Angling
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Sea Fishing Guide in Tunisia
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-300">
            From northern limestone ledges in Tabarka and Bizerte to the shallow tidal flats of Kerkennah and Djerba, explore all 9 marine techniques with exact rod/reel specs, lines, baits, weather windows, and safety precautions.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-amber-300/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-100">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-300" />
            All marine anglers must observe Law No. 94-13, grouper/bluefin release rules, and APAL protected areas.{" "}
            <Link href="/regulations" className="font-semibold underline">
              Read Laws →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SEA_TECHNIQUES.map((tech) => (
            <Link
              key={tech.slug}
              href={`/fishing/sea/${tech.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0E4D7B]/50 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={tech.image}
                  alt={tech.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#061426]/85 px-2.5 py-1 text-[11px] font-semibold text-[#E8DCC8]">
                  {tech.difficulty}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-serif text-xl font-bold text-[#061426] group-hover:text-[#0E4D7B]">
                  {tech.name}
                </h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">{tech.subtitle}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#0E4D7B]">
                  <span>Full 9-Point Technical Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
