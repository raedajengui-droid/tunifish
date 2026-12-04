"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: "chk-license", label: "Verify regional permit / CRDA / DGF authorization", checked: false },
  { id: "chk-weather", label: "Check Open-Meteo wind gusts & wave height", checked: false },
  { id: "chk-pfd", label: "Inflatable PFD / safety buoy / non-slip rock boots", checked: false },
  { id: "chk-pliers", label: "De-hooking pliers, line cutters & first-aid kit", checked: false },
  { id: "chk-measure", label: "Measuring tape for minimum legal fish sizes", checked: false },
  { id: "chk-waste", label: "Trash bag to pack out discarded line & bait trays", checked: false },
];

interface PlannerContextValue {
  savedLocations: string[];
  savedSpecies: string[];
  savedGear: string[];
  checklist: ChecklistItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  toggleLocation: (slug: string) => void;
  toggleSpecies: (slug: string) => void;
  toggleGear: (id: string) => void;
  toggleChecklist: (id: string) => void;
  resetChecklist: () => void;
  totalSaved: number;
}

const PlannerContext = createContext<PlannerContextValue | null>(null);

const STORAGE_KEY = "tunifish_planner_v1";

export function PlannerProvider({ children }: { children: React.ReactNode }) {
  const [savedLocations, setSavedLocations] = useState<string[]>([]);
  const [savedSpecies, setSavedSpecies] = useState<string[]>([]);
  const [savedGear, setSavedGear] = useState<string[]>([]);
  const [checklist, setChecklist] = useState<ChecklistItem[]>(DEFAULT_CHECKLIST);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.savedLocations)) setSavedLocations(parsed.savedLocations);
          if (Array.isArray(parsed.savedSpecies)) setSavedSpecies(parsed.savedSpecies);
          if (Array.isArray(parsed.savedGear)) setSavedGear(parsed.savedGear);
          if (Array.isArray(parsed.checklist)) setChecklist(parsed.checklist);
        }
      } catch {
        // Ignore malformed storage
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ savedLocations, savedSpecies, savedGear, checklist })
      );
    } catch {
      // Ignore quota errors
    }
  }, [savedLocations, savedSpecies, savedGear, checklist, hydrated]);

  const toggleItem = (setter: React.Dispatch<React.SetStateAction<string[]>>, key: string) => {
    setter((prev) => (prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]));
  };

  const toggleChecklist = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const resetChecklist = () => {
    setChecklist(DEFAULT_CHECKLIST);
  };

  return (
    <PlannerContext.Provider
      value={{
        savedLocations,
        savedSpecies,
        savedGear,
        checklist,
        drawerOpen,
        setDrawerOpen,
        toggleLocation: (slug) => toggleItem(setSavedLocations, slug),
        toggleSpecies: (slug) => toggleItem(setSavedSpecies, slug),
        toggleGear: (id) => toggleItem(setSavedGear, id),
        toggleChecklist,
        resetChecklist,
        totalSaved: savedLocations.length + savedSpecies.length + savedGear.length,
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlanner() {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error("usePlanner must be used inside PlannerProvider");
  return ctx;
}
