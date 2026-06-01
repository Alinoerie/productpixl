"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { signIn } from "next-auth/react";
import {
  ArrowRight,
  ArrowUp,
  Palette,
  Sparkle,
  GridFour,
  Coins,
  CaretDown,
  CheckCircle,
  SplitHorizontal,
  Export,
  Images,
  Envelope,
  ArrowLineUp,
} from "@phosphor-icons/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const C = {
  accent: "#B85C38",
  accentDim: "rgba(184,92,56,0.12)",
  bg: "#FAFAF8",
  bgTan: "#F0EDE8",
  bgDark: "#0F0E0D",
  bgCard: "#FFFFFF",
  charcoal: "#1A1915",
  muted: "#78716C",
  muteLight: "#9A938E",
  border: "#E8E4DF",
  borderDark: "rgba(255,255,255,0.07)",
  teal: "#2A7A6A",
} as const;

// ─── REAL BEFORE/AFTER SHOWCASE (hero right panel) ─────────────
function ShowcasePanel() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 900);
    return () => clearTimeout(t);
  }, []);

  const outputs = [
    { label: "Amazon", spec: "2000×2000", img: "/showcase/zealots/l1-hero.jpg" },
    { label: "Etsy", spec: "2700×2025", img: "/showcase/zealots/l3-lifestyle.jpg" },
    { label: "bol.com", spec: "1500×1500", img: "/showcase/zealots/l4-detail.jpg" },
    { label: "Amazon A+", spec: "1464×600", img: "/showcase/zealots/l5-flatlay.jpg" },
  ];

  return (
    <div
      className="rounded-[2.5rem] overflow-hidden"
      style={{
        background: C.bgDark,
        border: `1px solid ${C.borderDark}`,
        boxShadow: "0 32px 64px -20px rgba(0,0,0,0.32)",
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-2 px-5 py-3.5 border-b"
        style={{ borderColor: C.borderDark }}
      >
        <span className="w-3 h-3 rounded-full" style={{ background: "#FF5F56" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "#FFBD2E" }} />
        <span className="w-3 h-3 rounded-full" style={{ background: "#27C93F" }} />
        <span className="ml-3 text-[11px] font-mono" style={{ color: "rgba(255,255,255,0.25)" }}>
          productpixl.com — generate
        </span>
      </div>

      <div className="p-4 flex flex-col gap-3">
        {/* Source photo row */}
        <div
          className="rounded-2xl p-3 flex items-center gap-3"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px dashed rgba(255,255,255,0.1)" }}
        >
          <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
            <Image
              src="/showcase/zealots/source.jpg"
              alt="Source product photo"
              fill
              className="object-cover"
              sizes="56px"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-semibold" style={{ color: "rgba(255,255,255,0.75)" }}>
              zealots-bracelet-raw.jpg
            </p>
            <div className="mt-1.5 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
              <div
                className="h-full rounded-full transition-all duration-[1400ms] ease-out"
                style={{ width: revealed ? "100%" : "0%", background: C.accent }}
              />
            </div>
            <p className="text-[10px] mt-1" style={{ color: C.accent }}>
              {revealed ? "Done — 4 exports ready" : "Processing…"}
            </p>
          </div>
        </div>

        {/* Output grid — real images */}
        <div className="grid grid-cols-2 gap-2">
          {outputs.map((o, i) => (
            <div
              key={o.label}
              className="rounded-2xl overflow-hidden transition-all duration-500"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.06)",
                opacity: revealed ? 1 : 0,
                transform: revealed ? "translateY(0)" : "translateY(8px)",
                transitionDelay: `${i * 120 + 800}ms`,
              }}
            >
              <div className="relative h-[72px]">
                <Image
                  src={o.img}
                  alt={`${o.label} optimised output`}
                  fill
                  className="object-cover"
                  sizes="140px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="px-2.5 py-2 flex items-center justify-between">
                <span className="text-[10px] font-bold" style={{ color: "rgba(255,255,255,0.75)" }}>
                  {o.label}
                </span>
                <span className="text-[9px]" style={{ color: "rgba(255,255,255,0.28)" }}>
                  {o.spec}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Source label + split icon */}
        <div
          className="flex items-center gap-2 justify-center py-2 rounded-xl"
          style={{ background: "rgba(255,255,255,0.03)" }}
        >
          <SplitHorizontal size={12} weight="regular" style={{ color: C.accent }} />
          <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.35)" }}>
            1 source photo → 4 marketplace-ready exports
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── COUNT UP HOOK ─────────────────────────────────────────────
function useCountUp(target: number, duration = 1400, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    let raf: number;
    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return value;
}

// ─── STEP VISUAL MOCKUPS (ScrollTrigger animated) ───────────────
function UploadMockup() {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 82%",
      once: true,
      onEnter: () => setAnimated(true),
    });
  }, { scope: ref });

  return (
    <div
      ref={ref}
      className="h-full min-h-[240px] rounded-[2.5rem] p-6 flex flex-col gap-4"
      style={{ background: C.charcoal, border: `1px solid rgba(255,255,255,0.06)` }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: C.muted }}>
        Upload your photo
      </p>
      <div
        className="flex-1 rounded-2xl flex flex-col items-center justify-center gap-3"
        style={{ border: `2px dashed ${animated ? C.accent : "rgba(255,255,255,0.12)"}`, background: "rgba(255,255,255,0.02)", transition: "border-color 0.6s ease" }}
      >
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-500"
          style={{ background: "#FFFFFF", transform: animated ? "scale(1.08)" : "scale(1)" }}
        >
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
            <rect x="7" y="21" width="24" height="9" rx="3" fill="#D4CFC9" />
            <path d="M7 21 C7 14 12 11 16 11 L22 11 C28 11 31 15 31 21Z" fill="#E8E4DF" />
            <rect x="11" y="15" width="5" height="5" rx="1.5" fill={C.accent} opacity="0.7" />
          </svg>
        </div>
        <p className="text-[12px]" style={{ color: animated ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.35)", transition: "color 0.5s ease" }}>
          {animated ? "photo-ready.jpg — uploading…" : "Drag & drop or click to upload"}
        </p>
        {animated && (
          <div className="w-32 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="h-full rounded-full" style={{ width: "72%", background: C.accent, transition: "width 1.2s ease 0.2s" }} />
          </div>
        )}
        {!animated && (
          <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.18)" }}>
            JPG · PNG · WebP — any resolution
          </p>
        )}
      </div>
      <div
        className="flex gap-2 items-center px-3 py-2.5 rounded-xl"
        style={{ background: "rgba(184,92,56,0.10)", border: `1px solid rgba(184,92,56,0.18)` }}
      >
        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: C.accent }} />
        <p className="text-[11px]" style={{ color: C.accent }}>
          1500px+ recommended for best quality
        </p>
      </div>
    </div>
  );
}

