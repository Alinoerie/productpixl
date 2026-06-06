import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Pricing — ProductPixl",
  description: "Simple, transparent pricing. No subscription. Pay only for what you generate.",
};

const PLANS = [
  {
    name: "Free",
    credits: 10,
    price: null,
    badge: "Sign up",
    description: "Start generating immediately — no credit card needed.",
    features: [
      "10 free credits",
      "Amazon image generation",
      "eBay & Etsy export",
      "EU marketplace formats",
      "Email magic link sign-in",
    ],
    cta: "Get started free",
    ctaHref: "/login",
    featured: false,
  },
  {
    name: "Starter",
    credits: 10,
    price: "€29",
    badge: null,
    description: "10 additional credits to keep generating.",
    features: [
      "10 additional credits",
      "Everything in Free",
      "Priority generation",
      "Email support",
    ],
    cta: "Notify me",
    ctaHref: "#notify",
    featured: false,
  },
  {
    name: "Catalog",
    credits: 30,
    price: "€79",
    badge: "Most popular",
    description: "Best value for serious Amazon sellers.",
    features: [
      "30 credits",
      "Everything in Starter",
      "A+ content generation",
      "Bulk export",
      "Priority support",
    ],
    cta: "Get started",
    ctaHref: "/login",
    featured: true,
  },
];

const FAQ_ITEMS = [
  {
    q: "How do credits work?",
    a: "Each product image generation costs 1 credit. A+ content modules cost 1–2 credits depending on complexity. Credits never expire and can be used across all your marketplace integrations.",
  },
  {
    q: "Can I earn free credits?",
    a: "Yes! You can earn 2 credits for every new seller you refer who signs up and generates their first image. There's no limit on how many credits you can earn through referrals.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "No. Sign up with Google or email and get 10 free credits instantly. No credit card required.",
  },
  {
    q: "What marketplaces are supported?",
    a: "Amazon (all EU + UK marketplaces), eBay, Etsy, and European marketplaces. We support all standard image formats and ratios required by each platform.",
  },
  {
    q: "What happens when I run out of credits?",
    a: "You can purchase additional credit packs at any time, or earn free credits through our referral programme. Generation is paused until you have credits available.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-[100dvh] bg-white">
      <SiteHeader />

      <main>
        {/* ── HEADER ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden px-4 pt-16 pb-12 md:pt-24 md:pb-16">
          <div className="absolute inset-0 bg-amber-gradient pointer-events-none" aria-hidden />
          <div className="mx-auto max-w-4xl text-center relative">
            <span
              className="text-sm font-semibold uppercase tracking-widest text-amber-500"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Pricing
            </span>
            <h1
              className="mt-3 text-4xl md:text-5xl font-bold text-ink tracking-tight"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Simple, transparent pricing
            </h1>
            <p
              className="mt-4 text-lg text-text-muted max-w-xl mx-auto"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              No subscription. No hidden fees. Pay only for what you generate.
            </p>

            {/* Price anchor pill */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-amber-200 bg-amber-50 px-6 py-3">
              <span
                className="text-3xl font-bold text-amber-600"
                style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
              >
                €2
              </span>
              <span className="text-text-muted" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                per generation
              </span>
            </div>
          </div>
        </section>

        {/* ── CREDIT PACKS ─────────────────────────────────────── */}
        <section className="px-4 pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-3">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={[
                    "relative rounded-2xl border p-8 flex flex-col",
                    plan.featured
                      ? "border-amber-300 bg-amber-50 shadow-lg shadow-amber-100"
                      : "border-border bg-white",
                  ].join(" ")}
                >
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span
                        className="inline-flex items-center rounded-full bg-amber-500 px-4 py-1 text-xs font-semibold text-white"
                        style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                      >
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col gap-6 flex-1">
                    {/* Plan header */}
                    <div>
                      <h2
                        className="text-xl font-semibold text-ink"
                        style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                      >
                        {plan.name}
                      </h2>
                      <div className="mt-3 flex items-baseline gap-2">
                        {plan.price ? (
                          <>
                            <span
                              className="text-4xl font-bold text-ink"
                              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                            >
                              {plan.price}
                            </span>
                            <span className="text-text-muted" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                              for {plan.credits} credits
                            </span>
                          </>
                        ) : (
                          <>
                            <span
                              className="text-4xl font-bold text-ink"
                              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                            >
                              Free
                            </span>
                          </>
                        )}
                      </div>
                      <p
                        className="mt-2 text-sm text-text-muted"
                        style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                      >
                        {plan.description}
                      </p>
                    </div>

                    {/* Feature list */}
                    <ul className="flex flex-col gap-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check
                            size={18}
                            weight="bold"
                            className="mt-0.5 flex-shrink-0 text-amber-500"
                          />
                          <span
                            className="text-sm text-text-muted"
                            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="mt-auto">
                      {plan.ctaHref === "#notify" ? (
                        <div id="notify" className="flex flex-col gap-2">
                          <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm placeholder:text-text-muted focus:border-amber-400 focus:outline-none"
                            style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                          />
                          <button
                            className="w-full rounded-xl border border-amber-400 bg-white px-6 py-3 text-sm font-semibold text-amber-600 transition-colors hover:bg-amber-50"
                            style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                          >
                            {plan.cta}
                          </button>
                        </div>
                      ) : (
                        <Link
                          href={plan.ctaHref}
                          className={[
                            "flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90",
                            plan.featured
                              ? "bg-amber-500 text-white"
                              : "border border-border text-ink hover:bg-bg-subtle",
                          ].join(" ")}
                          style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                        >
                          {plan.cta}
                          {plan.featured && <ArrowRight size={16} weight="bold" />}
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EARLY ACCESS BANNER ───────────────────────────────── */}
        <section className="border-y border-border bg-bg-subtle px-4 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              className="text-2xl md:text-3xl font-bold text-ink"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Start free — 10 credits, no card needed
            </h2>
            <p
              className="mt-3 text-base text-text-muted"
              style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
            >
              Sign up with Google or email. Your 10 free credits are waiting.
            </p>
            <Link
              href="/login"
              className="mt-8 inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "#F59E0B", fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Get started free
              <ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────── */}
        <section className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl">
            <h2
              className="text-center text-2xl md:text-3xl font-bold text-ink mb-12"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              Frequently asked questions
            </h2>

            <div className="flex flex-col gap-4">
              {FAQ_ITEMS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-border bg-white"
                >
                  <summary
                    className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-6 py-4 font-semibold text-ink"
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                  >
                    <span className="flex-1">{item.q}</span>
                    <span className="flex h-14 w-7 shrink-0 items-center justify-center text-text-muted">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                        className="transition-transform group-open:rotate-180"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </summary>
                  <div
                    className="px-6 pb-4 text-sm text-text-muted leading-relaxed"
                    style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
                  >
                    {item.a}
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-text-muted" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
                Still have questions?{" "}
                <a
                  href="mailto:hello@productpixl.com"
                  className="text-amber-500 hover:underline font-medium"
                >
                  hello@productpixl.com
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
