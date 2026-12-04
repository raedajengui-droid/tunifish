"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  CloudSun,
  Wind,
  Waves,
  Thermometer,
  Sunrise,
  Sunset,
  Moon,
  RefreshCw,
  AlertTriangle,
  Info,
} from "lucide-react";
import { FISHING_LOCATIONS } from "@/data/locations";
import { getMoonPhase } from "@/lib/astronomy";

interface ForecastPayload {
  fetchedAt: string;
  currentAirTemp: number;
  currentWindSpeed: number;
  currentWindDirection: number;
  currentWaveHeight: number | null;
  currentSeaTemp: number | null;
  sunrise: string;
  sunset: string;
  hourly: {
    time: string;
    temp: number;
    wind: number;
    wave: number | null;
  }[];
  daily: {
    date: string;
    tempMax: number;
    tempMin: number;
    windMax: number;
    waveMax: number | null;
  }[];
}

function windCompass(deg: number) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

function computeConditionIndex(windKmh: number, waveM: number | null, isCoastal: boolean) {
  // Transparent heuristic: optimal coastal wind 5-18 km/h and wave 0.2-1.0 m
  let score = 85;
  if (windKmh > 35) score -= 45;
  else if (windKmh > 25) score -= 25;
  else if (windKmh < 4) score -= 8;

  if (isCoastal && waveM !== null) {
    if (waveM > 2.0) score -= 40;
    else if (waveM > 1.3) score -= 20;
    else if (waveM >= 0.3 && waveM <= 0.9) score += 10;
  }

  const clamped = Math.max(10, Math.min(98, score));
  let label = "Good";
  let color = "text-emerald-300";
  if (clamped >= 78) {
    label = "Favorable";
    color = "text-emerald-300";
  } else if (clamped >= 52) {
    label = "Moderate";
    color = "text-amber-300";
  } else {
    label = "Rough / Caution";
    color = "text-red-300";
  }
  return { score: clamped, label, color };
}