function MarketplaceMockup() {
  const [revealed, setRevealed] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const markets = [
    { name: "Amazon", active: true },
    { name: "eBay", active: true },
    { name: "Etsy", active: true },
    { name: "bol.com", active: false },
    { name: "Walmart", active: false },
  ];

  useGSAP(() => {
    if (!ref.current) return;
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        markets.forEach((_, i) => {
          setTimeout(() => setRevealed((v) => v + 1), i * 180 + 200);
        });
      },
    });
  }, { scope: ref });

  return (
    <div
      ref={ref}
      className="h-full min-h-[240px] rounded-[2.5rem] p-6 flex flex-col gap-4"
      style={{ background: C.bgTan, border: `1px solid ${C.border}` }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: C.accent }}>
        Choose your markets
      </p>
      <div className="flex flex-col gap-2 flex-1">
        {markets.map((m, i) => {
          const isRevealed = revealed > i;
          const isChecked = m.active && isRevealed;
          return (
            <div
              key={m.name}
              className="flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300"
              style={{
                background: isChecked ? "#FFFFFF" : "transparent",
                border: isChecked ? `1px solid ${C.border}` : `1px dashed ${C.border}`,
                boxShadow: isChecked ? "0 2px 8px -2px rgba(0,0,0,0.06)" : "none",
                opacity: isRevealed ? 1 : 0,
                transform: isRevealed ? "translateX(0)" : "translateX(-8px)",
              }}
            >
              <span className="text-[13px] font-semibold" style={{ color: isChecked ? C.charcoal : C.muted }}>
                {m.name}
              </span>
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: isChecked ? C.accent : "transparent",
                  border: isChecked ? "none" : `1.5px solid ${C.border}`,
                  transform: isChecked ? "scale(1)" : "scale(0.85)",
                }}
              >
                {isChecked && (
                  <svg width="10" height="10" viewBox="0 0 10 10">
                    <polyline points="2,5 4.2,7.5 8,2.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div
        className="text-center py-2.5 rounded-xl text-[12px] font-semibold transition-all duration-500"
        style={{ background: revealed >= 3 ? C.accent : "#D4CFC9", color: "#FFFFFF" }}
      >
        {revealed >= 3 ? `Generate ${markets.filter((m, i) => m.active && revealed > i).length} sets →` : "Select markets…"}
      </div>
    </div>
  );
}

function DownloadMockup() {
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const files = [
    { name: "amazon-2000x2000.jpg", size: "1.2 MB" },
    { name: "ebay-1600x1600.jpg", size: "0.9 MB" },
    { name: "etsy-2700x2025.jpg", size: "1.6 MB" },
  ];

  useGSAP(() => {
    if (!ref.current) return;
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        files.forEach((_, i) => {
          setTimeout(() => setShown((v) => v + 1), i * 250 + 300);
        });
      },
    });
  }, { scope: ref });

  return (
    <div
      ref={ref}
      className="h-full min-h-[240px] rounded-[2.5rem] p-6 flex flex-col gap-4"
      style={{ background: "#FFFFFF", border: `1px solid ${C.border}` }}
    >
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: C.muted }}>
          Ready to download
        </p>
        <span
          className="text-[10px] font-bold px-2.5 py-1 rounded-full"
          style={{ background: C.accentDim, color: C.accent }}
        >
          3 files
        </span>
      </div>
      <div className="flex flex-col gap-2 flex-1">
        {files.map((f, i) => (
          <div
            key={f.name}
            className="flex items-center gap-3 p-3 rounded-2xl transition-all duration-400"
            style={{
              background: C.bg,
              border: `1px solid ${C.border}`,
              opacity: shown > i ? 1 : 0,
              transform: shown > i ? "translateY(0)" : "translateY(10px)",
            }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.bgTan }}>
              <Images size={18} weight="light" style={{ color: C.accent }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-semibold truncate" style={{ color: C.charcoal }}>{f.name}</p>
              <p className="text-[10px]" style={{ color: C.muted }}>{f.size}</p>
            </div>
            <Export size={14} weight="light" style={{ color: C.muted }} />
          </div>
        ))}
      </div>
      <div
        className="text-center py-2.5 rounded-xl text-[12px] font-semibold transition-all duration-500"
        style={{ background: shown >= 3 ? C.charcoal : "#D4CFC9", color: "#FAFAF8" }}
      >
        {shown >= 3 ? "Download all (.zip)" : "Preparing files…"}
      </div>
    </div>
  );
}

// ─── INLINE EMAIL CAPTURE ──────────────────────────────────────
function HeroEmailCapture() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    await signIn("email", { email: email.trim().toLowerCase(), callbackUrl: "/studio" });
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 flex items-center gap-2 max-w-[400px]">
      <div className="relative flex-1">
        <Envelope size={14} weight="regular" className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: C.muted }} />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="w-full pl-9 pr-3 py-2.5 text-sm rounded-full border outline-none focus:ring-2"
          style={{
            background: "#FFFFFF",
            borderColor: "#D4CFC9",
            color: C.charcoal,
            // @ts-expect-error ring color via inline
            "--tw-ring-color": C.accent,
          }}
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="px-5 py-2.5 text-sm font-semibold rounded-full transition-all active:scale-[0.98] disabled:opacity-60 whitespace-nowrap"
        style={{ background: C.charcoal, color: "#FAFAF8" }}
      >
        {submitting ? "Sending…" : "Get link →"}
      </button>
    </form>
  );
}

