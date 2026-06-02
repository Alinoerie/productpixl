import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle, Lightning, Coins, ArrowRight } from "@phosphor-icons/react/dist/ssr";

export const metadata: Metadata = {
  title: "Pricing — ProductPixl",
  description: "Simple credit-based pricing. Start free with 10 credits. No subscription required.",
};

const TIERS = [
  {
    name: "Free",
    price: "€0",
    period: "forever",
    credits: "10",
    creditsNote: "one-time on signup",
    description: "Try ProductPixl risk-free. No card required.",
    featured: false,
    cta: "Start free",
    ctaStyle: "outline" as const,
    features: [
      "10 free credits on signup",
      "Listing copy generation",
      "Gallery image export",
      "Amazon EU export",
      "Email support",
    ],
    excluded: [
      "A+ content generation",
      "Bulk generation",
      "API access",
    ],
  },
  {
    name: "Starter",
    price: "€49.99",
    period: "per month",
    credits: "150",
    creditsNote: "credits per month",
    description: "For new sellers getting started with AI-generated listings.",
    featured: false,
    cta: "Get started",
    ctaStyle: "outline" as const,
    features: [
      "150 credits per month",
      "Listing copy generation",
      "A+ content generation",
      "All EU marketplaces",
      "Priority email support",
      "ZIP download",
      "Last 50 generations stored",
    ],
    excluded: [
      "API access",
      "Custom AI style training",
    ],
  },
  {
    name: "Pro",
    price: "€89.99",
    period: "per month",
    credits: "500",
    creditsNote: "credits per month",
    description: "For growing brands with high-volume listing needs.",
    featured: true,
    cta: "Get started",
    ctaStyle: "solid" as const,
    features: [
      "500 credits per month",
      "Everything in Starter",
      "Up to 3 saved brands",
      "Unlimited generation history",
      "A/B variant generation",
      "Bulk queue (5 products)",
      "CSV keyword export",
      "Chat support (12h SLA)",
      "Up to 100 credit rollover",
    ],
    excluded: [
      "Dedicated account manager",
      "White-label export",
    ],
  },
  {
    name: "Scale",
    price: "€149.99",
    period: "per month",
    credits: "1,500",
    creditsNote: "credits per month",
    description: "For high-volume sellers and agencies managing multiple accounts.",
    featured: false,
    cta: "Get started",
    ctaStyle: "outline" as const,
    features: [
      "1,500 credits per month",
      "Everything in Pro",
      "Unlimited saved brands",
      "Bulk queue (25 products)",
      "REST API access",
      "Dedicated Slack channel",
      "Custom marketplace templates",
      "Invoice payment option",
      "Up to 500 credit rollover",
    ],
    excluded: [],
  },
];