export default function ConditionsPage() {
  const selectableSpots = useMemo(
    () => FISHING_LOCATIONS.filter((l) => l.category !== "Protected Reserve"),
    []
  );
  const [selectedSlug, setSelectedSlug] = useState<string>("bizerte");
  const [data, setData] = useState<ForecastPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [moon, setMoon] = useState<ReturnType<typeof getMoonPhase> | null>(null);

  const selectedSpot = useMemo(
    () => selectableSpots.find((s) => s.slug === selectedSlug) ?? selectableSpots[0],
    [selectableSpots, selectedSlug]
  );

  const fetchWeather = useCallback(async () => {
    setMoon(getMoonPhase());
    const [lat, lon] = selectedSpot.coordinates;
    const isCoastal = selectedSpot.category === "Coastal";

    try {
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,wind_speed_10m_max,sunrise,sunset&timezone=Africa%2FTunis&forecast_days=7`;
      const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lon}&current=wave_height,sea_surface_temperature&hourly=wave_height&daily=wave_height_max&timezone=Africa%2FTunis&forecast_days=7`;

      const [weatherRes, marineRes] = await Promise.all([
        fetch(weatherUrl),
        isCoastal ? fetch(marineUrl) : Promise.resolve(null),
      ]);

      if (!weatherRes.ok) {
        throw new Error(`Open-Meteo Forecast API returned HTTP ${weatherRes.status}`);
      }
      const w = await weatherRes.json();
      const m = marineRes && marineRes.ok ? await marineRes.json() : null;

      const hourly = (w.hourly?.time ?? []).slice(0, 12).map((t: string, i: number) => ({
        time: t.slice(11, 16),
        temp: Math.round(w.hourly.temperature_2m[i]),
        wind: Math.round(w.hourly.wind_speed_10m[i]),
        wave: m?.hourly?.wave_height?.[i] ?? null,
      }));

      const daily = (w.daily?.time ?? []).map((d: string, i: number) => ({
        date: d,
        tempMax: Math.round(w.daily.temperature_2m_max[i]),
        tempMin: Math.round(w.daily.temperature_2m_min[i]),
        windMax: Math.round(w.daily.wind_speed_10m_max[i]),
        waveMax: m?.daily?.wave_height_max?.[i] ?? null,
      }));

      setError(null);
      setData({
        fetchedAt: new Date().toLocaleString("en-GB", { timeZone: "Africa/Tunis" }),
        currentAirTemp: Math.round(w.current.temperature_2m),
        currentWindSpeed: Math.round(w.current.wind_speed_10m),
        currentWindDirection: Math.round(w.current.wind_direction_10m),
        currentWaveHeight: m?.current?.wave_height ?? null,
        currentSeaTemp: m?.current?.sea_surface_temperature ?? null,
        sunrise: (w.daily?.sunrise?.[0] ?? "").slice(11, 16),
        sunset: (w.daily?.sunset?.[0] ?? "").slice(11, 16),
        hourly,
        daily,
      });
    } catch (err) {
      setData(null);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reach Open-Meteo live telemetry service."
      );
    } finally {
      setLoading(false);
    }
  }, [selectedSpot]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void fetchWeather();
    }, 0);
    return () => window.clearTimeout(id);
  }, [fetchWeather]);

  const condition = data
    ? computeConditionIndex(
        data.currentWindSpeed,
        data.currentWaveHeight,
        selectedSpot.category === "Coastal"
      )
    : null;

  return (
    <div className="bg-white">
      <section className="bg-[#061426] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
            <CloudSun className="h-4 w-4" /> Live Open-Meteo Weather &amp; Marine Telemetry
          </div>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
            Weather &amp; Sea Conditions Dashboard
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300">
            Real-time marine &amp; atmospheric forecasts for Tunisia&rsquo;s 10 coastal hubs and 5 freshwater reservoirs, paired with astronomical moon phase calculations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        {/* Location Selector + Refresh */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-[#FAF7F2] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <label htmlFor="spot-select" className="block text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
              Select Tunisian Fishing Hub
            </label>
            <select
              id="spot-select"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="mt-1.5 w-full max-w-md rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#061426] focus:border-[#0E4D7B] focus:outline-none"
            >
              {selectableSpots.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name} ({s.category} · {s.governorate})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right text-xs text-slate-600">
              <div className="font-mono">
                {selectedSpot.coordinates[0].toFixed(3)}°N, {selectedSpot.coordinates[1].toFixed(3)}°E
              </div>
              {data && <div>Updated (Tunis): {data.fetchedAt}</div>}
            </div>
            <button
              type="button"
              onClick={fetchWeather}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#061426] px-4 py-2.5 text-xs font-semibold text-[#E8DCC8] hover:bg-[#0E4D7B] disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Error State (Never Fabricate Fallback Data) */}
        {error && (
          <div className="rounded-2xl border border-red-300 bg-red-50 p-6 text-sm text-red-900">
            <div className="flex items-center gap-2 font-bold">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Live Telemetry Unavailable
            </div>
            <p className="mt-1">{error}</p>
            <p className="mt-1 text-xs text-red-700">
              TUNIFISH never displays fabricated weather or wave figures. Please check your connection and click Refresh.
            </p>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && !data && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-32 animate-pulse rounded-2xl bg-slate-100" />
            ))}
          </div>
        )}

        {/* Live Telemetry Cards */}
        {data && condition && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-[#061426] p-5 text-white">
                <div className="text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
                  Condition Index (Heuristic)
                </div>
                <div className={`mt-2 font-serif text-3xl font-bold ${condition.color}`}>
                  {condition.score}/100 · {condition.label}
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  Derived solely from live wind ({data.currentWindSpeed} km/h)
                  {data.currentWaveHeight !== null ? ` & wave height (${data.currentWaveHeight} m)` : ""}.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                  <Wind className="h-4 w-4" /> Wind &amp; Air Temp
                </div>
                <div className="mt-2 font-serif text-3xl font-bold text-[#061426]">
                  {data.currentWindSpeed} km/h {windCompass(data.currentWindDirection)}
                </div>
                <p className="mt-2 flex items-center gap-1 text-xs text-slate-600">
                  <Thermometer className="h-3.5 w-3.5" /> Air Temp: <strong>{data.currentAirTemp} °C</strong>
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                  <Waves className="h-4 w-4" /> Sea State &amp; Temp
                </div>
                <div className="mt-2 font-serif text-3xl font-bold text-[#061426]">
                  {data.currentWaveHeight !== null ? `${data.currentWaveHeight.toFixed(1)} m` : "Inland"}
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  {data.currentSeaTemp !== null
                    ? `Sea Surface Temp: ${data.currentSeaTemp.toFixed(1)} °C`
                    : "Freshwater basin (no marine wave data)"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#FAF7F2] p-5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                  <Moon className="h-4 w-4" /> Sun &amp; Lunar Phase
                </div>
                <div className="mt-2 font-serif text-xl font-bold text-[#061426]">
                  {moon ? `${moon.phaseName} (${moon.illumination}%)` : "—"}
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <Sunrise className="h-3.5 w-3.5 text-amber-600" /> {data.sunrise}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Sunset className="h-3.5 w-3.5 text-orange-600" /> {data.sunset}
                  </span>
                </div>
              </div>
            </div>

            {/* Hourly Strip */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 bg-[#FAF7F2] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                Next 12 Hours Forecast ({selectedSpot.name})
              </div>
              <div className="grid grid-cols-3 divide-x divide-slate-100 sm:grid-cols-6 lg:grid-cols-12">
                {data.hourly.map((h) => (
                  <div key={h.time} className="p-3 text-center text-xs">
                    <div className="font-mono font-semibold text-slate-500">{h.time}</div>
                    <div className="mt-1 font-bold text-[#061426]">{h.temp}°C</div>
                    <div className="mt-1 text-[11px] text-[#0E4D7B]">{h.wind} km/h</div>
                    {h.wave !== null && (
                      <div className="mt-0.5 text-[11px] text-slate-500">{h.wave.toFixed(1)} m</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 7-Day Forecast Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 bg-[#061426] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#E8DCC8]">
                7-Day Outlook
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF7F2] uppercase text-slate-600">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Date</th>
                      <th className="px-5 py-3 font-semibold">Air Min / Max</th>
                      <th className="px-5 py-3 font-semibold">Max Wind</th>
                      <th className="px-5 py-3 font-semibold">Max Wave</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.daily.map((d) => (
                      <tr key={d.date} className="hover:bg-slate-50">
                        <td className="px-5 py-3 font-mono font-semibold text-[#061426]">{d.date}</td>
                        <td className="px-5 py-3 text-slate-700">{d.tempMin}°C / {d.tempMax}°C</td>
                        <td className="px-5 py-3 text-[#0E4D7B] font-semibold">{d.windMax} km/h</td>
                        <td className="px-5 py-3 text-slate-700">
                          {d.waveMax !== null ? `${d.waveMax.toFixed(1)} m` : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Source Attribution */}
            <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-[#FAF7F2] p-4 text-xs text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4D7B]" />
              <p>
                <strong>Data Sources:</strong> Atmospheric forecast via{" "}
                <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="font-semibold text-[#0E4D7B] underline">
                  Open-Meteo Weather API
                </a>
                ; wave height &amp; sea surface temperature via{" "}
                <a href="https://open-meteo.com/en/docs/marine-weather-api" target="_blank" rel="noreferrer" className="font-semibold text-[#0E4D7B] underline">
                  Open-Meteo Marine API
                </a>
                . Lunar illumination &amp; phase computed deterministically using a 29.53-day synodic cycle.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
