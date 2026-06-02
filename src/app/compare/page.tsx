import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

export const metadata: Metadata = {
  title: "Compare — ProductPixl vs alternatives",
  description: "See how ProductPixl stacks up against traditional product photography, freelance designers, and other AI tools.",
};

const COMPARISON_DATA = [
  {
    category: "Cost",
    items: [
      { feature: "Upfront investment", productpixl: "Free to start (10 credits)", studio: "€200–€2,000/photoshoot", freelance: "€50–€300/image", ai_tool: "€20–€100/month" },
      { feature: "Per-image cost", productpixl: "€2/generation", studio: "€5–€50/image", freelance: "€50–€300/image", ai_tool: "~€0.10–€1/image" },
      { feature: "Ongoing subscription", productpixl: "No subscription", studio: "N/A", freelance: "N/A", ai_tool: "Typically required" },
    ],
  },
  {
    category: "Speed",
    items: [
      { feature: "Time to first image", productpixl: "Minutes", studio: "Days to weeks", freelance: "1–3 days", ai_tool: "Minutes" },
      { feature: "Turnaround for full set", productpixl: "One session", studio: "1–2 weeks", freelance: "1–2 weeks", ai_tool: "Minutes" },
      { feature: "Revision rounds", productpixl: "Unlimited (credits)", studio: "Typically 1–2", freelance: "1–3 included", ai_tool: "Unlimited" },
    ],
  },
  {
    category: "Quality",
    items: [
      { feature: "Consistent brand look", productpixl: "Brand kit ensures consistency", studio: "Professional but one-off", freelance: "Depends on brief quality", ai_tool: "Variable without brand kit" },
      { feature: "Marketplace compliance", productpixl: "Auto-sized per marketplace", studio: "Manual specification", freelance: "Requires briefing", ai_tool: "Manual selection" },
      { feature: "Lifestyle & A+ modules", productpixl: "Included", studio: "Separate photoshoot", freelance: "Additional cost", ai_tool: "Limited" },
    ],
  },
  {
    category: "Workflow",
    items: [
      { feature: "No prompts needed", productpixl: true, studio: false, freelance: false, ai_tool: false },
      { feature: "Direct marketplace export", productpixl: true, studio: false, freelance: false, ai_tool: false },
      { feature: "Catalog batch generation", productpixl: true, studio: false, freelance: false, ai_tool: "Limited" },
    ],
  },
];

const PRODUCTPIXL_PROS = [
  "No credit card to start — 10 free credits",
  "Upload one photo, get all marketplace formats",
  "No prompts or design skills needed",
  "Amazon EU, UK, eBay, Etsy, EU Marketplace covered",
  "A+ content modules included",
  "No subscription — pay per generation",
];

