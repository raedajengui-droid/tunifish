import Link from "next/link";
import { Compass, Anchor } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#FAF7F2] px-4 py-20">
      <div className="max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#061426] text-[#E8DCC8] shadow-lg">
          <Anchor className="h-8 w-8" />
        </div>
        <p className="mt-6 font-mono text-xs font-bold uppercase tracking-widest text-[#0E4D7B]">
          Error 404 · Uncharted Waters
        </p>
        <h1 className="mt-2 font-serif text-4xl font-bold text-[#061426]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The fishing guide, species profile, or destination you requested could not be found. Return to the main chart or explore our interactive Tunisia map.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-[#061426] px-5 py-2.5 text-sm font-semibold text-[#E8DCC8] hover:bg-[#0E4D7B]"
          >
            Return Home
          </Link>
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#061426] hover:bg-slate-50"
          >
            <Compass className="h-4 w-4 text-[#0E4D7B]" /> Explore Map
          </Link>
        </div>
      </div>
    </div>
  );
}
