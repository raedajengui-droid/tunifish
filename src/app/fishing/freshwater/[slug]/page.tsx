import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MapPin, Calendar, ShieldCheck } from "lucide-react";
import { FRESHWATER_DISCIPLINES } from "@/data/techniques";

export async function generateStaticParams() {
  return FRESHWATER_DISCIPLINES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = FRESHWATER_DISCIPLINES.find((f) => f.slug === slug);
  if (!item) return { title: "Freshwater Guide Not Found" };
  return {
    title: `${item.name} — Tunisia Freshwater Fishing`,
    description: item.subtitle,
  };
}

export default async function FreshwaterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = FRESHWATER_DISCIPLINES.find((f) => f.slug === slug);
  if (!item) notFound();

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/fishing/freshwater"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8DCC8] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Freshwater Fishing
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-bold sm:text-5xl">{item.name}</h1>
          <p className="mt-3 text-base text-slate-300">{item.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-slate-200 sm:h-96">
          <Image src={item.image} alt={item.name} fill className="object-cover" />
        </div>

        <section className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[#061426]">Overview</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{item.overview}</p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">Core Techniques</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {item.techniques.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#0E4D7B]" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">Recommended Equipment &amp; Bait</h3>
            <p className="mt-2 text-sm text-slate-700"><strong>Equipment:</strong> {item.recommendedEquipment}</p>
            <p className="mt-2 text-sm text-slate-700"><strong>Bait &amp; Lures:</strong> {item.baitAndLures}</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-[#061426] p-6 text-white">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
              <MapPin className="h-4 w-4" /> Documented Tunisian Locations
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-200">
              {item.tunisianLocations.map((loc) => (
                <li key={loc}>• {loc} (CRDA check required)</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-[#0E4D7B] p-6 text-white">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
              <Calendar className="h-4 w-4" /> Best Seasons
            </h3>
            <p className="mt-3 text-sm text-slate-100">{item.bestSeasons}</p>
          </div>
        </div>

        <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-emerald-950">
            <ShieldCheck className="h-5 w-5 text-emerald-700" /> Responsible Freshwater Practices
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-emerald-950">
            {item.responsiblePractices.map((p) => (
              <li key={p}>• {p}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
