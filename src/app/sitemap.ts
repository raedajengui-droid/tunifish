import type { MetadataRoute } from "next";
import { SEA_TECHNIQUES, FRESHWATER_DISCIPLINES } from "@/data/techniques";
import { SPECIES_LIST } from "@/data/species";
import { FISHING_LOCATIONS } from "@/data/locations";
import { LEARNING_ARTICLES } from "@/data/learning";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tunifish.tn";
  const now = new Date();

  const staticRoutes = [
    "",
    "/fishing/sea",
    "/fishing/freshwater",
    "/calendar",
    "/equipment",
    "/species",
    "/regulations",
    "/locations",
    "/conditions",
    "/learn",
    "/admin",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const dynamicRoutes = [
    ...SEA_TECHNIQUES.map((t) => `/fishing/sea/${t.slug}`),
    ...FRESHWATER_DISCIPLINES.map((f) => `/fishing/freshwater/${f.slug}`),
    ...SPECIES_LIST.map((s) => `/species/${s.slug}`),
    ...FISHING_LOCATIONS.map((l) => `/locations/${l.slug}`),
    ...LEARNING_ARTICLES.map((a) => `/learn/${a.slug}`),
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
