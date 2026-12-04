"use client";

import React from "react";
import Link from "next/link";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import type { FishingLocation } from "@/data/locations";

export function TunisiaMap({ locations }: { locations: FishingLocation[] }) {
  const getColor = (cat: FishingLocation["category"]) => {
    if (cat === "Coastal") return "#0E4D7B";
    if (cat === "Freshwater") return "#059669";
    return "#DC2626";
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
      <MapContainer
        center={[35.5, 9.8]}
        zoom={7}
        scrollWheelZoom={true}
        className="h-[460px] w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {locations.map((loc) => {
          const color = getColor(loc.category);
          return (
            <CircleMarker
              key={loc.slug}
              center={loc.coordinates}
              radius={loc.category === "Protected Reserve" ? 10 : 8}
              pathOptions={{
                color: "#FFFFFF",
                weight: 2,
                fillColor: color,
                fillOpacity: 0.9,
              }}
            >
              <Popup>
                <div className="min-w-[200px] space-y-1.5 text-xs">
                  <div className="font-bold uppercase tracking-wider text-[10px]" style={{ color }}>
                    {loc.category} · {loc.governorate}
                  </div>
                  <div className="font-serif text-sm font-bold text-[#061426]">{loc.name}</div>
                  <p className="text-slate-600">{loc.tagline}</p>
                  <div className="pt-1 font-semibold text-[11px]" style={{ color }}>
                    {loc.accessStatus}
                  </div>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-block pt-1 font-semibold text-[#0E4D7B] underline"
                  >
                    View Location Guide →
                  </Link>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