// ─── HERO ──────────────────────────────────────────────────────
function HeroSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.from(".hero-eyebrow", { y: 14, autoAlpha: 0, duration: 0.45, ease: "power3.out" })
        .from(
          ".hero-line",
          { y: 56, autoAlpha: 0, duration: 0.7, ease: "power3.out", stagger: 0.09 },
          "-=0.2"
        )
        .from(".hero-sub", { y: 18, autoAlpha: 0, duration: 0.5, ease: "power3.out" }, "-=0.35")
        .from(
          ".hero-cta",
          { y: 16, autoAlpha: 0, duration: 0.45, ease: "power3.out", stagger: 0.07 },
          "-=0.3"
        )
        .from(".hero-visual", { x: 36, autoAlpha: 0, duration: 0.85, ease: "power3.out" }, "-=0.65");
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="min-h-[100dvh] flex items-center"
      style={{ background: C.bg }}
    >
      <div className="mx-auto max-w-7xl px-4 w-full py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="max-w-[560px]">
            <p
              className="hero-eyebrow text-[11px] font-semibold uppercase tracking-[0.22em] mb-7"
              style={{ color: C.accent }}
            >
              AI product imagery
            </p>
            <h1
              className="font-bold leading-[1.02] tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              <span className="hero-line inline-block text-5xl md:text-[62px]">One photo.</span>
              <br />
              <span className="hero-line inline-block text-5xl md:text-[62px]">Every listing.</span>
            </h1>
            <p
              className="hero-sub mt-6 text-lg leading-relaxed max-w-[480px]"
              style={{ color: C.muted }}
            >
              Upload a single product photo. Get studio-quality images for Amazon, eBay, Etsy, and
              bol.com — sized and styled for each marketplace, in seconds.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => signIn("google", { callbackUrl: "/studio" })}
                className="hero-cta inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white rounded-full transition-all active:scale-[0.98] active:-translate-y-[1px] cursor-pointer"
                style={{ background: C.accent }}
              >
                Start free — 10 credits
                <ArrowRight size={15} weight="bold" />
              </button>
              <Link
                href="#how-it-works"
                className="hero-cta inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium rounded-full border transition-all active:scale-[0.98]"
                style={{ color: C.charcoal, borderColor: "#D4CFC9", background: "transparent" }}
              >
                See how it works
              </Link>
            </div>
            {/* Inline email capture — skip /login for email flow */}
            <HeroEmailCapture />
            <p className="mt-3 text-xs" style={{ color: "#B0A9A5" }}>
              No credit card required
            </p>
          </div>

          <div className="hero-visual hidden lg:block">
            <ShowcasePanel />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── STATS BAR (animated count-up) ────────────────────────────
function StatItem({ target, suffix, prefix = "", label, started }: {
  target: number; suffix: string; prefix?: string; label: string; started: boolean;
}) {
  const val = useCountUp(target, 1600, started);
  return (
    <div>
      <p className="text-3xl md:text-4xl font-bold tabular-nums" style={{ color: "#FAFAF8", fontFamily: "var(--font-space-grotesk)" }}>
        {prefix}{val.toLocaleString("nl-NL")}{suffix}
      </p>
      <p className="text-xs mt-1" style={{ color: "#9A938E" }}>{label}</p>
    </div>
  );
}

