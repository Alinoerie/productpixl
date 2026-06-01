"use client";

import { Sun, Moon } from "@phosphor-icons/react";
import { useDarkMode } from "@/hooks/use-dark-mode";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Manual dark/light toggle button.
 * - Reads/writes localStorage["productpixl-theme"]
 * - Falls back to prefers-color-scheme on first visit
 * - Renders as an icon-only button for nav use
 */
export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggle, ready } = useDarkMode();

  // Avoid hydration mismatch: render neutral state until mount
  const isDark = ready ? theme === "dark" : false;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-bg-subtle active:scale-[0.97] ${className}`}
    >
      {isDark ? (
        <Sun size={18} weight="regular" />
      ) : (
        <Moon size={18} weight="regular" />
      )}
    </button>
  );
}
