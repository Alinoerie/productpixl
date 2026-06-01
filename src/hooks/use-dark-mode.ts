"use client";

import { useEffect, useState } from "react";

/**
 * Dark mode toggle with localStorage persistence and system preference detection.
 *
 * Resolution order on mount:
 * 1. localStorage["productpixl-theme"] if set
 * 2. prefers-color-scheme media query
 * 3. Default: "light"
 *
 * SSR-safe: returns "light" on the server; applies the class on first client effect.
 */
export type Theme = "light" | "dark";

export function useDarkMode(): {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
  ready: boolean;
} {
  const [theme, setThemeState] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  // On mount: read stored value or system preference, apply class to <html>
  useEffect(() => {
    const stored = (typeof window !== "undefined"
      ? window.localStorage.getItem("productpixl-theme")
      : null) as Theme | null;
    let initial: Theme = "light";
    if (stored === "light" || stored === "dark") {
      initial = stored;
    } else if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ) {
      initial = "dark";
    }
    setThemeState(initial);
    applyClass(initial);
    setReady(true);
  }, []);

  // Apply class to <html> whenever theme changes
  useEffect(() => {
    if (!ready) return;
    applyClass(theme);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("productpixl-theme", theme);
    }
  }, [theme, ready]);

  // Listen for system preference changes (only when no explicit user choice)
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      const stored = window.localStorage.getItem("productpixl-theme");
      if (stored === "light" || stored === "dark") return; // user override
      const next: Theme = e.matches ? "dark" : "light";
      setThemeState(next);
    };
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const setTheme = (t: Theme) => setThemeState(t);
  const toggle = () => setThemeState((t) => (t === "dark" ? "light" : "dark"));

  return { theme, setTheme, toggle, ready };
}

function applyClass(theme: Theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  } else {
    root.classList.remove("dark");
    root.style.colorScheme = "light";
  }
}