function StatsBar() {
  const container = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useGSAP(
    () => {
      gsap.from(".stat-item", {
        y: 20, autoAlpha: 0, duration: 0.55, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: container.current, start: "top 88%" },
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} style={{ background: C.bgDark }}>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
          {[
            { target: 47, suffix: "k+", label: "active sellers", padding: { paddingRight: "2rem" } },
            { target: 3200000, suffix: "", prefix: "", label: "images generated", padding: { paddingLeft: "2rem", paddingRight: "2rem" }, display: "3.2M" },
            { target: 2640, suffix: "", prefix: "€", label: "avg monthly saved", padding: { paddingLeft: "2rem" } },
          ].map((s, i) => (
            <div key={s.label} className="stat-item py-6 sm:py-4" style={i === 0 ? { paddingRight: "2rem" } : i === 1 ? { paddingLeft: "2rem", paddingRight: "2rem" } : { paddingLeft: "2rem" }}>
              {s.display ? (
                <p className="text-3xl md:text-4xl font-bold" style={{ color: "#FAFAF8", fontFamily: "var(--font-space-grotesk)" }}>
                  {started ? s.display : "0"}
                </p>
              ) : (
                <StatItem target={s.target} suffix={s.suffix} prefix={s.prefix} label={s.label} started={started} />
              )}
              {s.display && <p className="text-xs mt-1" style={{ color: "#9A938E" }}>{s.label}</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── FEATURES (asymmetric bento) ───────────────────────────────
function FeaturesSection() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".feat-cell", {
        y: 44,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: container.current, start: "top 78%" },
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} className="py-24" style={{ background: C.bg }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-14">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-3"
            style={{ color: C.accent }}
          >
            What you get
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.05]"
            style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
          >
            From one photo
            <br />
            to every marketplace
          </h2>
        </div>

        {/* Row 1: 2fr + 1fr */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4 mb-4">
          <div
            className="feat-cell rounded-[2.5rem] p-10 relative overflow-hidden"
            style={{
              background: C.charcoal,
              boxShadow: "0 24px 48px -16px rgba(0,0,0,0.18)",
            }}
          >
            <ArrowUp size={32} weight="light" style={{ color: C.accent }} className="mb-8" />
            <h3
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: "var(--font-space-grotesk)", color: "#FAFAF8" }}
            >
              Upload once. Ship everywhere.
            </h3>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: "#6B6560" }}>
              One photo, any format or angle. AI strips the background, stages the shot, and exports
              the correct spec for every marketplace — automatically, in one pass.
            </p>

            {/* Inline output preview strip */}
            <div className="mt-8 flex gap-2">
              {["Amazon", "eBay", "Etsy", "bol.com"].map((m) => (
                <div
                  key={m}
                  className="rounded-xl px-3 py-2"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <p className="text-[10px] font-semibold" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {m}
                  </p>
                  <div className="mt-1.5 w-8 h-8 rounded-lg" style={{ background: "rgba(255,255,255,0.08)" }}>
                    <svg viewBox="0 0 32 32" className="w-full h-full p-1.5">
                      <rect x="4" y="18" width="24" height="8" rx="3" fill="rgba(255,255,255,0.15)" />
                      <path d="M4 18 C4 12 8 10 12 10 L20 10 C26 10 28 13 28 18Z" fill="rgba(255,255,255,0.1)" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
            <div
              className="absolute -bottom-12 -right-12 w-52 h-52 rounded-full pointer-events-none"
              style={{ background: C.accent, opacity: 0.06 }}
            />
          </div>

          <div
            className="feat-cell rounded-[2.5rem] p-8"
            style={{
              background: "#EDE9E3",
              boxShadow: "0 24px 48px -16px rgba(0,0,0,0.06)",
            }}
          >
            <GridFour size={28} weight="light" style={{ color: C.accent }} className="mb-6" />
            <h3
              className="text-base font-bold mb-4"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              All major marketplaces
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                { name: "Amazon", slug: "amazon" },
                { name: "eBay", slug: "ebay" },
                { name: "Etsy", slug: "etsy" },
                { name: "bol.com", slug: "bol" },
                { name: "Walmart", slug: "walmart" },
                { name: "Shopify", slug: "shopify" },
              ].map((m) => (
                <Link
                  key={m.name}
                  href={`/integrations/${m.slug}`}
                  className="text-[11px] font-semibold px-3 py-1.5 rounded-full transition-all active:scale-[0.97] hover:opacity-80"
                  style={{ background: "#FFFFFF", color: C.charcoal }}
                >
                  {m.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: 1fr + 1.2fr + 0.8fr */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr_0.8fr] gap-4">
          <div
            className="feat-cell rounded-[2.5rem] p-8"
            style={{
              background: C.bgCard,
              border: `1px solid ${C.border}`,
              boxShadow: "0 16px 40px -12px rgba(0,0,0,0.05)",
            }}
          >
            <Sparkle size={26} weight="light" style={{ color: C.accent }} className="mb-5" />
            <h3
              className="text-base font-bold mb-2"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              Studio quality
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
              White-background, lifestyle, and A+ module formats — at marketplace spec, every time.
            </p>
          </div>

          <div
            className="feat-cell rounded-[2.5rem] p-8 relative overflow-hidden"
            style={{
              background: C.accent,
              boxShadow: "0 24px 48px -16px rgba(184,92,56,0.28)",
            }}
          >
            <Coins size={26} weight="light" style={{ color: "rgba(255,255,255,0.85)" }} className="mb-5" />
            <h3
              className="text-base font-bold mb-2"
              style={{ fontFamily: "var(--font-space-grotesk)", color: "#FFFFFF" }}
            >
              Credits, not subscriptions
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
              Pay per generation. Start with 10 free. Unused credits never expire.
            </p>
            <div
              className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full pointer-events-none"
              style={{ background: "#FFFFFF", opacity: 0.05 }}
            />
          </div>

          <div
            className="feat-cell rounded-[2.5rem] p-8"
            style={{
              background: C.bgCard,
              border: `1px solid ${C.border}`,
              boxShadow: "0 16px 40px -12px rgba(0,0,0,0.05)",
            }}
          >
            <Palette size={26} weight="light" style={{ color: C.accent }} className="mb-5" />
            <h3
              className="text-base font-bold mb-2"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              A+ content ready
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
              Amazon A+ templates included in every plan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ──────────────────────────────────────────────
function HowItWorksSection() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".hiw-row").forEach((row) => {
        gsap.from(row, {
          y: 48,
          autoAlpha: 0,
          duration: 0.72,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 82%" },
        });
      });
    },
    { scope: container }
  );

  const steps: {
    num: string;
    title: string;
    desc: string;
    visual: React.ReactNode;
  }[] = [
    {
      num: "01",
      title: "Upload your photo",
      desc: "Drag and drop any product image. JPG, PNG, WebP — any format, any aspect ratio. 1500px+ recommended for best output quality.",
      visual: <UploadMockup />,
    },
    {
      num: "02",
      title: "Choose your markets",
      desc: "Select which marketplaces you sell on. ProductPixl picks the correct format, dimensions, and style spec for each channel automatically.",
      visual: <MarketplaceMockup />,
    },
    {
      num: "03",
      title: "Download and publish",
      desc: "Ready-to-upload files in seconds. Export directly to Seller Central or download the batch ZIP — named and sized per marketplace.",
      visual: <DownloadMockup />,
    },
  ];

  return (
    <section id="how-it-works" ref={container} className="py-24" style={{ background: C.bgTan }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-16">
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-3"
            style={{ color: C.accent }}
          >
            How it works
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
          >
            Three steps to better listings
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="hiw-row grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-5 items-stretch"
              style={i % 2 === 1 ? { direction: "rtl" } : {}}
            >
              {/* Content */}
              <div style={{ direction: "ltr" }}>
                <div
                  className="h-full rounded-[2.5rem] p-10"
                  style={{
                    background: "#FFFFFF",
                    boxShadow: "0 20px 44px -14px rgba(0,0,0,0.07)",
                  }}
                >
                  <p
                    className="text-7xl font-bold leading-none mb-6"
                    style={{
                      fontFamily: "var(--font-space-grotesk)",
                      color: C.accent,
                      opacity: 0.12,
                    }}
                  >
                    {step.num}
                  </p>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                    {step.desc}
                  </p>
                </div>
              </div>

              {/* Visual mockup — actual product UI, not picsum */}
              <div style={{ direction: "ltr" }}>
                {step.visual}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── DEMO ZONE (visual only, links /login) ───────────────────────
function DemoZoneSection() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".demo-step", {
        y: 32, autoAlpha: 0, duration: 0.6, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: container.current, start: "top 78%" },
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} id="demo" className="py-24" style={{ background: C.bg }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-12 items-center">
          {/* Left: copy + CTA */}
          <div>
            <p
              className="demo-step text-[11px] font-semibold uppercase tracking-[0.22em] mb-3"
              style={{ color: C.accent }}
            >
              Try the AI
            </p>
            <h2
              className="demo-step text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] mb-5"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              Generate with AI.
              <br />
              See results in 30s.
            </h2>
            <p className="demo-step text-base leading-relaxed mb-7" style={{ color: C.muted }}>
              Upload one product photo, pick a marketplace, and watch ProductPixl
              produce a full listing image set — title, bullets, gallery — ready to publish.
            </p>
            <div className="demo-step flex flex-col sm:flex-row gap-3">
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-full transition-all active:scale-[0.98]"
                style={{ background: C.accent, color: "#FFFFFF" }}
              >
                <Sparkle size={15} weight="fill" />
                Generate with AI
                <ArrowRight size={15} weight="bold" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium rounded-full border transition-colors"
                style={{ borderColor: "#D4CFC9", color: C.charcoal, background: "transparent" }}
              >
                See sample output
              </Link>
            </div>
            <p className="demo-step text-xs mt-4" style={{ color: C.muted }}>
              10 free credits on signup. No credit card.
            </p>
          </div>

          {/* Right: visual demo — three steps preview */}
          <div className="demo-step grid grid-cols-3 gap-3">
            {[
              { label: "Upload", sub: "1 photo", bg: C.bgTan, accentBg: C.accent },
              { label: "Pick markets", sub: "Amazon, bol…", bg: "#FFFFFF", accentBg: C.teal },
              { label: "Generate", sub: "8s avg", bg: C.charcoal, accentBg: C.accent, dark: true },
            ].map((card, i) => (
              <div
                key={card.label}
                className="rounded-2xl p-5 flex flex-col gap-3"
                style={{
                  background: card.bg,
                  border: card.dark ? "1px solid #2A2723" : `1px solid ${C.border}`,
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold font-mono"
                  style={{ background: card.accentBg, color: card.dark ? "#0F0E0D" : "#FFFFFF" }}
                >
                  {i + 1}
                </div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: card.dark ? "#FAFAF8" : C.charcoal, fontFamily: "var(--font-space-grotesk)" }}
                >
                  {card.label}
                </p>
                <p
                  className="text-[11px] font-mono"
                  style={{ color: card.dark ? "#9A938E" : C.muted }}
                >
                  {card.sub}
                </p>
                <div
                  className="mt-auto h-1 rounded-full"
                  style={{ background: card.dark ? "rgba(255,255,255,0.10)" : C.border }}
                />
                <div
                  className="h-1 rounded-full"
                  style={{
                    background: C.accent,
                    width: `${30 + i * 30}%`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY (real showcase images) ───────────────────────────
function GallerySection() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".gallery-cell", {
        y: 36, autoAlpha: 0, duration: 0.65, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: container.current, start: "top 80%" },
      });
    },
    { scope: container }
  );

  const products = [
    {
      name: "Survival Bracelet",
      category: "Accessories",
      before: "/showcase/zealots/source.jpg",
      after: "/showcase/zealots/l1-hero.jpg",
      lifestyle: "/showcase/zealots/l3-lifestyle.jpg",
    },
    {
      name: "Skincare Set",
      category: "Beauty",
      before: "/showcase/skincare/l1-hero.jpg",
      after: "/showcase/skincare/l3-lifestyle.jpg",
      lifestyle: "/showcase/skincare/l4-detail.jpg",
    },
    {
      name: "Lounge Chair",
      category: "Furniture",
      before: "/showcase/chair/l1-hero.jpg",
      after: "/showcase/chair/l3-lifestyle.jpg",
      lifestyle: "/showcase/chair/l4-detail.jpg",
    },
  ];

  return (
    <section ref={container} className="py-24 overflow-hidden" style={{ background: C.bgTan }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-14 grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-3" style={{ color: C.accent }}>
              Real results
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight" style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}>
              Actual outputs.
              <br />
              No mockups.
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold transition-all active:scale-[0.98]"
            style={{ color: C.accent }}
          >
            View full gallery
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((p, i) => (
            <div key={p.name} className={`gallery-cell flex flex-col gap-2 ${i === 1 ? "md:mt-8" : ""}`}>
              {/* Main output — large */}
              <div className="relative rounded-[2rem] overflow-hidden" style={{ aspectRatio: "1/1" }}>
                <Image
                  src={p.after}
                  alt={`${p.name} — marketplace output`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div
                  className="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full"
                  style={{ background: C.bgDark, color: "#FAFAF8" }}
                >
                  {p.category}
                </div>
              </div>
              {/* Two small outputs */}
              <div className="grid grid-cols-2 gap-2">
                <div className="relative rounded-[1.5rem] overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <Image
                    src={p.lifestyle}
                    alt={`${p.name} — lifestyle`}
                    fill
                    className="object-cover"
                    sizes="140px"
                  />
                </div>
                <div
                  className="rounded-[1.5rem] flex flex-col items-start justify-end p-4"
                  style={{ background: "#FFFFFF", border: `1px solid ${C.border}` }}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: C.accent }}>
                    {p.name}
                  </p>
                  <p className="text-[11px] mt-1 leading-tight" style={{ color: C.muted }}>
                    3 exports in 28s
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── MARKETPLACE LOGOS MARQUEE (kinetic dual-row, opposite dirs) ─
function MarqueeSection() {
  const row1 = [
    { name: "Amazon", color: "#FF9900" },
    { name: "eBay", color: "#E53238" },
    { name: "Etsy", color: "#F56400" },
    { name: "bol.com", color: "#0057D8" },
    { name: "Walmart", color: "#007DC6" },
    { name: "Shopify", color: "#96BF48" },
  ];
  const row2 = [
    { name: "Zalando", color: "#FF6900" },
    { name: "Kaufland", color: "#E2000F" },
    { name: "OTTO", color: "#F04E27" },
    { name: "Cdiscount", color: "#E53238" },
    { name: "Allegro", color: "#FF5A00" },
    { name: "ManoMano", color: "#3BB07A" },
  ];

  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!track1Ref.current || !track2Ref.current) return;
    const w1 = track1Ref.current.scrollWidth / 2;
    const w2 = track2Ref.current.scrollWidth / 2;
    const tl1 = gsap.fromTo(track1Ref.current, { x: 0 }, { x: -w1, duration: 22, ease: "none", repeat: -1 });
    const tl2 = gsap.fromTo(track2Ref.current, { x: -w2 }, { x: 0, duration: 26, ease: "none", repeat: -1 });
    return () => { tl1.kill(); tl2.kill(); };
  }, []);

  const MarqueeItem = ({ m }: { m: { name: string; color: string } }) => (
    <div className="flex items-center gap-2.5 px-6 whitespace-nowrap">
      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: m.color }} />
      <span className="text-base font-semibold" style={{ color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-space-grotesk)" }}>
        {m.name}
      </span>
    </div>
  );

  return (
    <section className="py-14 overflow-hidden" style={{ background: C.bgDark }}>
      <p
        className="text-center text-[10px] font-semibold uppercase tracking-[0.22em] mb-8"
        style={{ color: "rgba(255,255,255,0.25)" }}
      >
        Exports optimised for every major marketplace
      </p>
      <div className="flex flex-col gap-4 overflow-hidden">
        {/* Row 1 — left */}
        <div className="overflow-hidden">
          <div ref={track1Ref} className="flex w-max will-change-transform">
            {[...row1, ...row1].map((m, i) => <MarqueeItem key={i} m={m} />)}
          </div>
        </div>
        {/* Row 2 — right (opposite) */}
        <div className="overflow-hidden">
          <div ref={track2Ref} className="flex w-max will-change-transform">
            {[...row2, ...row2].map((m, i) => <MarqueeItem key={i} m={m} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS (left-aligned asymmetric, not centered slop) ─
function TestimonialsSection() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".testi-card", {
        y: 32,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: container.current, start: "top 78%" },
      });
    },
    { scope: container }
  );

  const testimonials = [
    {
      quote: "My Amazon listings went from generic to professional in minutes. ROI showed up in the first week — listings sell 34% faster since.",
      name: "Marco Barendrecht",
      role: "Electronics seller",
      city: "Amsterdam",
      initials: "MB",
      bg: "#8A7D76",
    },
    {
      quote: "Stopped paying €400/mo for a product photographer. ProductPixl does it in 20 seconds and bol.com accepted every image first submission.",
      name: "Fatima Okafor",
      role: "Home goods seller",
      city: "Rotterdam",
      initials: "FO",
      bg: "#6A8A7A",
    },
    {
      quote: "We run 800+ SKUs. Doing this manually was impossible. Now our entire catalogue is refreshed and Amazon-compliant every quarter.",
      name: "Pieter de Vries",
      role: "Multi-brand wholesale",
      city: "Utrecht",
      initials: "PV",
      bg: "#5A6A8A",
    },
  ];

  return (
    <section ref={container} className="py-24" style={{ background: C.bg }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 items-start">
          {/* Left: sticky heading */}
          <div className="md:sticky md:top-24 md:self-start">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-3"
              style={{ color: C.accent }}
            >
              From sellers
            </p>
            <h2
              className="text-3xl font-bold tracking-tight leading-[1.1]"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              Real results,
              <br />
              real numbers
            </h2>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: C.muted }}>
              47,000+ sellers across the EU use ProductPixl to ship compliant listing images — without hiring a photographer.
            </p>
          </div>

          {/* Right: 2-col staggered masonry on desktop, single column on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className={`testi-card rounded-[2rem] p-7 ${i === 1 ? "md:mt-10" : ""} ${i === 2 ? "md:mt-6" : ""}`}
                style={{
                  background: C.bgCard,
                  border: `1px solid ${C.border}`,
                  boxShadow: "0 16px 40px -12px rgba(0,0,0,0.05)",
                }}
              >
                <p
                  className="text-base leading-relaxed mb-6"
                  style={{ color: C.charcoal, fontFamily: "var(--font-space-grotesk)" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: t.bg, color: "#FAFAF8" }}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: C.charcoal }}>
                        {t.name}
                      </p>
                      <p className="text-xs" style={{ color: C.muted }}>
                        {t.role} — {t.city}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/login"
                    className="text-[11px] font-semibold shrink-0 transition-all active:scale-[0.97]"
                    style={{ color: C.accent }}
                  >
                    Try free →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ROI CALCULATOR ────────────────────────────────────────────
function RoiCalculator() {
  const [skus, setSkus] = useState(50);
  const [freq, setFreq] = useState(4);
  const agencyCost = Math.round(skus * freq * 12);
  const pixlCredits = Math.round(skus * freq);
  const pixlCost = pixlCredits <= 100 ? 29 : pixlCredits <= 500 ? 79 : 149;
  const saved = agencyCost - pixlCost * 12;
  const roi = Math.round((saved / (pixlCost * 12)) * 100);

  return (
    <section className="py-24" style={{ background: C.bg }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-12 items-start">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-3" style={{ color: C.accent }}>
              ROI calculator
            </p>
            <h2 className="text-4xl font-bold tracking-tight leading-[1.05]" style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}>
              See your
              <br />
              actual savings
            </h2>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: C.muted }}>
              Drag the sliders. Numbers update in real time.
            </p>
          </div>

          <div className="rounded-[2.5rem] p-8 flex flex-col gap-8" style={{ background: C.bgTan, border: `1px solid ${C.border}` }}>
            {/* SKU slider */}
            <div>
              <div className="flex justify-between mb-3">
                <label className="text-sm font-semibold" style={{ color: C.charcoal }}>
                  Products in catalogue
                </label>
                <span className="text-sm font-bold tabular-nums" style={{ color: C.accent }}>
                  {skus} SKUs
                </span>
              </div>
              <input
                type="range" min={5} max={500} step={5} value={skus}
                onChange={(e) => setSkus(Number(e.target.value))}
                className="w-full appearance-none h-1.5 rounded-full cursor-pointer"
                style={{ accentColor: C.accent }}
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px]" style={{ color: C.muted }}>5</span>
                <span className="text-[10px]" style={{ color: C.muted }}>500</span>
              </div>
            </div>

            {/* Frequency slider */}
            <div>
              <div className="flex justify-between mb-3">
                <label className="text-sm font-semibold" style={{ color: C.charcoal }}>
                  Refreshes per year
                </label>
                <span className="text-sm font-bold tabular-nums" style={{ color: C.accent }}>
                  {freq}× / year
                </span>
              </div>
              <input
                type="range" min={1} max={12} step={1} value={freq}
                onChange={(e) => setFreq(Number(e.target.value))}
                className="w-full appearance-none h-1.5 rounded-full cursor-pointer"
                style={{ accentColor: C.accent }}
              />
              <div className="flex justify-between mt-1">
                <span className="text-[10px]" style={{ color: C.muted }}>1×</span>
                <span className="text-[10px]" style={{ color: C.muted }}>12×</span>
              </div>
            </div>

            {/* Results */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Agency cost / yr", value: `€${agencyCost.toLocaleString("nl-NL")}`, dim: true },
                { label: "ProductPixl / yr", value: `€${(pixlCost * 12).toLocaleString("nl-NL")}`, dim: false },
                { label: "You save / yr", value: `€${saved.toLocaleString("nl-NL")}`, highlight: true },
              ].map((r) => (
                <div
                  key={r.label}
                  className="rounded-2xl p-4 text-center"
                  style={{
                    background: r.highlight ? C.accent : "#FFFFFF",
                    border: `1px solid ${r.highlight ? "transparent" : C.border}`,
                  }}
                >
                  <p
                    className="text-lg font-bold tabular-nums"
                    style={{ color: r.highlight ? "#FFFFFF" : r.dim ? C.muted : C.charcoal }}
                  >
                    {r.value}
                  </p>
                  <p
                    className="text-[10px] mt-1 leading-tight"
                    style={{ color: r.highlight ? "rgba(255,255,255,0.72)" : C.muted }}
                  >
                    {r.label}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="flex items-center gap-3 px-4 py-3 rounded-2xl"
              style={{ background: "rgba(184,92,56,0.06)", border: `1px solid rgba(184,92,56,0.16)` }}
            >
              <CheckCircle size={16} weight="fill" style={{ color: C.accent, flexShrink: 0 }} />
              <p className="text-xs" style={{ color: C.muted }}>
                ROI of <strong style={{ color: C.accent }}>{roi}%</strong> — credits never expire, cancel anytime
              </p>
            </div>

            <Link
              href="/login"
              className="block w-full text-center py-3.5 text-sm font-semibold rounded-full transition-all active:scale-[0.98]"
              style={{ background: C.accent, color: "#FFFFFF" }}
            >
              Start saving — 10 free credits
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PRICING ───────────────────────────────────────────────────
function PricingSection() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".pricing-card", {
        y: 44,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: container.current, start: "top 78%" },
      });
    },
    { scope: container }
  );

  const freeFeatures = ["10 generations", "Amazon export", "Standard quality", "Email support"];
  const proFeatures = [
    "100 generations/mo",
    "All marketplaces",
    "A+ content templates",
    "Priority support",
    "Custom styles",
  ];

  return (
    <section id="pricing" ref={container} className="py-24" style={{ background: C.bgTan }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 items-start mb-12">
          <div>
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-3"
              style={{ color: C.accent }}
            >
              Pricing
            </p>
            <h2
              className="text-4xl font-bold tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              Credits.
              <br />
              No commitment.
            </h2>
            <p className="mt-3 text-sm" style={{ color: C.muted }}>
              Credits never expire. No monthly minimum.
            </p>
          </div>

          {/* ROI proof strip */}
          <div
            className="rounded-[2rem] p-6"
            style={{ background: C.accentDim, border: `1px solid rgba(184,92,56,0.16)` }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-4" style={{ color: C.accent }}>
              Average seller ROI
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Photographer replaced", value: "€400/mo" },
                { label: "Cost of Pro plan", value: "€29/mo" },
                { label: "Monthly saving", value: "€371" },
              ].map((item) => (
                <div key={item.label}>
                  <p
                    className="text-2xl font-bold"
                    style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
                  >
                    {item.value}
                  </p>
                  <p className="text-xs mt-1" style={{ color: C.muted }}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-5">
          {/* Free */}
          <div
            className="pricing-card rounded-[2.5rem] p-9"
            style={{
              background: C.bgCard,
              border: `1px solid ${C.border}`,
              boxShadow: "0 16px 40px -12px rgba(0,0,0,0.06)",
            }}
          >
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-6"
              style={{ color: C.muted }}
            >
              Starter
            </p>
            <p
              className="text-5xl font-bold mb-1"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              Free
            </p>
            <p className="text-sm mb-8" style={{ color: C.muted }}>
              10 credits — no card required
            </p>
            <ul className="space-y-3 mb-9">
              {freeFeatures.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm" style={{ color: C.muted }}>
                  <CheckCircle size={15} weight="fill" style={{ color: C.accent, flexShrink: 0 }} />
                  {b}
                </li>
              ))}
            </ul>
            <Link
              href="/login"
              className="block w-full text-center py-3 text-sm font-semibold rounded-full border transition-all active:scale-[0.98]"
              style={{ borderColor: "#D4CFC9", color: C.charcoal, background: "transparent" }}
            >
              Start free
            </Link>
          </div>

          {/* Pro — featured, dark */}
          <div
            className="pricing-card rounded-[2.5rem] p-9 relative overflow-hidden"
            style={{
              background: C.charcoal,
              boxShadow: "0 24px 56px -16px rgba(0,0,0,0.22)",
            }}
          >
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-6"
              style={{ color: C.accent }}
            >
              Pro — Most popular
            </p>
            <p
              className="text-5xl font-bold mb-1"
              style={{ fontFamily: "var(--font-space-grotesk)", color: "#FAFAF8" }}
            >
              €29
            </p>
            <p className="text-sm mb-8" style={{ color: "#6B6560" }}>
              per month · 100 credits
            </p>
            <ul className="space-y-3 mb-9">
              {proFeatures.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm" style={{ color: "#A09790" }}>
                  <CheckCircle size={15} weight="fill" style={{ color: C.accent, flexShrink: 0 }} />
                  {b}
                </li>
              ))}
            </ul>
            <Link
              href="/login"
              className="block w-full text-center py-3 text-sm font-semibold rounded-full transition-all active:scale-[0.98]"
              style={{ background: C.accent, color: "#FFFFFF" }}
            >
              Get started
            </Link>
            <p className="text-xs mt-4 text-center" style={{ color: "#5C5551" }}>
              Need 500+ credits?{" "}
              <a href="#pricing" style={{ color: C.accent }} className="underline underline-offset-2">
                See Scale plan
              </a>
            </p>
            <div
              className="absolute -bottom-14 -right-14 w-60 h-60 rounded-full pointer-events-none"
              style={{ background: C.accent, opacity: 0.06 }}
            />
          </div>
        </div>

        {/* Enterprise / Scale bar — full-width below the 2 main cards */}
        <div
          className="pricing-card mt-5 rounded-[2rem] p-7 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
          style={{
            background: C.bgTan,
            border: `1px solid ${C.border}`,
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: C.accentDim }}
            >
              <GridFour size={20} weight="duotone" style={{ color: C.accent }} />
            </div>
            <div>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-1"
                style={{ color: C.accent }}
              >
                Scale
              </p>
              <p
                className="text-xl font-bold leading-tight"
                style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
              >
                500+ credits / month — catalogs, agencies, batch workflows
              </p>
              <p className="text-sm mt-1" style={{ color: C.muted }}>
                Volume pricing, batch tooling, dedicated support, A+/video access.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-full border transition-colors active:scale-[0.98]"
              style={{ borderColor: "#D4CFC9", color: C.charcoal, background: "transparent" }}
            >
              Talk to sales
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-full transition-colors active:scale-[0.98]"
              style={{ background: C.accent, color: "#FFFFFF" }}
            >
              Start free
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ (sticky left + accordion right) ───────────────────────
function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".faq-item", {
        y: 20,
        autoAlpha: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: { trigger: container.current, start: "top 80%" },
      });
    },
    { scope: container }
  );

  const faqs = [
    {
      q: "What marketplaces are supported?",
      a: "Amazon (US, UK, DE, FR, ES, IT, NL), eBay, Etsy, bol.com and Walmart. New marketplaces are added regularly.",
    },
    {
      q: "What image formats do you accept?",
      a: "JPG, PNG, WebP. Any aspect ratio. 1500px+ on the longest edge recommended for best output quality.",
    },
    {
      q: "How do credits work?",
      a: "Each generation costs 1 credit. Credits reload monthly on Pro/Scale or can be topped up on demand. Unused credits never expire.",
    },
    {
      q: "Can I use generated images commercially?",
      a: "Yes. You retain full commercial rights to all images you generate with ProductPixl.",
    },
    {
      q: "How do I export to Amazon Seller Central?",
      a: "Download your images directly or use the Seller Central export. A+ Content editor is included in all plans.",
    },
  ];

  return (
    <section ref={container} className="py-24" style={{ background: C.bg }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16">
          <div className="md:sticky md:top-24 md:self-start">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-3"
              style={{ color: C.accent }}
            >
              FAQ
            </p>
            <h2
              className="text-3xl font-bold tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk)", color: C.charcoal }}
            >
              Common questions
            </h2>
          </div>

          <div>
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item border-b" style={{ borderColor: C.border }}>
                <button
                  className="w-full flex items-center justify-between py-5 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span
                    className="font-semibold text-base pr-4"
                    style={{ color: C.charcoal, fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {faq.q}
                  </span>
                  <span
                    className="flex-shrink-0 transition-transform duration-300"
                    style={{ transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }}
                  >
                    <CaretDown size={16} weight="light" style={{ color: C.muted }} />
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  style={{ maxHeight: open === i ? "400px" : "0px", opacity: open === i ? 1 : 0 }}
                >
                  <p className="pb-5 text-sm leading-relaxed" style={{ color: C.muted }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FINAL CTA (left-aligned, not centered slop) ───────────────
function FinalCtaSection() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.from(".cta-block > *", {
        y: 36,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: container.current, start: "top 78%" },
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} className="py-28" style={{ background: C.bgDark }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_0.6fr] gap-16 items-center">
          <div className="cta-block">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.22em] mb-5"
              style={{ color: C.accent }}
            >
              Get started
            </p>
            <h2
              className="text-4xl md:text-[52px] font-bold leading-[1.05] tracking-tight mb-6"
              style={{ fontFamily: "var(--font-space-grotesk)", color: "#FAFAF8" }}
            >
              Cut the photoshoot.
              <br />
              Keep the quality.
            </h2>
            <p className="text-base mb-10 max-w-[420px]" style={{ color: "#6B6560" }}>
              47,000+ sellers already generate studio-quality listing images — no photographer, no
              waiting, no compliance issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-full transition-all active:scale-[0.98]"
                style={{ background: C.accent, color: "#FFFFFF" }}
              >
                Get 10 free credits
                <ArrowRight size={15} weight="bold" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium rounded-full border transition-all"
                style={{ borderColor: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.55)", background: "transparent" }}
              >
                View pricing
              </Link>
            </div>
            <p className="mt-4 text-xs" style={{ color: "#6B6560" }}>
              No credit card required. No subscription.
            </p>
          </div>

          {/* Right: proof numbers */}
          <div className="flex flex-col gap-5">
            {[
              { value: "< 30s", label: "avg generation time" },
              { value: "98.3%", label: "marketplace acceptance rate" },
              { value: "€2,640", label: "avg monthly saved vs agency" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-5"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <p
                  className="text-2xl font-bold font-mono"
                  style={{ color: "#FAFAF8", fontFamily: "var(--font-space-grotesk)" }}
                >
                  {s.value}
                </p>
                <p className="text-xs mt-1" style={{ color: "#7A706A" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── BACK TO TOP ───────────────────────────────────────────────
function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 1.5);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-8 left-6 z-50 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-400 active:scale-[0.95]"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        pointerEvents: visible ? "auto" : "none",
        background: "rgba(26,25,21,0.85)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <ArrowLineUp size={16} weight="bold" style={{ color: "#FAFAF8" }} />
    </button>
  );
}

// ─── STICKY FLOATING CTA ───────────────────────────────────────
function StickyCtaBubble() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.7);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed bottom-8 right-6 z-50 transition-all duration-500"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <Link
        href="/login"
        className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.22)] transition-all active:scale-[0.97]"
        style={{ background: C.accent, color: "#FFFFFF" }}
      >
        Start free — 10 credits
        <ArrowRight size={14} weight="bold" />
      </Link>
    </div>
  );
}

// ─── PAGE ──────────────────────────────────────────────────────
export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((s) => { if (s?.user) setIsLoggedIn(true); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "g" || e.key === "G") {
        signIn("google", { callbackUrl: "/studio" });
      } else if (e.key === "p" || e.key === "P") {
        window.location.href = "/studio/projects";
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <SiteHeader isLoggedIn={isLoggedIn} />
      <main>
        <HeroSection />
        <StatsBar />
        <FeaturesSection />
        <HowItWorksSection />
        <DemoZoneSection />
        <GallerySection />
        <MarqueeSection />
        <TestimonialsSection />
        <RoiCalculator />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
      <BackToTopButton />
      <StickyCtaBubble />
    </>
  );
}
