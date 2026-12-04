"use client";

import React, { useEffect, useState } from "react";
import { SiteConfigProvider } from "./site-config-provider";
import { PlannerProvider } from "./planner-provider";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { CommandSearch } from "./command-search";
import { PlannerDrawer } from "./planner-drawer";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SiteConfigProvider>
      <PlannerProvider>
        <div className="flex min-h-screen flex-col">
          <SiteHeader onOpenSearch={() => setSearchOpen(true)} />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CommandSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
          <PlannerDrawer />
        </div>
      </PlannerProvider>
    </SiteConfigProvider>
  );
}
