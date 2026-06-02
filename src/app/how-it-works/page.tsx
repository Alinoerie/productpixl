import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Upload, Sparkle, Images, DownloadSimple, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

export const metadata: Metadata = {
  title: "How it works — ProductPixl",
  description: "From one product photo to gallery images and listing copy in a single guided studio flow.",
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: Upload,
    title: "Upload your product photo",
    description:
      "Take one photo of your product on any background. Upload it to ProductPixl — that's the only input required. Our AI handles the rest.",
    detail: "Works with any phone camera. No studio lighting needed.",
  },
  {
    step: "02",
    icon: Sparkle,
    title: "AI analyses your product",
    description:
      "Our AI detects the product type, background, and lighting conditions. It then selects the optimal generation strategy for each marketplace.",
    detail: "No prompts or text descriptions needed.",
  },
  {
    step: "03",
    icon: Images,
    title: "Review your outputs",
    description:
      "Browse a full set of generated images — main listing shots, lifestyle, A+ content modules, and marketplace-specific formats. All in one place.",
    detail: "Regenerate any output with a single click.",
  },
  {
    step: "04",
    icon: DownloadSimple,
    title: "Download and publish",
    description:
      "Download images in the exact dimensions required by each marketplace. Upload directly to Amazon, eBay, Etsy, or European marketplaces.",
    detail: "All standard marketplace ratios supported.",
  },
];

const MARKETPLACE_OUTPUTS = [
  { name: "Amazon EU + UK", formats: "Main image, lifestyle, A+ content, storefront" },
  { name: "eBay", formats: "Gallery, listing hero, variation swatches" },
  { name: "Etsy", formats: "Listing images, shop banner sections" },
  { name: "EU Marketplace", formats: "Product photos, additional images, comparison" },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-[100dvh] bg-white">
      <SiteHeader />

      <main>
        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden px-4 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="absolute inset-0 bg-amber-gradient pointer-events-none" aria-hidden />
          <div className="mx-auto max-w-4xl text-center relative">
            <span
              className="text-sm font-semibold uppercase tracking-widest text-amber-500"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              How it works
            </span>
            <h1
              className="mt-3 text-4xl md:text-5xl font-bold text-ink tracking-tight leading-tight"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              From raw photo to publication-ready — in one flow
            </h1>
            <p
              className="mt-6 text-lg text-text-muted max-w-2xl mx-auto"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              Upload one product photo. ProductPixl&apos;s AI generates a full suite of
              marketplace-ready images — no prompts, no editing, no designer.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Start generating free
                <ArrowRight size={18} weight="bold" />
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-medium text-ink border border-border transition-colors hover:bg-bg-subtle"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                See sample outputs
              </Link>
            </div>
          </div>
        </section>

        {/* ── WORKFLOW STEPS ─────────────────────────────────── */}
        <section className="border-y border-border bg-bg-subtle px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <header className="mb-16 text-center">
              <h2
                className="text-3xl md:text-4xl font-bold text-ink"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Four steps to published listings
              </h2>
            </header>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.step} className="flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white border border-border shadow-sm">
                        <Icon size={24} weight="duotone" className="text-amber-500" />
                      </div>
                      <span
                        className="text-4xl font-bold text-border"
                        style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                      >
                        {step.step}
                      </span>
                    </div>
                    <h3
                      className="text-lg font-semibold text-ink mb-2"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-sm text-text-muted leading-relaxed mb-3"
                      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    >
                      {step.description}
                    </p>
                    <p
                      className="mt-auto text-xs text-amber-600 font-medium"
                      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    >
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── MARKETPLACE OUTPUTS ────────────────────────────── */}
        <section className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <header className="mb-12 text-center">
              <span
                className="text-sm font-semibold uppercase tracking-widest text-amber-500"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Marketplace coverage
              </span>
              <h2
                className="mt-3 text-3xl md:text-4xl font-bold text-ink"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                One upload. Every marketplace format.
              </h2>
            </header>

            <div className="grid gap-4 md:grid-cols-2">
              {MARKETPLACE_OUTPUTS.map((mp) => (
                <div
                  key={mp.name}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-white p-6"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-amber-50">
                    <CheckCircle size={20} weight="fill" className="text-amber-500" />
                  </div>
                  <div>
                    <h3
                      className="text-base font-semibold text-ink"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      {mp.name}
                    </h3>
                    <p
                      className="mt-1 text-sm text-text-muted"
                      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                    >
                      {mp.formats}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHAT YOU GET ───────────────────────────────────── */}
        <section className="bg-bg-subtle px-4 py-20 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <h2
              className="text-3xl md:text-4xl font-bold text-ink mb-12"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              What you get per generation
            </h2>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Multiple formats",
                  description: "Main image, lifestyle, detail shots, and A+ modules — all generated from one source photo.",
                },
                {
                  title: "Marketplace specific",
                  description: "Each output is sized and formatted for the exact requirements of Amazon, eBay, Etsy, or European marketplaces.",
                },
                {
                  title: "Instant download",
                  description: "All outputs ready for direct upload. No post-processing or re-formatting needed.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-8 text-left"
                >
                  <div
                    className="mb-4 h-1 w-8 rounded-full"
                    style={{ background: "#F59E0B" }}
                  />
                  <h3
                    className="text-base font-semibold text-ink mb-2"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm text-text-muted leading-relaxed"
                    style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Try it now — 10 free credits
                <ArrowRight size={18} weight="bold" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
