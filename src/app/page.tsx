import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Upload, Sparkle, Images, CheckCircle, Star } from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { MarketingMotionProvider } from "@/components/marketing/motion/marketing-motion-provider";

export const metadata: Metadata = {
  title: "ProductPixl — AI product imagery for marketplace sellers",
  description:
    "Upload one product photo. Get studio-quality listing images for Amazon, eBay, Etsy and EU marketplaces. No photoshoot. No designer.",
};

export default function HomePage() {
  return (
    <div className="min-h-[100dvh] bg-white">
      <SiteHeader />

      <main>
        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden px-4 pt-16 pb-24 md:pt-24 md:pb-32">
          {/* Background amber tint */}
          <div className="absolute inset-0 bg-amber-gradient pointer-events-none" aria-hidden />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-50/60 to-transparent pointer-events-none" aria-hidden />

          <div className="relative mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              {/* Left: copy */}
              <div className="flex flex-col items-start">
                {/* Badge */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5">
                  <span className="flex h-2 w-2 rounded-full bg-amber-400" />
                  <span
                    className="text-xs font-semibold text-amber-700"
                    style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                  >
                    AI-powered · No photoshoot needed
                  </span>
                </div>

                {/* Heading */}
                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.08]"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  Studio-quality product images{" "}
                  <span className="text-amber-500">in seconds</span>
                </h1>

                {/* Subheadline */}
                <p
                  className="mt-6 text-lg md:text-xl text-text-muted leading-relaxed max-w-lg"
                  style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                >
                  Upload one product photo. Get publication-ready listing images for Amazon,
                  eBay, Etsy and EU marketplaces — without a photoshoot or designer.
                </p>

                {/* Price anchor */}
                <div className="mt-6 flex items-center gap-3">
                  <span
                    className="inline-flex items-center rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-700"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    From €2/generation
                  </span>
                  <span className="text-sm text-text-muted" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                    No subscription · 10 free credits
                  </span>
                </div>

                {/* CTAs */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
                    style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    Start free — 10 credits
                    <ArrowRight size={18} weight="bold" />
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-base font-medium text-ink border border-border transition-colors hover:bg-bg-subtle"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    See how it works
                  </Link>
                </div>

                {/* Micro proof */}
                <div className="mt-8 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["JK", "ML", "RS"].map((initials) => (
                      <div
                        key={initials}
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-amber-100 text-xs font-semibold text-amber-700"
                        style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-text-muted" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                    <span className="font-semibold text-ink">200+ Amazon sellers</span> already using ProductPixl
                  </p>
                </div>
              </div>

              {/* Right: showcase mockup */}
              <div className="relative">
                <div
                  className="overflow-hidden rounded-[2rem] shadow-2xl"
                  style={{ border: "1px solid var(--border)" }}
                >
                  {/* Window chrome */}
                  <div className="flex items-center gap-2 border-b border-border bg-bg-subtle px-5 py-3.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                    <span
                      className="ml-3 text-[11px] text-text-muted"
                      style={{ fontFamily: "'DM Mono', monospace" }}
                    >
                      productpixl.com — generate
                    </span>
                  </div>

                  {/* App preview area */}
                  <div className="bg-white p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="h-20 w-20 rounded-2xl border border-border bg-bg-subtle overflow-hidden relative flex-shrink-0">
                        <Image
                          src="/showcase/zealots/source.jpg"
                          alt="Source product photo"
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="h-3 w-32 rounded bg-amber-100 mb-2" />
                        <div className="h-2.5 w-48 rounded bg-gray-100 mb-1.5" />
                        <div className="h-2.5 w-40 rounded bg-gray-100" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: "Amazon", spec: "2000×2000", img: "/showcase/zealots/l1-hero.jpg" },
                        { label: "Etsy", spec: "2700×2025", img: "/showcase/zealots/l3-lifestyle.jpg" },
                        { label: "EU Marketplace", spec: "1500×1500", img: "/showcase/zealots/l4-detail.jpg" },
                        { label: "A+ Content", spec: "1464×600", img: "/showcase/zealots/l5-flatlay.jpg" },
                      ].map((item) => (
                        <div key={item.label} className="relative rounded-xl overflow-hidden border border-border">
                          <div className="aspect-square relative">
                            <Image
                              src={item.img}
                              alt={item.label}
                              fill
                              className="object-cover"
                              sizes="200px"
                            />
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-2 py-1.5">
                            <p className="text-[10px] font-semibold text-white">{item.label}</p>
                            <p className="text-[9px] text-white/70" style={{ fontFamily: "'DM Mono', monospace" }}>{item.spec}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl border border-border bg-bg-subtle p-4">
                      <div>
                        <p className="text-xs text-text-muted" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                          4 outputs generated
                        </p>
                        <p className="text-lg font-bold text-ink" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
                          8 credits used
                        </p>
                      </div>
                      <div
                        className="rounded-lg px-4 py-2 text-sm font-semibold text-white"
                        style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                      >
                        Download all
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badge */}
                <div
                  className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-white px-4 py-3 shadow-lg"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-amber-500" weight="fill" />
                    <span
                      className="text-sm font-semibold text-ink"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      200+ sellers
                    </span>
                  </div>
                  <p className="text-xs text-text-muted mt-0.5" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                    across Europe
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SOCIAL PROOF LOGO BAR ──────────────────────────── */}
        <section className="border-y border-border bg-bg-subtle px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <p
              className="text-center text-sm font-medium uppercase tracking-widest text-text-muted mb-8"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Trusted by sellers on
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              {["Amazon", "eBay", "Etsy", "EU Marketplace", "Shopify"].map((platform) => (
                <span
                  key={platform}
                  className="text-base font-semibold text-ink-muted"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ───────────────────────────────────── */}
        <section className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <header className="mb-16 text-center">
              <span
                className="text-sm font-semibold uppercase tracking-widest text-amber-500"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Three steps
              </span>
              <h2
                className="mt-3 text-3xl md:text-4xl font-bold text-ink tracking-tight"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                From raw photo to published listing
              </h2>
              <p
                className="mt-4 text-lg text-text-muted max-w-xl mx-auto"
                style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
              >
                Upload your product photo. Our AI analyzes it and generates a full set of
                marketplace-ready images — no prompts, no editing needed.
              </p>
            </header>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  icon: <Upload size={28} weight="duotone" className="text-amber-500" />,
                  title: "Upload your photo",
                  description:
                    "Take one photo of your product on any background. Upload it to ProductPixl — that's the only input needed.",
                },
                {
                  step: "02",
                  icon: <Sparkle size={28} weight="duotone" className="text-amber-500" />,
                  title: "AI magic happens",
                  description:
                    "Our AI analyzes your product — background, lighting, product type — and generates a full suite of images for each marketplace.",
                },
                {
                  step: "03",
                  icon: <Images size={28} weight="duotone" className="text-amber-500" />,
                  title: "Download & publish",
                  description:
                    "Get marketplace-specific sizes and formats. Download in one click and upload directly to Amazon, eBay, Etsy, or European marketplaces.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-border bg-white p-8 transition-shadow hover:shadow-lg"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50"
                    >
                      {item.icon}
                    </div>
                    <span
                      className="text-5xl font-bold text-border"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      {item.step}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-semibold text-ink mb-3"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-base text-text-muted leading-relaxed"
                    style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 text-base font-semibold text-amber-500 transition-colors hover:text-amber-600"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                See the full workflow
                <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── FEATURES ───────────────────────────────────────── */}
        <section className="bg-bg-subtle px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <header className="mb-16 text-center">
              <span
                className="text-sm font-semibold uppercase tracking-widest text-amber-500"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Everything you need
              </span>
              <h2
                className="mt-3 text-3xl md:text-4xl font-bold text-ink tracking-tight"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                One tool. Every marketplace format.
              </h2>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Amazon Listings",
                  description: "Main image, lifestyle, and A+ content — all optimized for Amazon's image requirements and conversion best practices.",
                },
                {
                  title: "eBay & Etsy",
                  description: "Auto-cropped and background-removed images at the perfect aspect ratios for eBay and Etsy listings.",
                },
                {
                  title: "EU Marketplace Ready",
                  description: "All image formats required for EU marketplace seller accounts, generated automatically from your source photo.",
                },
                {
                  title: "A+ Content",
                  description: "Hero images, comparison charts, and lifestyle modules — ready to upload to Amazon's A+ content manager.",
                },
                {
                  title: "Background Removal",
                  description: "Clean, white-background product shots that meet every marketplace's main image requirements.",
                },
                {
                  title: "No Designer Needed",
                  description: "Studio-quality output without the photoshoot, studio rental, or freelance designer costs.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-white p-6"
                >
                  <div
                    className="mb-4 h-1 w-8 rounded-full"
                    style={{ background: "#F59E0B" }}
                  />
                  <h3
                    className="text-base font-semibold text-ink mb-2"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm text-text-muted leading-relaxed"
                    style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                  >
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PRICING TEASER ──────────────────────────────────── */}
        <section className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <span
              className="text-sm font-semibold uppercase tracking-widest text-amber-500"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Simple pricing
            </span>
            <h2
              className="mt-3 text-3xl md:text-4xl font-bold text-ink tracking-tight"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Pay only for what you generate
            </h2>
            <p
              className="mt-4 text-lg text-text-muted max-w-xl mx-auto"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              No monthly subscription. No credit card needed to start.
              Get 10 free credits when you sign up.
            </p>

            <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 shadow-sm sm:inline-flex sm:flex-row sm:items-center sm:gap-4 sm:p-6">
              {[
                { credits: "10", label: "Free credits", badge: "Sign up" },
                { credits: "10", label: "Starter pack", price: "€29" },
                { credits: "30", label: "Catalog pack", price: "€79" },
                { credits: "17,600", label: "Scale", price: "€375/mo" },
              ].map((plan) => (
                <div
                  key={plan.label}
                  className="flex flex-row items-center justify-between gap-3 border-b border-border/60 py-2 last:border-b-0 sm:flex-col sm:items-center sm:border-b-0 sm:px-6 sm:py-0"
                >
                  <span
                    className="text-2xl font-bold text-ink sm:text-3xl"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    {plan.credits}
                  </span>
                  <div className="flex flex-col items-end gap-1 sm:items-center sm:gap-0">
                    <span
                      className="text-sm text-text-muted"
                    style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                  >
                    {plan.label}
                  </span>
                    {"price" in plan ? (
                      <span
                        className="text-sm font-semibold text-amber-500"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                        {plan.price}
                      </span>
                    ) : (
                      <span
                        className="inline-flex items-center rounded-full bg-amber-100 px-3 py-0.5 text-xs font-semibold text-amber-700"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                        {plan.badge}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                View full pricing
                <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── EARLY ACCESS CTA ─────────────────────────────────── */}
        <section className="bg-ink px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span
              className="text-sm font-semibold uppercase tracking-widest text-amber-400"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Early access
            </span>
            <h2
              className="mt-3 text-3xl md:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Be the first to know when we launch publicly
            </h2>
            <p
              className="mt-4 text-lg text-white/60 max-w-xl mx-auto"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              Join 200+ Amazon sellers already on the waitlist.
              Reserve your free 10 credits before we open to everyone.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3.5 text-white placeholder-white/40 outline-none focus:border-amber-400 transition-colors"
                style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
              />
              <button
                className="rounded-xl px-7 py-3.5 text-base font-semibold text-ink transition-opacity hover:opacity-90 whitespace-nowrap"
                style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Reserve free credits
              </button>
            </div>

            <p
              className="mt-4 text-sm text-white/40"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              No credit card. No subscription. Just free credits to get started.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
