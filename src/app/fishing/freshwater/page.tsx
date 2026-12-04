import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Trees, ArrowRight, AlertCircle } from "lucide-react";
import { FRESHWATER_DISCIPLINES } from "@/data/techniques";

export const metadata: Metadata = {
  title: "Land & Freshwater Fishing in Tunisia",
  description:
    "Guide to Tunisian river, lake, reservoir, carp, and predator fishing with CRDA permit verification notices and responsible practices.",
};

export default function FreshwaterPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
            <Trees className="h-4 w-4" /> Inland Rivers, Lakes &amp; Reservoirs
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Land &amp; Freshwater Fishing in Tunisia
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-300">
            Explore Tunisia&rsquo;s northern and central freshwater fisheries—carp, zander, largemouth black bass, and native Maghreb barbel—across Sidi Salem, Oued Medjerda, Bir M&rsquo;cherga, Sidi El Barrak, and Nebhana.
          </p>
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-300/30 bg-amber-500/15 p-4 text-xs text-amber-100 max-w-3xl">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <div>
              <strong>CRDA Permit Notice (Order of 20 Sept 1994):</strong> Reservoir access is regulated regionally by the CRDA (Arrondissement de la Pêche et de l&rsquo;Aquaculture). Always verify local dam authorization before fishing, and never fish inside protected wetlands like <strong>Ichkeul National Park</strong>.
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FRESHWATER_DISCIPLINES.map((item) => (
            <Link
              key={item.slug}
              href={`/fishing/freshwater/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0E4D7B]/50 hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#061426]/85 px-2.5 py-1 text-[11px] font-semibold text-[#E8DCC8]">
                  {item.difficulty}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-serif text-xl font-bold text-[#061426] group-hover:text-[#0E4D7B]">
                  {item.name}
                </h2>
                <p className="mt-2 flex-1 text-sm text-slate-600">{item.subtitle}</p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#0E4D7B]">
                  <span>View Tactics &amp; Locations</span>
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
