"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Archive, CircleNotch } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

/**
 * Lane C — per-project archive toggle. Sits on /products/[id] next to the
 * existing delete button. PATCH /api/products/[id] with { archived: bool }
 * flips the project in/out of the archived bucket that the /projects list
 * filters out by default.
 */
export function ProductArchiveButton({
  productId,
  archived,
}: {
  productId: string;
  archived: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [optimistic, setOptimistic] = useState(archived);

  async function toggle() {
    const next = !optimistic;
    setOptimistic(next);
    setError(null);
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ archived: next }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setOptimistic(archived);
        setError(data.error ?? "Could not update project");
        return;
      }
      startTransition(() => router.refresh());
    } catch (err) {
      setOptimistic(archived);
      setError(err instanceof Error ? err.message : "Network error");
    }
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => void toggle()}
        disabled={isPending}
        aria-pressed={optimistic}
      >
        {isPending ? (
          <CircleNotch className="h-4 w-4 animate-spin" />
        ) : (
          <Archive className="h-4 w-4" />
        )}
        {optimistic ? "Unarchive" : "Archive"}
      </Button>
      {error ? (
        <p className="text-[11px] text-[var(--error)]" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
