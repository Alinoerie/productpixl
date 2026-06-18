"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { LogOut, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function UserMenu() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { data: session } = useSession() ?? {};
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  if (!mounted) {
    return (
      <>
        <div className="hidden md:inline-flex h-9 items-center justify-center px-4 text-sm font-medium text-[var(--text)] border border-[var(--border)] rounded-full">
          &nbsp;
        </div>
        <div className="bg-[var(--amber)] h-9 w-[88px] rounded-full" />
      </>
    );
  }

  if (!session?.user) {
    return (
      <>
        <Link
          href="/login"
          className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[var(--text)] border border-[var(--border)] rounded-full hover:bg-[var(--bg-2)] transition-colors"
        >
          Sign in
        </Link>
        <Link
          href="/login"
          className="bg-[var(--amber)] text-black rounded-full px-5 py-2 text-sm font-semibold hover:bg-[var(--amber-dark)] transition-colors"
        >
          Get started
        </Link>
      </>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg-2)] transition-colors hover:border-[var(--accent)]/50"
        aria-label="Account menu"
        aria-expanded={open}
      >
        {session.user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={session.user.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <User className="h-4 w-4 text-[var(--muted-fg)]" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-lg)] py-1 z-50">
          <div className="px-3 py-2 border-b border-[var(--border)]">
            <p className="text-sm font-medium truncate">{session.user.name ?? "Account"}</p>
            <p className="text-xs text-[var(--muted-fg)] truncate">{session.user.email}</p>
          </div>
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--muted)] transition-colors"
          >
            Account
          </Link>
          <Link
            href="/studio"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-[var(--text)] hover:bg-[var(--muted)] transition-colors"
          >
            Dashboard
          </Link>
          <hr className="my-1 border-[var(--border)]" />
          <button
            type="button"
            onClick={() => { setOpen(false); void signOut({ callbackUrl: "/" }); }}
            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-[var(--muted)] transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
