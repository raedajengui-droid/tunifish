"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Palette,
  LayoutTemplate,
  Menu,
  Package,
  Fish,
  Scale,
  Download,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  Eye,
} from "lucide-react";
import { useSiteConfig } from "@/components/site-config-provider";
import type { ManagedEquipmentItem } from "@/data/site-config";
import type { FishSpecies, HabitatType } from "@/data/species";
import type { RegulationRule, VerificationStatus } from "@/data/regulations";

type TabId = "theme" | "homepage" | "nav" | "products" | "species" | "laws" | "backup";

const LOCAL_IMAGES = [
  "/images/hero-mediterranean.jpg",
  "/images/sea-fishing-boat.jpg",
  "/images/freshwater-reservoir.jpg",
  "/images/gear-tackle-flatlay.jpg",
  "/images/coastal-djerba-kerkennah.jpg",
  "/images/spearfishing-reef.jpg",
];

export default function AdminStudioPage() {
  const { config, updateConfig, resetConfig, importConfigJson, isCustomized } = useSiteConfig();
  const [tab, setTab] = useState<TabId>("theme");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Category & Product creation state
  const [newCategory, setNewCategory] = useState("");
  const [newProduct, setNewProduct] = useState<Partial<ManagedEquipmentItem>>({
    name: "",
    category: config.equipmentCategories[0] || "Fishing Rods",
    level: "Intermediate",
    image: "/images/gear-tackle-flatlay.jpg",
    price: "",
    stockStatus: "In Stock",
    stockCount: 10,
    description: "",
    purpose: "",
    recommendedUse: "",
  });

  // Species creation state
  const [newSpecies, setNewSpecies] = useState<Partial<FishSpecies>>({
    commonName: "",
    scientificName: "",
    localNames: "",
    habitat: "Marine",
    family: "Sparidae",
    minimumLegalSize: "Verification Required",
    legalVerification: "Verification Required",
    averageSize: "25–45 cm",
    identification: "",
    naturalHabitat: "",
    feedingHabits: "",
    seasonalInfo: "Year-round",
    accentColor: "#0E4D7B",
  });

  // Rule creation state
  const [newRule, setNewRule] = useState<Partial<RegulationRule>>({
    title: "",
    category: "Recreational Marine",
    summary: "",
    verificationStatus: "Verification Required",
    verificationNote: "",
  });

  // Import JSON state
  const [importText, setImportText] = useState("");

  const notify = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(null), 3500);
  };

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "theme", label: "Colors & Fonts", icon: <Palette className="h-4 w-4" /> },
    { id: "homepage", label: "Homepage & Images", icon: <LayoutTemplate className="h-4 w-4" /> },
    { id: "nav", label: "Navigation & Footer", icon: <Menu className="h-4 w-4" /> },
    { id: "products", label: "Products, Prices & Stock", icon: <Package className="h-4 w-4" /> },
    { id: "species", label: "Fish Species", icon: <Fish className="h-4 w-4" /> },
    { id: "laws", label: "Laws & Regulations", icon: <Scale className="h-4 w-4" /> },
    { id: "backup", label: "Export / Reset", icon: <Download className="h-4 w-4" /> },
  ];

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tunifish-site-config.json";
    a.click();
    URL.revokeObjectURL(url);
    notify("Downloaded tunifish-site-config.json");
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen">
      {/* Header */}
      <section className="py-10 text-white" style={{ backgroundColor: "var(--navy-950)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E8DCC8]">
              Live Site Management Studio
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">
              Customize &amp; Manage {config.brand.title}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Edit all text, images, products, prices, stock, categories, colors, fonts, species, laws, navigation, and footer live. Changes save automatically in your browser.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isCustomized && (
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                Custom Edits Active
              </span>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E8DCC8] px-4 py-2 text-xs font-bold text-[#061426] hover:bg-white"
            >
              <Eye className="h-4 w-4" /> Preview Live Site
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {statusMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {statusMsg}
          </div>
        )}

        {/* Tab Bar */}
        <div className="mb-8 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                tab === t.id
                  ? "bg-[#061426] text-[#E8DCC8] shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* 1. THEME, COLORS & FONTS */}
        {tab === "theme" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#061426]">
                  Colors, Fonts &amp; Backgrounds
                </h2>
                <p className="text-xs text-slate-600">
                  Changes apply immediately across headers, footers, buttons, and reading surfaces.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    updateConfig((p) => ({
                      ...p,
                      theme: {
                        ...p.theme,
                        navyBg: "#061426",
                        navySecondary: "#0A223D",
                        oceanAccent: "#0E4D7B",
                        sandBg: "#FAF7F2",
                        sandCard: "#E8DCC8",
                        pageBg: "#FFFFFF",
                        textInk: "#0F1E2E",
                      },
                    }));
                    notify("Applied Wild & Tide Navy preset");
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Wild &amp; Tide Navy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateConfig((p) => ({
                      ...p,
                      theme: {
                        ...p.theme,
                        navyBg: "#0A2E36",
                        navySecondary: "#124552",
                        oceanAccent: "#1B6B7A",
                        sandBg: "#F4F7F6",
                        sandCard: "#D8E6E4",
                        pageBg: "#FFFFFF",
                        textInk: "#0F2429",
                      },
                    }));
                    notify("Applied Deep Teal Sea preset");
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Deep Teal Sea
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(
                [
                  ["navyBg", "Primary Navy Background"],
                  ["navySecondary", "Secondary Navy Cards"],
                  ["oceanAccent", "Ocean Blue Accent"],
                  ["sandBg", "Warm Sand Surface"],
                  ["sandCard", "Sand Highlight / Gold"],
                  ["pageBg", "Page Background"],
                  ["textInk", "Primary Body Text"],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className="rounded-xl border border-slate-200 p-3">
                  <label className="block text-xs font-semibold text-slate-700">{label}</label>
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="color"
                      value={config.theme[key]}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          theme: { ...p.theme, [key]: e.target.value },
                        }))
                      }
                      className="h-9 w-12 cursor-pointer rounded border border-slate-300"
                    />
                    <input
                      type="text"
                      value={config.theme[key]}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          theme: { ...p.theme, [key]: e.target.value },
                        }))
                      }
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 pt-4 border-t border-slate-200">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                  Display / Heading Font
                </label>
                <select
                  value={config.theme.displayFont}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      theme: {
                        ...p.theme,
                        displayFont: e.target.value as "fraunces" | "inter" | "serif",
                      },
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="fraunces">Fraunces (Editorial Serif — Default)</option>
                  <option value="inter">Inter (Modern Geometric Sans)</option>
                  <option value="serif">Classic Georgia Serif</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                  Body Copy Font
                </label>
                <select
                  value={config.theme.bodyFont}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      theme: { ...p.theme, bodyFont: e.target.value as "inter" | "system" },
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="inter">Inter (Clean International Sans — Default)</option>
                  <option value="system">System UI Sans</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* 2. HOMEPAGE & IMAGES */}
        {tab === "homepage" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">
                Hero Section &amp; Images
              </h2>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Hero Badge</label>
                  <input
                    type="text"
                    value={config.homepage.heroBadge}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        homepage: { ...p.homepage, heroBadge: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Hero Title</label>
                  <input
                    type="text"
                    value={config.homepage.heroTitle}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        homepage: { ...p.homepage, heroTitle: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Hero Tagline</label>
                  <input
                    type="text"
                    value={config.homepage.heroTagline}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        homepage: { ...p.homepage, heroTagline: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Hero Image Path or URL
                  </label>
                  <input
                    type="text"
                    value={config.homepage.heroImage}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        homepage: { ...p.homepage, heroImage: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs"
                  />
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {LOCAL_IMAGES.map((img) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() =>
                          updateConfig((p) => ({
                            ...p,
                            homepage: { ...p.homepage, heroImage: img },
                          }))
                        }
                        className="rounded bg-[#FAF7F2] px-2 py-0.5 text-[10px] font-medium text-[#0E4D7B] border border-[#E5D8C2]"
                      >
                        {img.replace("/images/", "")}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Hero Description</label>
                <textarea
                  rows={3}
                  value={config.homepage.heroDescription}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      homepage: { ...p.homepage, heroDescription: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">
                Homepage Section Titles, Order &amp; Visibility
              </h2>
              <div className="space-y-2">
                {config.homepage.sections.map((sec, idx) => (
                  <div
                    key={sec.id}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#FAF7F2] px-4 py-3 text-xs"
                  >
                    <label className="flex items-center gap-2.5 font-semibold text-[#061426]">
                      <input
                        type="checkbox"
                        checked={sec.visible}
                        onChange={(e) =>
                          updateConfig((p) => ({
                            ...p,
                            homepage: {
                              ...p.homepage,
                              sections: p.homepage.sections.map((s) =>
                                s.id === sec.id ? { ...s, visible: e.target.checked } : s
                              ),
                            },
                          }))
                        }
                      />
                      {sec.label}
                    </label>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() =>
                          updateConfig((p) => {
                            const arr = [...p.homepage.sections];
                            [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                            return { ...p, homepage: { ...p.homepage, sections: arr } };
                          })
                        }
                        className="rounded border border-slate-300 bg-white p-1.5 disabled:opacity-30"
                        aria-label="Move section up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === config.homepage.sections.length - 1}
                        onClick={() =>
                          updateConfig((p) => {
                            const arr = [...p.homepage.sections];
                            [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
                            return { ...p, homepage: { ...p.homepage, sections: arr } };
                          })
                        }
                        className="rounded border border-slate-300 bg-white p-1.5 disabled:opacity-30"
                        aria-label="Move section down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-2 pt-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Pillars Section Title</label>
                  <input
                    type="text"
                    value={config.homepage.pillarsTitle}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        homepage: { ...p.homepage, pillarsTitle: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Destinations Section Title</label>
                  <input
                    type="text"
                    value={config.homepage.destinationsTitle}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        homepage: { ...p.homepage, destinationsTitle: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Editorial Notice Title</label>
                  <input
                    type="text"
                    value={config.homepage.noticeTitle}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        homepage: { ...p.homepage, noticeTitle: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Editorial Notice Text</label>
                  <input
                    type="text"
                    value={config.homepage.noticeBody}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        homepage: { ...p.homepage, noticeBody: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. NAVIGATION & FOOTER */}
        {tab === "nav" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">Brand &amp; Header Menu</h2>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Brand Title</label>
                  <input
                    type="text"
                    value={config.brand.title}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, brand: { ...p.brand, title: e.target.value } }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Brand Subtitle</label>
                  <input
                    type="text"
                    value={config.brand.subtitle}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, brand: { ...p.brand, subtitle: e.target.value } }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Brand Tagline</label>
                  <input
                    type="text"
                    value={config.brand.tagline}
                    onChange={(e) =>
                      updateConfig((p) => ({ ...p, brand: { ...p.brand, tagline: e.target.value } }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                  Top-Level Navigation Items
                </div>
                {config.navigation.map((nav, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 bg-[#FAF7F2] p-3 space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <input
                        type="text"
                        value={nav.label}
                        onChange={(e) =>
                          updateConfig((p) => ({
                            ...p,
                            navigation: p.navigation.map((item, i) =>
                              i === idx ? { ...item, label: e.target.value } : item
                            ),
                          }))
                        }
                        className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                        placeholder="Label"
                      />
                      {nav.href !== undefined && (
                        <input
                          type="text"
                          value={nav.href}
                          onChange={(e) =>
                            updateConfig((p) => ({
                              ...p,
                              navigation: p.navigation.map((item, i) =>
                                i === idx ? { ...item, href: e.target.value } : item
                              ),
                            }))
                          }
                          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs"
                          placeholder="/route"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">Footer Content</h2>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Footer Description</label>
                <textarea
                  rows={2}
                  value={config.footer.description}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      footer: { ...p.footer, description: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Disclaimer Text</label>
                <textarea
                  rows={2}
                  value={config.footer.disclaimer}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      footer: { ...p.footer, disclaimer: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Copyright Line</label>
                <input
                  type="text"
                  value={config.footer.copyright}
                  onChange={(e) =>
                    updateConfig((p) => ({
                      ...p,
                      footer: { ...p.footer, copyright: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        )}

        {/* 4. PRODUCTS, CATEGORIES, PRICES & STOCK */}
        {tab === "products" && (
          <div className="space-y-6">
            {/* Manage Categories */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">
                Product Categories ({config.equipmentCategories.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {config.equipmentCategories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#061426]"
                  >
                    {cat}
                    <button
                      type="button"
                      onClick={() => {
                        updateConfig((p) => ({
                          ...p,
                          equipmentCategories: p.equipmentCategories.filter((c) => c !== cat),
                        }));
                        notify(`Removed category "${cat}"`);
                      }}
                      className="text-slate-400 hover:text-red-600"
                      aria-label={`Remove ${cat}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2 max-w-md">
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="New category name..."
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    const trimmed = newCategory.trim();
                    if (!trimmed || config.equipmentCategories.includes(trimmed)) return;
                    updateConfig((p) => ({
                      ...p,
                      equipmentCategories: [...p.equipmentCategories, trimmed],
                    }));
                    setNewCategory("");
                    notify(`Added category "${trimmed}"`);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#061426] px-4 py-2 text-xs font-semibold text-[#E8DCC8]"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Category
                </button>
              </div>
            </div>

            {/* Add New Product */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">Add New Product</h2>
              <div className="grid gap-3 md:grid-cols-3 text-xs">
                <input
                  type="text"
                  placeholder="Product Name *"
                  value={newProduct.name ?? ""}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <select
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value as ManagedEquipmentItem["category"] })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2"
                >
                  {config.equipmentCategories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={newProduct.level}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      level: e.target.value as "Beginner" | "Intermediate" | "Professional",
                    })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Professional">Professional</option>
                </select>
                <input
                  type="text"
                  placeholder="Price (e.g., 145 TND)"
                  value={newProduct.price ?? ""}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <select
                  value={newProduct.stockStatus}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      stockStatus: e.target.value as ManagedEquipmentItem["stockStatus"],
                    })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2"
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                  <option value="Not Tracked">Not Tracked</option>
                </select>
                <input
                  type="number"
                  placeholder="Stock Qty"
                  value={newProduct.stockCount ?? ""}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      stockCount: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Image URL or /images/..."
                  value={newProduct.image ?? ""}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2 md:col-span-3"
                />
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={newProduct.description ?? ""}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2 md:col-span-3"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!newProduct.name?.trim()) return;
                  const item: ManagedEquipmentItem = {
                    id: `custom-${Date.now()}`,
                    name: newProduct.name.trim(),
                    category: (newProduct.category || config.equipmentCategories[0]) as ManagedEquipmentItem["category"],
                    level: newProduct.level || "Intermediate",
                    image: newProduct.image || "/images/gear-tackle-flatlay.jpg",
                    description: newProduct.description || "Custom product added via TUNIFISH Studio.",
                    purpose: newProduct.purpose || "All-round coastal and inland angling.",
                    recommendedUse: newProduct.recommendedUse || "Tunisia coastal & freshwater sessions.",
                    specs: { Added: "Custom Catalog Item" },
                    advantages: ["Customizable specifications"],
                    disadvantages: ["Verify sizing before purchase"],
                    maintenanceTips: ["Rinse with fresh water after saltwater exposure"],
                    price: newProduct.price || "",
                    stockStatus: newProduct.stockStatus || "In Stock",
                    stockCount: newProduct.stockCount,
                  };
                  updateConfig((p) => ({
                    ...p,
                    equipmentItems: [item, ...p.equipmentItems],
                  }));
                  setNewProduct({ ...newProduct, name: "", price: "", description: "" });
                  notify(`Added product "${item.name}"`);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E4D7B] px-4 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Product to Catalog
              </button>
            </div>

            {/* Existing Products Editor */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">
                Edit Products, Prices, Images &amp; Stock ({config.equipmentItems.length})
              </h2>
              <div className="space-y-3">
                {config.equipmentItems.map((item) => (
                  <div
                    key={item.id}
                    className="grid gap-2 rounded-xl border border-slate-200 bg-[#FAF7F2] p-3 text-xs md:grid-cols-12 md:items-center"
                  >
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          equipmentItems: p.equipmentItems.map((x) =>
                            x.id === item.id ? { ...x, name: e.target.value } : x
                          ),
                        }))
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1.5 font-semibold md:col-span-3"
                    />
                    <input
                      type="text"
                      placeholder="Price (e.g. 120 TND)"
                      value={item.price ?? ""}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          equipmentItems: p.equipmentItems.map((x) =>
                            x.id === item.id ? { ...x, price: e.target.value } : x
                          ),
                        }))
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1.5 font-mono md:col-span-2"
                    />
                    <select
                      value={item.stockStatus ?? "Not Tracked"}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          equipmentItems: p.equipmentItems.map((x) =>
                            x.id === item.id
                              ? { ...x, stockStatus: e.target.value as ManagedEquipmentItem["stockStatus"] }
                              : x
                          ),
                        }))
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1.5 md:col-span-2"
                    >
                      <option value="Not Tracked">Not Tracked</option>
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Qty"
                      value={item.stockCount ?? ""}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          equipmentItems: p.equipmentItems.map((x) =>
                            x.id === item.id
                              ? { ...x, stockCount: e.target.value ? Number(e.target.value) : undefined }
                              : x
                          ),
                        }))
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1.5 md:col-span-1"
                    />
                    <input
                      type="text"
                      placeholder="Image path"
                      value={item.image}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          equipmentItems: p.equipmentItems.map((x) =>
                            x.id === item.id ? { ...x, image: e.target.value } : x
                          ),
                        }))
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1.5 font-mono md:col-span-3"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        updateConfig((p) => ({
                          ...p,
                          equipmentItems: p.equipmentItems.filter((x) => x.id !== item.id),
                        }));
                        notify(`Deleted "${item.name}"`);
                      }}
                      className="inline-flex items-center justify-center rounded border border-red-200 bg-red-50 p-1.5 text-red-700 hover:bg-red-100 md:col-span-1"
                      aria-label={`Delete ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. FISH SPECIES EDITOR */}
        {tab === "species" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">Add Fish Species</h2>
              <div className="grid gap-3 md:grid-cols-3 text-xs">
                <input
                  type="text"
                  placeholder="Common Name *"
                  value={newSpecies.commonName ?? ""}
                  onChange={(e) => setNewSpecies({ ...newSpecies, commonName: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Scientific Name *"
                  value={newSpecies.scientificName ?? ""}
                  onChange={(e) => setNewSpecies({ ...newSpecies, scientificName: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Local Tunisian Name"
                  value={newSpecies.localNames ?? ""}
                  onChange={(e) => setNewSpecies({ ...newSpecies, localNames: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <select
                  value={newSpecies.habitat}
                  onChange={(e) => setNewSpecies({ ...newSpecies, habitat: e.target.value as HabitatType })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                >
                  <option value="Marine">Marine</option>
                  <option value="Freshwater">Freshwater</option>
                  <option value="Brackish / Coastal">Brackish / Coastal</option>
                </select>
                <input
                  type="text"
                  placeholder="Minimum Legal Size"
                  value={newSpecies.minimumLegalSize ?? ""}
                  onChange={(e) => setNewSpecies({ ...newSpecies, minimumLegalSize: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <input
                  type="text"
                  placeholder="Identification summary"
                  value={newSpecies.identification ?? ""}
                  onChange={(e) => setNewSpecies({ ...newSpecies, identification: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!newSpecies.commonName?.trim()) return;
                  const slug = newSpecies.commonName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                  const created: FishSpecies = {
                    slug,
                    commonName: newSpecies.commonName.trim(),
                    scientificName: newSpecies.scientificName || "Species sp.",
                    localNames: newSpecies.localNames || "—",
                    habitat: newSpecies.habitat || "Marine",
                    family: newSpecies.family || "Mediterranean",
                    conservationStatus: "Verification Required",
                    minimumLegalSize: newSpecies.minimumLegalSize || "Verification Required",
                    legalVerification: "Verification Required",
                    averageSize: newSpecies.averageSize || "25–45 cm",
                    identification: newSpecies.identification || "Added via TUNIFISH Studio.",
                    naturalHabitat: "Tunisian coastal waters.",
                    feedingHabits: "Crustaceans and small fish.",
                    techniques: ["Shore Fishing"],
                    recommendedBait: ["Shrimp", "Marine worms"],
                    seasonalInfo: newSpecies.seasonalInfo || "Year-round",
                    accentColor: newSpecies.accentColor || "#0E4D7B",
                  };
                  updateConfig((p) => ({ ...p, species: [created, ...p.species] }));
                  setNewSpecies({ ...newSpecies, commonName: "", scientificName: "", identification: "" });
                  notify(`Added species "${created.commonName}"`);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E4D7B] px-4 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Species
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h2 className="font-serif text-xl font-bold text-[#061426]">
                Edit Existing Species ({config.species.length})
              </h2>
              {config.species.map((sp) => (
                <div
                  key={sp.slug}
                  className="grid gap-2 rounded-xl border border-slate-200 bg-[#FAF7F2] p-3 text-xs md:grid-cols-12 md:items-center"
                >
                  <input
                    type="text"
                    value={sp.commonName}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        species: p.species.map((s) =>
                          s.slug === sp.slug ? { ...s, commonName: e.target.value } : s
                        ),
                      }))
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1.5 font-semibold md:col-span-3"
                  />
                  <input
                    type="text"
                    value={sp.localNames}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        species: p.species.map((s) =>
                          s.slug === sp.slug ? { ...s, localNames: e.target.value } : s
                        ),
                      }))
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1.5 md:col-span-3"
                  />
                  <input
                    type="text"
                    value={sp.minimumLegalSize}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        species: p.species.map((s) =>
                          s.slug === sp.slug ? { ...s, minimumLegalSize: e.target.value } : s
                        ),
                      }))
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1.5 md:col-span-3"
                  />
                  <select
                    value={sp.legalVerification}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        species: p.species.map((s) =>
                          s.slug === sp.slug
                            ? { ...s, legalVerification: e.target.value as VerificationStatus }
                            : s
                        ),
                      }))
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1.5 md:col-span-2"
                  >
                    <option value="Verified">Verified</option>
                    <option value="Verification Required">Verification Required</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      updateConfig((p) => ({
                        ...p,
                        species: p.species.filter((s) => s.slug !== sp.slug),
                      }));
                      notify(`Removed "${sp.commonName}"`);
                    }}
                    className="inline-flex items-center justify-center rounded border border-red-200 bg-red-50 p-1.5 text-red-700 md:col-span-1"
                    aria-label={`Remove ${sp.commonName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. LAWS & REGULATIONS */}
        {tab === "laws" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#061426]">Add Legal Notice / Rule</h2>
              <div className="grid gap-3 md:grid-cols-2 text-xs">
                <input
                  type="text"
                  placeholder="Rule Title *"
                  value={newRule.title ?? ""}
                  onChange={(e) => setNewRule({ ...newRule, title: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2"
                />
                <select
                  value={newRule.verificationStatus}
                  onChange={(e) =>
                    setNewRule({
                      ...newRule,
                      verificationStatus: e.target.value as VerificationStatus,
                    })
                  }
                  className="rounded-lg border border-slate-300 px-3 py-2"
                >
                  <option value="Verification Required">Verification Required</option>
                  <option value="Verified">Verified Official Source</option>
                </select>
                <textarea
                  rows={2}
                  placeholder="Summary *"
                  value={newRule.summary ?? ""}
                  onChange={(e) => setNewRule({ ...newRule, summary: e.target.value })}
                  className="rounded-lg border border-slate-300 px-3 py-2 md:col-span-2"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!newRule.title?.trim() || !newRule.summary?.trim()) return;
                  const created: RegulationRule = {
                    id: `rule-${Date.now()}`,
                    category: "Recreational Marine",
                    title: newRule.title.trim(),
                    summary: newRule.summary.trim(),
                    keyRules: [newRule.summary.trim()],
                    verificationStatus: newRule.verificationStatus || "Verification Required",
                    verificationNote: newRule.verificationNote || undefined,
                    citationId: config.regulations.citations[0]?.id || "law-94-13",
                  };
                  updateConfig((p) => ({
                    ...p,
                    regulations: {
                      ...p.regulations,
                      rules: [created, ...p.regulations.rules],
                    },
                  }));
                  setNewRule({ ...newRule, title: "", summary: "" });
                  notify(`Added rule "${created.title}"`);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E4D7B] px-4 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-4 w-4" /> Add Regulation Rule
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h2 className="font-serif text-xl font-bold text-[#061426]">
                Update Existing Fishing &amp; Hunting Rules ({config.regulations.rules.length})
              </h2>
              {config.regulations.rules.map((rule) => (
                <div key={rule.id} className="rounded-xl border border-slate-200 bg-[#FAF7F2] p-4 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <input
                      type="text"
                      value={rule.title}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          regulations: {
                            ...p.regulations,
                            rules: p.regulations.rules.map((r) =>
                              r.id === rule.id ? { ...r, title: e.target.value } : r
                            ),
                          },
                        }))
                      }
                      className="flex-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 font-semibold"
                    />
                    <select
                      value={rule.verificationStatus}
                      onChange={(e) =>
                        updateConfig((p) => ({
                          ...p,
                          regulations: {
                            ...p.regulations,
                            rules: p.regulations.rules.map((r) =>
                              r.id === rule.id
                                ? { ...r, verificationStatus: e.target.value as VerificationStatus }
                                : r
                            ),
                          },
                        }))
                      }
                      className="rounded border border-slate-300 bg-white px-2 py-1.5"
                    >
                      <option value="Verified">Verified</option>
                      <option value="Verification Required">Verification Required</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    value={rule.summary}
                    onChange={(e) =>
                      updateConfig((p) => ({
                        ...p,
                        regulations: {
                          ...p.regulations,
                          rules: p.regulations.rules.map((r) =>
                            r.id === rule.id ? { ...r, summary: e.target.value } : r
                          ),
                        },
                      }))
                    }
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. BACKUP / EXPORT / RESET */}
        {tab === "backup" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-bold text-[#061426]">
                Export, Import &amp; Reset Site Configuration
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Download your customized configuration as JSON to back it up or share across devices, or reset all edits back to factory defaults.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-2 rounded-lg bg-[#061426] px-4 py-2.5 text-xs font-semibold text-[#E8DCC8]"
              >
                <Download className="h-4 w-4" /> Export tunifish-site-config.json
              </button>
              <button
                type="button"
                onClick={() => {
                  resetConfig();
                  notify("Reset all settings to factory defaults");
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-800 hover:bg-red-100"
              >
                <RotateCcw className="h-4 w-4" /> Reset All to Defaults
              </button>
            </div>

            <div className="border-t border-slate-200 pt-4 space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0E4D7B]">
                Import Configuration JSON
              </label>
              <textarea
                rows={5}
                value={importText}
                onChange={(e) => setImportText(e.target.value)}
                placeholder="Paste exported JSON here..."
                className="w-full rounded-lg border border-slate-300 p-3 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const res = importConfigJson(importText);
                  if (res.ok) {
                    setImportText("");
                    notify("Imported configuration successfully");
                  } else {
                    notify(`Import failed: ${res.error}`);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0E4D7B] px-4 py-2 text-xs font-semibold text-white"
              >
                <Upload className="h-4 w-4" /> Apply Imported JSON
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
