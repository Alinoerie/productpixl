"use client";

import { useState } from "react";
import Link from "next/link";
import { ProjectsBulkActions } from "@/components/projects/projects-bulk-actions";
import { DashboardProjectCard } from "@/components/dashboard/dashboard-project-card";
import { cn } from "@/lib/utils";
import { formatProductStatus, statusBadgeClass } from "@/lib/status-labels";
import { getMarketplace, type MarketplaceId } from "@/lib/marketplaces";
import { CalendarBlank, CaretRight } from "@phosphor-icons/react/dist/ssr";

type ProjectItem = {
  id: string;
  name: string;
  status: string;
  marketplace: string;
  createdAt: Date;
  hasCopy: boolean;
  hasImages: boolean;
  thumbs: { id: string; imageUrl: string | null }[];
};

export function ProjectsSelectableGrid({
  products,
  viewMode = "grid",
}: {
  products: ProjectItem[];
  viewMode?: "grid" | "list";
}) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function selectAll() {
    setSelected(products.map((p) => p.id));
  }

  function deselectAll() {
    setSelected([]);
  }

  const allVisibleSelected = products.length > 0 && products.every((p) => selected.includes(p.id));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <ProjectsBulkActions selectedIds={selected} onClear={() => setSelected([])} />
        <div className="ml-auto flex items-center gap-2">
          <input
            type="checkbox"
            checked={allVisibleSelected}
            onChange={() => (allVisibleSelected ? deselectAll() : selectAll())}
            aria-label={allVisibleSelected ? "Deselect all visible" : "Select all visible"}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          <span className="text-xs text-[var(--muted-fg)]">
            {allVisibleSelected ? "All visible selected" : "Select all visible"}
          </span>
        </div>
      </div>
      {viewMode === "list" ? (
        <ul
          className="divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]"
          aria-label="Projects — list view"
        >
          {products.map((p) => {
            const checked = selected.includes(p.id);
            const mp = getMarketplace(p.marketplace as MarketplaceId);
            return (
              <li
                key={p.id}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 transition-colors hover:bg-[var(--bg-subtle)] sm:gap-4 sm:px-4",
                  checked && "bg-[var(--accent-soft)]"
                )}
              >
                <label className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--card)]">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(p.id)}
                    aria-label={`Select ${p.name}`}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                </label>
                {/* Thumbnail (first image) */}
                <div className="hidden h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] sm:block">
                  {p.thumbs.find((t) => t.imageUrl)?.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.thumbs.find((t) => t.imageUrl)!.imageUrl ?? undefined}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[10px] text-[var(--muted-fg)]">
                      —
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${p.id}`}
                    className="block truncate text-sm font-semibold text-[var(--foreground)] hover:text-[var(--accent)]"
                  >
                    {p.name}
                  </Link>
                  <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted-fg)]">
                    <span aria-hidden>{mp.flag}</span>
                    <span>{mp.label}</span>
                    <span aria-hidden>·</span>
                    <CalendarBlank className="h-3 w-3" />
                    <time dateTime={new Date(p.createdAt).toISOString()}>
                      {new Date(p.createdAt).toLocaleDateString()}
                    </time>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium",
                      p.hasImages ? "text-[var(--success)]" : "text-[var(--muted-fg)]"
                    )}
                  >
                    {p.hasImages ? "Images" : "No images"}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium",
                      p.hasCopy ? "text-[var(--teal)]" : "text-[var(--muted-fg)]"
                    )}
                  >
                    {p.hasCopy ? "Copy" : "No copy"}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold",
                      statusBadgeClass(p.status)
                    )}
                  >
                    {formatProductStatus(p.status)}
                  </span>
                  <Link
                    href={`/products/${p.id}`}
                    className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                    aria-label={`Open ${p.name}`}
                  >
                    <CaretRight className="h-4 w-4" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => {
            const checked = selected.includes(p.id);
            return (
              <div key={p.id} className="relative">
                <div className="absolute left-3 top-3 z-10 rounded-md bg-[var(--card)]/90 p-1 shadow-sm backdrop-blur-sm">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(p.id)}
                    aria-label={`Select ${p.name}`}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                </div>
                <DashboardProjectCard {...p} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
