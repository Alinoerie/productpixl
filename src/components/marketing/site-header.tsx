"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function SiteHeader({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Floating pill: shrinks to a smaller pill when user has scrolled past the hero
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <div
          className={[
            "mx-auto flex items-center justify-between transition-all duration-300 ease-out",
            scrolled
              ? "mt-3 max-w-5xl px-4 h-12 rounded-full backdrop-blur-md border border-border bg-bg/80 shadow-sm"
              : "max-w-7xl px-4 h-16 border-b border-border bg-bg",
          ].join(" ")}
        >
          {/* Left: hamburger (mobile, logged-out only) */}
          {!isLoggedIn ? (
            <button
              className="md:hidden p-2 text-ink"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X size={24} weight="light" />
              ) : (
                <List size={24} weight="light" />
              )}
            </button>
          ) : (
            <div className="w-10 md:hidden" />
          )}

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <LogoMark />
            <span className="text-lg font-semibold text-ink">ProductPixl</span>
          </Link>

          {/* Balance spacer (mobile, logged-out only) */}
          {!isLoggedIn && <div className="w-10 md:hidden" />}

          {/* Right: CTAs */}
          <div className="flex items-center gap-2 md:gap-3">
            <ThemeToggle className="hidden md:inline-flex" />
            {isLoggedIn ? (
              <Link
                href="/studio"
                className="rounded-full px-5 py-2 text-sm font-semibold text-accent-fg bg-accent transition-colors hover:bg-accent-hover active:scale-[0.98]"
              >
                Go to Studio
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-ink rounded-full border border-border transition-colors hover:bg-bg-subtle"
                >
                  Sign in
                </Link>
                <Link
                  href="/login"
                  className="rounded-full px-4 md:px-5 py-2 text-sm font-semibold text-accent-fg bg-accent transition-colors hover:bg-accent-hover active:scale-[0.98]"
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Mobile menu — logged-out only */}
      {!isLoggedIn && mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 z-40 border-t border-border bg-bg px-4 py-6 flex flex-col gap-4">
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="text-sm font-medium text-ink py-2 border-b border-border"
          >
            Sign in
          </Link>
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-center text-accent-fg bg-accent transition-colors active:scale-[0.98]"
          >
            Get started
          </Link>
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-text-muted">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      )}
    </>
  );
}

function LogoMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="6" className="fill-accent" />
      <path
        d="M10 8h7a4 4 0 010 8h-3v8h-4V8z"
        fill="white"
      />
    </svg>
  );
}
