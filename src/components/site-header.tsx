"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Anchor,
  Bookmark,
  ChevronDown,
  Compass,
  Menu,
  Search,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlanner } from "./planner-provider";

interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string; desc: string }[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Fishing",
    children: [
      { label: "Sea Fishing Guide", href: "/fishing/sea", desc: "9 marine techniques from shore to deep-sea" },
      { label: "Freshwater Fishing", href: "/fishing/freshwater", desc: "Rivers, lakes, reservoirs, carp & predators" },
    ],
  },
  {
    label: "Destinations",
    children: [
      { label: "Interactive Tunisia Map", href: "/locations", desc: "Coastal hubs, reservoirs & protected zones" },
      { label: "Weather & Sea Conditions", href: "/conditions", desc: "Live Open-Meteo wind, waves & moon phase" },
    ],
  },
  {
    label: "Calendar & Species",
    children: [
      { label: "Seasonal Calendar", href: "/calendar", desc: "Monthly fishing, spearfishing & hunting windows" },
      { label: "Species Encyclopedia", href: "/species", desc: "18 Mediterranean & freshwater fish profiles" },
    ],
  },
  { label: "Equipment", href: "/equipment" },
  { label: "Laws & Hunting", href: "/regulations" },
  { label: "Learn", href: "/learn" },
];

export function SiteHeader({ onOpenSearch }: { onOpenSearch: () => void }) {
  const pathname = usePathname();
  const { totalSaved, setDrawerOpen } = usePlanner();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#061426]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0E4D7B] text-[#E8DCC8] ring-1 ring-white/15 transition-transform group-hover:scale-105">
            <Anchor className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-serif text-lg font-bold tracking-wide text-white">TUNIFISH</span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-[#E8DCC8]/80">
              Tunisia Outdoor Guide
            </span>
          </div>
        </Link>

        {/* Desktop 6-item Grouped Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            if (item.href) {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-white/15 text-[#E8DCC8]"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openDropdown === item.label;
            const childActive = item.children?.some((c) => pathname.startsWith(c.href));

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  aria-expanded={isOpen}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    childActive || isOpen
                      ? "bg-white/15 text-[#E8DCC8]"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {item.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", isOpen && "rotate-180")} />
                </button>

                {isOpen && item.children && (
                  <div className="absolute left-0 top-full pt-2 w-72">
                    <div className="rounded-xl border border-slate-200 bg-white p-2 text-slate-900 shadow-2xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={closeMenus}
                          className={cn(
                            "block rounded-lg p-3 transition-colors hover:bg-[#FAF7F2]",
                            pathname.startsWith(child.href) && "bg-[#F3ECDF]"
                          )}
                        >
                          <div className="text-sm font-semibold text-[#061426]">{child.label}</div>
                          <div className="mt-0.5 text-xs text-slate-600">{child.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Open global search"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-block rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#E8DCC8]">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative flex items-center gap-1.5 rounded-lg bg-[#0E4D7B] px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-[#16689E]"
            aria-label="Open Saved Spots & Trip Checklist"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#E8DCC8]" />
            <span className="hidden sm:inline">Trip Planner</span>
            {totalSaved > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E8DCC8] px-1 text-[10px] font-bold text-[#061426]">
                {totalSaved}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-white/10 lg:hidden"
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#061426] px-4 py-4 lg:hidden">
          <div className="space-y-3">
            {NAV_ITEMS.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenus}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
                >
                  {item.label}
                </Link>
              ) : (
                <div key={item.label} className="space-y-1">
                  <div className="px-3 text-xs font-semibold uppercase tracking-wider text-[#E8DCC8]/70">
                    {item.label}
                  </div>
                  {item.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={closeMenus}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-white"
                    >
                      <Compass className="h-3.5 w-3.5 text-[#E8DCC8]" />
                      {child.label}
                    </Link>
                  ))}
                </div>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}
