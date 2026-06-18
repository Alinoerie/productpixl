"use client";

import Link from "next/link";
import {
  ArrowRight,
  Lightning,
  CurrencyCircleDollar,
  Images,
  Wallet,
  Camera,
  MagnifyingGlass,
  Palette,
  Sparkle,
  GridFour,
  CheckCircle,
  Star,
  Quotes,
  ShoppingCart,
  Stack,
  Brain,
  Coins,
  MapPin,
  ShieldCheck,
  Upload,
  MagicWand,
  Package,
} from "@phosphor-icons/react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* ─── NAVIGATION ──────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--amber)] rounded-lg flex items-center justify-center">
              <Package size={18} weight="fill" className="text-black" />
            </div>
            <span className="font-bold text-lg text-[var(--text)]">ProductPixl</span>
          </Link>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              How it works
            </a>
            <a href="#pricing" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              Pricing
            </a>
            <Link href="/gallery" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              Gallery
            </Link>
            <Link href="/grader" className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              Free grader
            </Link>
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:inline-flex items-center text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
              Sign in
            </Link>
            <Link
              href="/login"
              className="bg-[var(--amber)] text-black rounded-full px-4 py-2 text-sm font-semibold hover:bg-[var(--amber-dark)] transition-colors flex items-center gap-1.5"
            >
              Start free
              <span className="bg-black/20 text-xs font-bold px-1.5 py-0.5 rounded-full">10 credits</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── SECTION 1: HERO ─────────────────────────────────── */}
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-[var(--amber)] mb-5">
              AI product listing studio
            </p>
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--text)] leading-[1.02] tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
            >
              Stop waiting 3 weeks for listing photos that cost €2,000.
            </h1>
            <p className="mt-6 text-xl md:text-2xl text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
              One photo. Complete Amazon listing. <span className="text-[var(--text)] font-semibold">€1.50.</span>
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="bg-[var(--amber)] text-black rounded-full px-8 py-4 text-base font-semibold hover:bg-[var(--amber-dark)] transition-colors flex items-center gap-2 w-full sm:w-auto sm:justify-center"
              >
                Get started free
                <ArrowRight size={18} weight="bold" />
              </Link>
              <Link
                href="/grader"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-[var(--text)] border border-[var(--border)] rounded-full hover:bg-[var(--bg-2)] hover:border-[var(--amber)] transition-colors w-full sm:w-auto"
              >
                Try free listing grader
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: 4 VALUE PROPS ───────────────────────── */}
      <section className="py-16 border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {/* Speed */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] mb-4">
                <Lightning size={26} weight="light" className="text-[var(--amber)]" />
              </div>
              <p className="font-bold text-2xl text-[var(--text)] mb-1">3 min</p>
              <p className="text-sm text-[var(--text-muted)]">from photo to publish-ready listing</p>
            </div>

            {/* Cost */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] mb-4">
                <CurrencyCircleDollar size={26} weight="light" className="text-[var(--amber)]" />
              </div>
              <p className="font-bold text-2xl text-[var(--text)] mb-1">20x cheaper</p>
              <p className="text-sm text-[var(--text-muted)]">than traditional product photography</p>
            </div>

            {/* Output */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] mb-4">
                <Images size={26} weight="light" className="text-[var(--amber)]" />
              </div>
              <p className="font-bold text-2xl text-[var(--text)] mb-1">Copy + images + A+</p>
              <p className="text-sm text-[var(--text-muted)]">complete listings in one studio</p>
            </div>

            {/* Entry */}
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] mb-4">
                <Wallet size={26} weight="light" className="text-[var(--amber)]" />
              </div>
              <p className="font-bold text-2xl text-[var(--text)] mb-1">€0 to start</p>
              <p className="text-sm text-[var(--text-muted)]">10 free credits, no card required</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 3: WHAT ONLY PRODUCTPIXL COMBINES ───────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-medium uppercase tracking-widest text-[var(--amber)] mb-4 text-center">
            The difference
          </p>
          <h2
            className="text-3xl md:text-5xl font-bold text-[var(--text)] text-center mb-16 max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
          >
            What only ProductPixl combines
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1 */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-2)]">
                  <Camera size={22} weight="light" className="text-[var(--amber)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text)] mb-1">Photo-first vs catalog-first</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Most tools start from your catalog. We start from your product photo — so the AI sees what buyers see.
                  </p>
                </div>
              </div>
            </div>

            {/* 2 */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-2)]">
                  <Palette size={22} weight="light" className="text-[var(--amber)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text)] mb-1">Gallery + copy in one studio</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Images, A+ content, and listing copy — all generated in one place, all perfectly aligned.
                  </p>
                </div>
              </div>
            </div>

            {/* 3 */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-2)]">
                  <Brain size={22} weight="light" className="text-[var(--amber)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text)] mb-1">Research-backed not generic AI</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    We analyze real Amazon search data and competitor listings — not generic image generation.
                  </p>
                </div>
              </div>
            </div>

            {/* 4 */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-2)]">
                  <Coins size={22} weight="light" className="text-[var(--amber)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text)] mb-1">Pay when you generate</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Credits never expire. Top up when you need to. No monthly fees eating into your margin.
                  </p>
                </div>
              </div>
            </div>

            {/* 5 */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-2)]">
                  <MapPin size={22} weight="light" className="text-[var(--amber)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text)] mb-1">Amazon + Europe native</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    Built for Amazon EU + UK marketplaces, with compliant A+ templates and European buyer expectations baked in.
                  </p>
                </div>
              </div>
            </div>

            {/* 6 */}
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-2)]">
                  <ShieldCheck size={22} weight="light" className="text-[var(--amber)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text)] mb-1">Your product pixel-perfect</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    No hallucinated logos, no swapped colours. Your product stays true — only the context improves.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: HOW IT WORKS ─────────────────────────── */}
      <section id="how-it-works" className="py-20 md:py-28 border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-medium uppercase tracking-widest text-[var(--amber)] mb-4 text-center">
            Simple process
          </p>
          <h2
            className="text-3xl md:text-5xl font-bold text-[var(--text)] text-center mb-16 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
          >
            Three steps. Zero friction.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[var(--amber)] bg-[var(--surface)]">
                  <Upload size={28} weight="light" className="text-[var(--amber)]" />
                </div>
                <p className="absolute -top-2 -right-2 bg-[var(--amber)] text-black text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">1</p>
              </div>
              <h3 className="font-bold text-lg text-[var(--text)] mb-2">Upload one photo</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
                Drag and drop any product image. No specs, no lighting correction needed.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[var(--amber)] bg-[var(--surface)]">
                  <MagnifyingGlass size={28} weight="light" className="text-[var(--amber)]" />
                </div>
                <p className="absolute -top-2 -right-2 bg-[var(--amber)] text-black text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">2</p>
              </div>
              <h3 className="font-bold text-lg text-[var(--text)] mb-2">AI analyses & researches</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
                We read your product, cross-reference Amazon search data, and plan the optimal listing strategy.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[var(--amber)] bg-[var(--surface)]">
                  <MagicWand size={28} weight="light" className="text-[var(--amber)]" />
                </div>
                <p className="absolute -top-2 -right-2 bg-[var(--amber)] text-black text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">3</p>
              </div>
              <h3 className="font-bold text-lg text-[var(--text)] mb-2">Gallery + A+ + copy generated</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
                Download your complete listing package ready to publish directly on Amazon Seller Central.
              </p>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <p className="text-lg text-[var(--text)]">Ready to see it in action?</p>
            <Link
              href="/login"
              className="bg-[var(--amber)] text-black rounded-full px-8 py-4 text-base font-semibold hover:bg-[var(--amber-dark)] transition-colors flex items-center gap-2"
            >
              Generate your first listing free
              <ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: SOCIAL PROOF ─────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4">
          <p className="text-sm font-medium uppercase tracking-widest text-[var(--amber)] mb-4 text-center">
            Social proof
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-[var(--text)] text-center mb-12"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
          >
            Trusted by sellers across Europe
          </h2>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} size={16} weight="fill" className="text-[var(--amber)]" />
                ))}
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                &ldquo;Saved us over €1,500 on our last product launch. The A+ content alone was worth it.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[var(--amber)] flex items-center justify-center text-black text-xs font-bold">
                  MK
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">Maria K.</p>
                  <p className="text-xs text-[var(--text-muted)]">Home &amp; Garden, Berlin</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} size={16} weight="fill" className="text-[var(--amber)]" />
                ))}
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                &ldquo;Finally something that actually works for EU marketplaces. bol.com listings went from average to top-rated in two weeks.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[var(--amber)] flex items-center justify-center text-black text-xs font-bold">
                  PV
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">Pieter V.</p>
                  <p className="text-xs text-[var(--text-muted)]">Electronics, Amsterdam</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} size={16} weight="fill" className="text-[var(--amber)]" />
                ))}
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">
                &ldquo;Three-minute turnaround on product images. We went from a three-week wait to same-day listings. No brainer.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[var(--amber)] flex items-center justify-center text-black text-xs font-bold">
                  LH
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text)]">Lars H.</p>
                  <p className="text-xs text-[var(--text-muted)]">Sports equipment, Stockholm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Monogram row */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {["TK", "VS", "HW", "BM", "NL", "SF", "AC", "JR"].map((m) => (
              <div
                key={m}
                className="w-11 h-11 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] text-xs font-semibold"
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECTION 6: PRICING ──────────────────────────────── */}
      <section id="pricing" className="py-20 md:py-28 border-y border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-medium uppercase tracking-widest text-[var(--amber)] mb-4 text-center">
            Pricing
          </p>
          <h2
            className="text-3xl md:text-5xl font-bold text-[var(--text)] text-center mb-4 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
          >
            Credits that actually make sense
          </h2>
          <p className="text-center text-[var(--text-muted)] mb-14 max-w-md mx-auto">
            Start free. No credit card required. Top up or upgrade anytime.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {/* Free */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col">
              <p className="text-sm font-semibold text-[var(--text)] mb-1">Free</p>
              <p className="text-xs text-[var(--text-muted)] mb-4">Perfect to try</p>
              <p className="text-3xl font-bold text-[var(--text)] mb-1">€0</p>
              <p className="text-xs text-[var(--text-muted)] mb-6">Forever free</p>
              <ul className="space-y-2.5 mb-8 flex-1">
                {["10 credits", "Amazon export", "Standard gallery", "Email support"].map((b) => (
                  <li key={b} className="text-sm text-[var(--text-muted)] flex items-center gap-2">
                    <CheckCircle size={16} weight="fill" className="text-[var(--amber)] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className="block w-full text-center py-3 rounded-full text-sm font-semibold border border-[var(--border)] text-[var(--text)] hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors mt-auto"
              >
                Start free
              </Link>
            </div>

            {/* Starter */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col">
              <p className="text-sm font-semibold text-[var(--text)] mb-1">Starter</p>
              <p className="text-xs text-[var(--text-muted)] mb-4">For new sellers</p>
              <p className="text-3xl font-bold text-[var(--text)] mb-1">€49.99</p>
              <p className="text-xs text-[var(--text-muted)] mb-6">per month</p>
              <ul className="space-y-2.5 mb-8 flex-1">
                {["50 credits/mo", "All marketplaces", "A+ templates", "Priority email", "Copywriting assist"].map((b) => (
                  <li key={b} className="text-sm text-[var(--text-muted)] flex items-center gap-2">
                    <CheckCircle size={16} weight="fill" className="text-[var(--amber)] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className="block w-full text-center py-3 rounded-full text-sm font-semibold border border-[var(--border)] text-[var(--text)] hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors mt-auto"
              >
                Get started
              </Link>
            </div>

            {/* Pro — featured */}
            <div className="relative rounded-2xl border-2 border-[var(--amber)] bg-[var(--surface)] p-6 flex flex-col">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-[var(--amber)] text-black text-xs font-bold px-3 py-1 rounded-full">
                  Most popular
                </span>
              </div>
              <p className="text-sm font-semibold text-[var(--text)] mb-1 mt-1">Pro</p>
              <p className="text-xs text-[var(--text-muted)] mb-4">For growing brands</p>
              <p className="text-3xl font-bold text-[var(--text)] mb-1">€89.99</p>
              <p className="text-xs text-[var(--text-muted)] mb-6">per month</p>
              <ul className="space-y-2.5 mb-8 flex-1">
                {["150 credits/mo", "Everything in Starter", "Research-backed copy", "Advanced A+ studio", "Bulk generation", "Priority support"].map((b) => (
                  <li key={b} className="text-sm text-[var(--text-muted)] flex items-center gap-2">
                    <CheckCircle size={16} weight="fill" className="text-[var(--amber)] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className="block w-full text-center py-3 rounded-full text-sm font-semibold bg-[var(--amber)] text-black hover:bg-[var(--amber-dark)] transition-colors mt-auto"
              >
                Get started
              </Link>
            </div>

            {/* Scale */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col">
              <p className="text-sm font-semibold text-[var(--text)] mb-1">Scale</p>
              <p className="text-xs text-[var(--text-muted)] mb-4">For high-volume sellers</p>
              <p className="text-3xl font-bold text-[var(--text)] mb-1">€149.99</p>
              <p className="text-xs text-[var(--text-muted)] mb-6">per month</p>
              <ul className="space-y-2.5 mb-8 flex-1">
                {["500 credits/mo", "Everything in Pro", "Dedicated account manager", "Custom AI style training", "API access", "White-label export"].map((b) => (
                  <li key={b} className="text-sm text-[var(--text-muted)] flex items-center gap-2">
                    <CheckCircle size={16} weight="fill" className="text-[var(--amber)] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className="block w-full text-center py-3 rounded-full text-sm font-semibold border border-[var(--border)] text-[var(--text)] hover:border-[var(--amber)] hover:text-[var(--amber)] transition-colors mt-auto"
              >
                Get started
              </Link>
            </div>
          </div>

          <p className="text-center text-sm text-[var(--text-muted)] mt-8">
            All plans include free 10 starter credits. Credits never expire. Cancel anytime.
          </p>
        </div>
      </section>

      {/* ─── SECTION 7: FINAL CTA ─────────────────────────────── */}
      <section className="py-20 md:py-32">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2
            className="text-4xl md:text-5xl font-bold text-[var(--text)] mb-6 leading-tight"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
          >
            Your next listing doesn&apos;t need a photoshoot.
          </h2>
          <p className="text-lg text-[var(--text-muted)] mb-10 max-w-lg mx-auto">
            Upload one photo. Get a complete Amazon listing in 3 minutes — gallery, A+ content, and keyword-optimised copy. All for €1.50.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="bg-[var(--amber)] text-black rounded-full px-10 py-4 text-base font-semibold hover:bg-[var(--amber-dark)] transition-colors flex items-center gap-2 w-full sm:w-auto sm:justify-center"
            >
              Get started free
              <span className="bg-black/20 text-xs font-bold px-1.5 py-0.5 rounded-full">10 credits</span>
            </Link>
            <Link
              href="/grader"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-[var(--text)] border border-[var(--border)] rounded-full hover:bg-[var(--bg-2)] transition-colors w-full sm:w-auto"
            >
              Try free listing grader
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[var(--amber)] rounded-md flex items-center justify-center">
              <Package size={14} weight="fill" className="text-black" />
            </div>
            <span className="font-semibold text-sm text-[var(--text)]">ProductPixl</span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            &copy; {new Date().getFullYear()} ProductPixl. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-[var(--text-muted)] hover:text-[var(--text)]">Privacy</a>
            <a href="#" className="text-xs text-[var(--text-muted)] hover:text-[var(--text)]">Terms</a>
            <a href="#" className="text-xs text-[var(--text-muted)] hover:text-[var(--text)]">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
