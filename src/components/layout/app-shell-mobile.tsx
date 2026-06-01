"use client";

import type { BrandSummary } from "@/lib/brands";
import { AppShellBottomNav } from "@/components/layout/app-shell-nav";
import { useSidebar } from "@/components/layout/sidebar-context";

export function AppShellMobileChrome({
  studioLocked,
}: {
  brands: BrandSummary[];
  activeBrandId: string;
  initialCredits: number;
  projectCount: number;
  studioLocked: boolean;
}) {
  const { mobileOpen, openMobile, closeMobile } = useSidebar();

  return (
    <AppShellBottomNav
      studioLocked={studioLocked}
      onOpenMenu={mobileOpen ? closeMobile : openMobile}
    />
  );
}
