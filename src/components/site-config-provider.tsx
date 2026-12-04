"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_SITE_CONFIG, type SiteConfig } from "@/data/site-config";

const CONFIG_STORAGE_KEY = "tunifish_site_config_v1";

interface SiteConfigContextValue {
  config: SiteConfig;
  updateConfig: (updater: (prev: SiteConfig) => SiteConfig) => void;
  resetConfig: () => void;
  importConfigJson: (jsonText: string) => { ok: boolean; error?: string };
  isCustomized: boolean;
}

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

function applyThemeToDom(config: SiteConfig) {
  const root = document.documentElement;
  const { theme } = config;
  root.style.setProperty("--background", theme.pageBg);
  root.style.setProperty("--foreground", theme.textInk);
  root.style.setProperty("--navy-950", theme.navyBg);
  root.style.setProperty("--navy-900", theme.navySecondary);
  root.style.setProperty("--ocean-700", theme.oceanAccent);
  root.style.setProperty("--sand-50", theme.sandBg);
  root.style.setProperty("--sand-200", theme.sandCard);

  if (theme.displayFont === "inter") {
    root.style.setProperty("--font-serif", "var(--font-inter), ui-sans-serif, system-ui, sans-serif");
  } else if (theme.displayFont === "serif") {
    root.style.setProperty("--font-serif", "Georgia, 'Times New Roman', serif");
  } else {
    root.style.setProperty("--font-serif", "var(--font-fraunces), ui-serif, Georgia, serif");
  }

  if (theme.bodyFont === "system") {
    root.style.setProperty("--font-sans", "system-ui, -apple-system, BlinkMacSystemFont, sans-serif");
  } else {
    root.style.setProperty("--font-sans", "var(--font-inter), ui-sans-serif, system-ui, sans-serif");
  }
}

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [hydrated, setHydrated] = useState(false);
  const [isCustomized, setIsCustomized] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<SiteConfig>;
          const merged: SiteConfig = {
            ...DEFAULT_SITE_CONFIG,
            ...parsed,
            brand: { ...DEFAULT_SITE_CONFIG.brand, ...parsed.brand },
            theme: { ...DEFAULT_SITE_CONFIG.theme, ...parsed.theme },
            homepage: { ...DEFAULT_SITE_CONFIG.homepage, ...parsed.homepage },
            footer: { ...DEFAULT_SITE_CONFIG.footer, ...parsed.footer },
            regulations: {
              ...DEFAULT_SITE_CONFIG.regulations,
              ...parsed.regulations,
            },
          };
          setConfig(merged);
          setIsCustomized(true);
          applyThemeToDom(merged);
        }
      } catch {
        // Ignore malformed local storage
      }
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    applyThemeToDom(config);
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config, hydrated]);

  const updateConfig = (updater: (prev: SiteConfig) => SiteConfig) => {
    setIsCustomized(true);
    setConfig((prev) => updater(prev));
  };

  const resetConfig = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    setIsCustomized(false);
    applyThemeToDom(DEFAULT_SITE_CONFIG);
    try {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const importConfigJson = (jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<SiteConfig>;
      if (!parsed || typeof parsed !== "object") {
        return { ok: false, error: "Invalid JSON object." };
      }
      const merged: SiteConfig = {
        ...DEFAULT_SITE_CONFIG,
        ...parsed,
        brand: { ...DEFAULT_SITE_CONFIG.brand, ...parsed.brand },
        theme: { ...DEFAULT_SITE_CONFIG.theme, ...parsed.theme },
        homepage: { ...DEFAULT_SITE_CONFIG.homepage, ...parsed.homepage },
        footer: { ...DEFAULT_SITE_CONFIG.footer, ...parsed.footer },
        regulations: {
          ...DEFAULT_SITE_CONFIG.regulations,
          ...parsed.regulations,
        },
      };
      setConfig(merged);
      setIsCustomized(true);
      applyThemeToDom(merged);
      return { ok: true };
    } catch (e) {
      return {
        ok: false,
        error: e instanceof Error ? e.message : "Failed to parse JSON.",
      };
    }
  };

  return (
    <SiteConfigContext.Provider
      value={{ config, updateConfig, resetConfig, importConfigJson, isCustomized }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) throw new Error("useSiteConfig must be used inside SiteConfigProvider");
  return ctx;
}