const CREDIT_PACKS = [
  { credits: 10, price: "€14.99", perCredit: "~€1.50" },
  { credits: 50, price: "€69.99", perCredit: "~€1.40", popular: true },
  { credits: 200, price: "€249.99", perCredit: "~€1.25" },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-[var(--amber)] mb-4">
            Pricing
          </p>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text)] leading-tight mb-5"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
          >
            Credits that actually make sense
          </h1>
          <p className="text-xl text-[var(--text-muted)] max-w-lg mx-auto">
            Start free. No card required. Pay only for what you generate.
          </p>
        </div>
      </section>

      {/* ─── MONTHLY SUBSCRIPTION TIERS ──────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-6 flex flex-col ${
                  tier.featured
                    ? "border-2 border-[var(--amber)] bg-[var(--surface)]"
                    : "border border-[var(--border)] bg-[var(--surface)]"
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[var(--amber)] text-black text-xs font-bold px-3 py-1 rounded-full">
                      Most popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <p className="text-sm font-semibold text-[var(--text)] mb-1">{tier.name}</p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold text-[var(--text)]">{tier.price}</span>
                    <span className="text-sm text-[var(--text-muted)]">{tier.period}</span>
                  </div>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <Coins size={16} className="text-[var(--amber)]" />
                    <span className="text-sm font-semibold text-[var(--amber)]">{tier.credits} {tier.creditsNote}</span>
                  </div>
                  <p className="mt-2 text-xs text-[var(--text-muted)]">{tier.description}</p>
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="text-sm text-[var(--text-muted)] flex items-start gap-2">
                      <CheckCircle size={16} weight="fill" className="text-[var(--amber)] shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                  {tier.excluded.map((f) => (
                    <li key={f} className="text-sm text-[var(--text-subtle)] flex items-start gap-2">
                      <span className="shrink-0 mt-0.5">—</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/login"
                  className={`block w-full text-center py-3 rounded-full text-sm font-semibold transition-colors mt-auto ${
                    tier.ctaStyle === "solid"
                      ? "bg-[var(--amber)] text-black hover:bg-[var(--amber-dark)]"
                      : "border border-[var(--border)] text-[var(--text)] hover:border-[var(--amber)] hover:text-[var(--amber)]"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-[var(--text-muted)] mt-8">
            All paid plans include a 30-minute onboarding call. Cancel anytime. No refunds on unused credits.
          </p>
        </div>
      </section>

      {/* ─── CREDIT PACKS ──────────────────────────────────────── */}
      <section className="py-16 md:py-20 border-t border-[var(--border)]">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <p className="text-sm font-medium uppercase tracking-widest text-[var(--amber)] mb-3">
              Pay-as-you-go
            </p>
            <h2
              className="text-2xl md:text-3xl font-bold text-[var(--text)]"
              style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
            >
              Need credits without a subscription?
            </h2>
            <p className="mt-3 text-[var(--text-muted)]">
              One-time credit packs. Never expire. Stack them however you like.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CREDIT_PACKS.map((pack) => (
              <div
                key={pack.credits}
                className={`relative rounded-2xl p-6 flex flex-col ${
                  pack.popular
                    ? "border-2 border-[var(--amber)] bg-[var(--surface)]"
                    : "border border-[var(--border)] bg-[var(--surface)]"
                }`}
              >
                {pack.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[var(--amber)] text-black text-xs font-bold px-3 py-1 rounded-full">
                      Best value
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-[var(--text)]">{pack.price}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Coins size={16} className="text-[var(--amber)]" />
                    <span className="text-sm font-semibold text-[var(--text)]">{pack.credits} credits</span>
                    <span className="text-xs text-[var(--text-muted)]">({pack.perCredit}/credit)</span>
                  </div>
                </div>

                <p className="text-sm text-[var(--text-muted)] mb-6 flex-1">
                  Credits never expire. Add more anytime without a subscription.
                </p>

                <Link
                  href="/login"
                  className={`block w-full text-center py-3 rounded-full text-sm font-semibold transition-colors ${
                    pack.popular
                      ? "bg-[var(--amber)] text-black hover:bg-[var(--amber-dark)]"
                      : "border border-[var(--border)] text-[var(--text)] hover:border-[var(--amber)] hover:text-[var(--amber)]"
                  }`}
                >
                  Buy credits
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[var(--text-muted)] mt-6">
            Credit packs give you queue priority equivalent to Free tier. For priority queue, subscribe to a monthly plan.
          </p>
        </div>
      </section>

      {/* ─── HOW CREDIT GENERATION WORKS ───────────────────────── */}
      <section className="py-16 md:py-20 border-t border-[var(--border)]">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <h2
              className="text-2xl md:text-3xl font-bold text-[var(--text)]"
              style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
            >
              How generation credits work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-2)] mx-auto mb-4">
                <span className="text-xl font-bold text-[var(--amber)]">1</span>
              </div>
              <p className="font-semibold text-[var(--text)] mb-1">Listing Only</p>
              <p className="text-2xl font-bold text-[var(--amber)] mb-1">1 credit</p>
              <p className="text-sm text-[var(--text-muted)]">Title, bullet points, description & backend keywords</p>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-2)] mx-auto mb-4">
                <span className="text-xl font-bold text-[var(--amber)]">2</span>
              </div>
              <p className="font-semibold text-[var(--text)] mb-1">A+ Content Only</p>
              <p className="text-2xl font-bold text-[var(--amber)] mb-1">2 credits</p>
              <p className="text-sm text-[var(--text-muted)]">Lifestyle scenes + A+ infographic modules</p>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-2)] mx-auto mb-4">
                <span className="text-xl font-bold text-[var(--amber)]">3</span>
              </div>
              <p className="font-semibold text-[var(--text)] mb-1">Complete Package</p>
              <p className="text-2xl font-bold text-[var(--amber)] mb-1">3 credits</p>
              <p className="text-sm text-[var(--text-muted)]">Listing copy + all A+ images in one generation</p>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[var(--amber)]/30 bg-[var(--amber)]/10 p-4">
            <Lightning size={20} className="text-[var(--amber)] shrink-0 mt-0.5" />
            <p className="text-sm text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text)]">Credits are deducted on confirmation,</span> not on upload. If a generation fails midway, credits are not charged. Partial successes are charged only for delivered outputs.
            </p>
          </div>
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 border-t border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-4">
          <h2
            className="text-2xl md:text-3xl font-bold text-[var(--text)] text-center mb-10"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
          >
            Frequently asked questions
          </h2>

          <div className="space-y-3">
            {[
              {
                q: "Do credits roll over?",
                a: "Starter: no rollover. Pro: up to 100 credits/month. Scale: up to 500 credits/month. Credit packs (one-time purchases) never expire.",
              },
              {
                q: "Can I cancel anytime?",
                a: "Yes. Cancel your monthly subscription at any time. Your remaining credits stay usable until they run out. No refunds on unused credits.",
              },
              {
                q: "What marketplaces are supported?",
                a: "Amazon EU (DE, NL, FR, IT, ES, UK) and Bol.com. All Amazon EU marketplaces are fully supported with compliant copy and image specs.",
              },
              {
                q: "What happens to my generations if I downgrade?",
                a: "Your past generations are preserved. Downgrade takes effect at the end of your current billing period. On Starter tier, you can access your last 50 generations.",
              },
              {
                q: "Is there a free trial?",
                a: "Yes — every new account gets 10 free credits on signup. No credit card required. Try the full product before deciding.",
              },
              {
                q: "Do you offer refunds?",
                a: "Monthly subscriptions: cancel before next billing cycle to avoid charges. Credit packs: non-refundable once purchased, but they never expire.",
              },
            ].map(({ q, a }) => (
              <details
                key={q}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface)]"
              >
                <summary className="flex cursor-pointer items-center justify-between px-6 py-4 font-medium text-[var(--text)]">
                  {q}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="transition-transform group-open:rotate-180 shrink-0 text-[var(--text-muted)]"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className="px-6 pb-4 text-sm text-[var(--text-muted)] leading-relaxed">
                  {a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER CTA ────────────────────────────────────────── */}
      <section className="py-20 border-t border-[var(--border)]">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-4"
            style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}
          >
            Ready to start?
          </h2>
          <p className="text-lg text-[var(--text-muted)] mb-8">
            Get 10 free credits on signup. No card required.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 bg-[var(--amber)] text-black rounded-full px-8 py-4 text-base font-semibold hover:bg-[var(--amber-dark)] transition-colors"
          >
            Get started free
            <ArrowRight size={18} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
}