export default function ComparePage() {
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
              Compare
            </span>
            <h1
              className="mt-3 text-4xl md:text-5xl font-bold text-ink tracking-tight leading-tight"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              ProductPixl vs the alternatives
            </h1>
            <p
              className="mt-6 text-lg text-text-muted max-w-2xl mx-auto"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              Compare the cost, speed, and quality of ProductPixl against professional studios,
              freelance designers, and other AI image tools.
            </p>

            <div className="mt-10">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                Start free — 10 credits
                <ArrowRight size={18} weight="bold" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── COMPARISON TABLE ──────────────────────────────── */}
        <section className="px-4 pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th
                      className="px-4 py-5 text-left text-sm font-semibold text-text-muted uppercase tracking-wider"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      Category
                    </th>
                    <th
                      className="px-4 py-5 text-center text-sm font-semibold text-ink"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ background: "#F59E0B" }}
                        />
                        ProductPixl
                      </span>
                    </th>
                    <th
                      className="px-4 py-5 text-center text-sm font-semibold text-text-muted"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      Photo Studio
                    </th>
                    <th
                      className="px-4 py-5 text-center text-sm font-semibold text-text-muted"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      Freelance Designer
                    </th>
                    <th
                      className="px-4 py-5 text-center text-sm font-semibold text-text-muted"
                      style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                    >
                      Other AI Tools
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {COMPARISON_DATA.map((section) => (
                    <>
                      <tr key={`cat-${section.category}`} className="bg-bg-subtle">
                        <td
                          colSpan={5}
                          className="px-4 py-3 text-xs font-semibold uppercase tracking-widest text-text-muted"
                          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                        >
                          {section.category}
                        </td>
                      </tr>
                      {section.items.map((row) => (
                        <tr key={row.feature} className="hover:bg-bg-subtle/50 transition-colors">
                          <td
                            className="px-4 py-4 text-sm text-ink"
                            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                          >
                            {row.feature}
                          </td>
                          {/* ProductPixl — always highlight */}
                          <td
                            className="px-4 py-4 text-center text-sm font-medium text-amber-600"
                            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                          >
                            {typeof row.productpixl === "boolean" ? (
                              row.productpixl ? (
                                <Check size={18} weight="bold" className="mx-auto text-amber-500" />
                              ) : (
                                <X size={18} weight="bold" className="mx-auto text-gray-300" />
                              )
                            ) : (
                              row.productpixl
                            )}
                          </td>
                          <td
                            className="px-4 py-4 text-center text-sm text-text-muted"
                            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                          >
                            {typeof row.studio === "boolean" ? (
                              row.studio ? (
                                <Check size={18} weight="bold" className="mx-auto text-green-500" />
                              ) : (
                                <X size={18} weight="bold" className="mx-auto text-gray-300" />
                              )
                            ) : (
                              row.studio
                            )}
                          </td>
                          <td
                            className="px-4 py-4 text-center text-sm text-text-muted"
                            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                          >
                            {typeof row.freelance === "boolean" ? (
                              row.freelance ? (
                                <Check size={18} weight="bold" className="mx-auto text-green-500" />
                              ) : (
                                <X size={18} weight="bold" className="mx-auto text-gray-300" />
                              )
                            ) : (
                              row.freelance
                            )}
                          </td>
                          <td
                            className="px-4 py-4 text-center text-sm text-text-muted"
                            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                          >
                            {typeof row.ai_tool === "boolean" ? (
                              row.ai_tool ? (
                                <Check size={18} weight="bold" className="mx-auto text-green-500" />
                              ) : (
                                <X size={18} weight="bold" className="mx-auto text-gray-300" />
                              )
                            ) : (
                              row.ai_tool
                            )}
                          </td>
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── WHY PRODUCTPIXL ───────────────────────────────── */}
        <section className="border-t border-border bg-bg-subtle px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <span
                  className="text-sm font-semibold uppercase tracking-widest text-amber-500"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  Why ProductPixl
                </span>
                <h2
                  className="mt-3 text-3xl md:text-4xl font-bold text-ink"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  No studio. No briefs. No waiting.
                </h2>
                <p
                  className="mt-4 text-base text-text-muted leading-relaxed"
                  style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                >
                  Professional studios and freelance designers are the right choice when you need a
                  full creative direction. ProductPixl is built for sellers who need consistent,
                  compliant, publication-ready images — fast, and without the overhead.
                </p>

                <ul className="mt-8 flex flex-col gap-3">
                  {PRODUCTPIXL_PROS.map((pro) => (
                    <li key={pro} className="flex items-start gap-3">
                      <Check size={18} weight="bold" className="mt-0.5 flex-shrink-0 text-amber-500" />
                      <span
                        className="text-sm text-text-muted"
                        style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                      >
                        {pro}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    Get started free
                    <ArrowRight size={16} weight="bold" />
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-white p-8">
                <h3
                  className="text-lg font-semibold text-ink mb-6"
                  style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                  When to use something else
                </h3>
                <div className="flex flex-col gap-6">
                  {[
                    {
                      title: "Professional photoshoot",
                      desc: "When you need full creative direction, physical props, models, and a complete brand campaign.",
                    },
                    {
                      title: "Freelance designer",
                      desc: "When you have an existing brand identity and need custom illustration or complex composites.",
                    },
                    {
                      title: "Other AI tools",
                      desc: "When you have time to craft prompts, select styles, and manually resize outputs for each platform.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3 border-b border-border pb-5 last:border-0 last:pb-0">
                      <div className="flex-1">
                        <h4
                          className="text-sm font-semibold text-ink"
                          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                        >
                          {item.title}
                        </h4>
                        <p
                          className="mt-1 text-sm text-text-muted"
                          style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────── */}
        <section className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="text-3xl md:text-4xl font-bold text-ink"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Try ProductPixl free for 10 generations
            </h2>
            <p
              className="mt-4 text-base text-text-muted"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              No credit card needed. Sign up with Google or email and start generating immediately.
            </p>
            <div className="mt-8">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                View pricing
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
