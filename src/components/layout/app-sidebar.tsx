"use client";

import { useEffect, useState } from "react";
import type { BrandSummary } from "@/lib/brands";
import { SidebarNavContent } from "@/components/layout/sidebar-nav-content";
import { useSidebar } from "@/components/layout/sidebar-context";
import { cn } from "@/lib/utils";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const fn = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return isMobile;
}

export function AppSidebar({
  brands,
  activeBrandId,
  initialCredits,
  studioLocked,
  projectCount = 0,
}: {
  brands: BrandSummary[];
  activeBrandId: string;
  initialCredits: number;
  studioLocked: boolean;
  projectCount?: number;
}) {
  const { collapsed, mobileOpen, closeMobile } = useSidebar();
  const isMobile = useIsMobile();

  // Lock body scroll when mobile overlay is open
  useEffect(() => {
    if (!isMobile || !mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [isMobile, mobileOpen]);

  // Close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") closeMobile(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [mobileOpen, closeMobile]);

  const sharedProps = { brands, activeBrandId, initialCredits, projectCount, studioLocked };

  // Mobile: persistent icon-only rail (72px), never collapsed label shown in the rail
  // Desktop: controlled by `collapsed` state
  const desktopCollapsed = collapsed;

  return (
    <>
      {/* Desktop sidebar — in layout flow, hidden on mobile */}
      <aside
        className={cn(
          "sticky top-0 h-[100dvh] shrink-0 z-10 hidden flex-col border-r border-[var(--border)] bg-[var(--card)] transition-[width] duration-200",
          "md:flex",
          desktopCollapsed ? "md:w-[72px]" : "md:w-64"
        )}
      >
        <SidebarNavContent
          {...sharedProps}
          collapsed={desktopCollapsed}
        />
      </aside>

      {/* Mobile overlay — slides in when mobileOpen */}
      {isMobile && mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-[19] bg-black/40"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <aside
            className="fixed inset-y-0 left-0 z-[20] flex w-64 flex-col border-r border-[var(--border)] bg-[var(--card)] shadow-[0_8px_32px_rgba(0,0,0,0.18)]"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <SidebarNavContent
              {...sharedProps}
              collapsed={false}
              onNavigate={closeMobile}
            />
          </aside>
        </>
      )}
    </>
  );
}
