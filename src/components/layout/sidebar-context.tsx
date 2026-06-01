"use client";

import { createContext, useContext, useState } from "react";
import { SidebarSimple } from "@phosphor-icons/react";

const SidebarContext = createContext({
  collapsed: false,
  toggle: () => {},
  mobileOpen: false,
  openMobile: () => {},
  closeMobile: () => {},
});

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("pp-sidebar-collapsed") === "1";
  });
  const [mobileOpen, setMobileOpen] = useState(false);

  function toggle() {
    setCollapsed((value) => {
      const next = !value;
      localStorage.setItem("pp-sidebar-collapsed", next ? "1" : "0");
      return next;
    });
  }

  return (
    <SidebarContext.Provider
      value={{
        collapsed,
        toggle,
        mobileOpen,
        openMobile: () => setMobileOpen(true),
        closeMobile: () => setMobileOpen(false),
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}

export function SidebarToggle() {
  const { collapsed, toggle } = useSidebar();

  return (
    <button
      type="button"
      onClick={toggle}
      className="hidden min-h-11 items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] md:inline-flex"
      aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
    >
      {collapsed ? <SidebarSimple className="h-4 w-4" weight="regular" /> : <SidebarSimple className="h-4 w-4" weight="regular" style={{ transform: "scaleX(-1)" }} />}
      {collapsed ? "Expand" : "Collapse"}
    </button>
  );
}
