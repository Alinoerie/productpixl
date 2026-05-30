# ORCHA HANDOFF — ProductPixl Amber Redesign

## WHAT WAS BUILT

**Amber redesign of ProductPixl** — B2B SaaS, one photo → Amazon listing + A+ images.
Brand: Amber `#F59E0B` on near-black `#0F0E0D` (dark); warm off-white `#FAFAF9` (light).
Pay-per-generation credits (NOT subscription). 10 free credits signup, no card.

## PRODUCTION URL

**`https://productpixl7.vercel.app`** ← LIVE with amber redesign

Old `productpixl.vercel.app` is separate — still has old design. Do NOT touch.

## TECH STACK

- **Next.js 15.5.18** (App Router) — `/home/alisionary/Documents/cursorproductpixl`
- **Tailwind v4** with CSS variables (`var(--bg)`, `var(--fg)`, `var(--accent)`, etc.)
- **GSAP** for fade-up page load animation (opacity 0→1, translateY 20→0, 0.6s)
- **Theme:** dark/light via `localStorage` + `html.dark` class
- **Auth:** NextAuth v5 (email magic link + Google OAuth)
- **Database:** Prisma + Supabase
- **Payments:** Stripe
- **Image gen:** Replicate (NBP model)
- **Cloud storage:** Cloudinary
- **Background jobs:** Inngest
- **Email:** Resend + Nodemailer

## PROJECT STRUCTURE

```
/home/alisionary/Documents/cursorproductpixl/
├── app/                          # Next.js App Router (all pages + API routes)
│   ├── page.tsx                  # Homepage
│   ├── pricing/page.tsx
│   ├── login/page.tsx
│   ├── dashboard/page.tsx
│   ├── studio/page.tsx + /aplus /copy /images /video
│   ├── brands/ + /brands/new
│   ├── batch/ + /clone + /copy + /listing-builder
│   ├── products/ + /products/[id]
│   ├── projects/page.tsx
│   ├── gallery/page.tsx
│   ├── compare/page.tsx
│   ├── grader/page.tsx
│   ├── guides/ecommerce/page.tsx
│   ├── how-it-works/page.tsx
│   ├── integrations/ + /amazon + /shopify + /zapier
│   ├── onboarding/page.tsx
│   ├── playbooks/ + /playbooks/[slug]
│   ├── templates/page.tsx
│   ├── demo/page.tsx
│   ├── my-playbooks/page.tsx
│   ├── api/                       # All API routes
│   └── (auth)/                    # Auth pages (login, register, etc.)
├── src/
│   ├── components/                 # Shared components
│   │   ├── layout/                # app-sidebar, mobile-nav-drawer, etc.
│   │   ├── generate/             # generate-wizard
│   │   ├── studio/               # studio-overview, aplus-studio-workspace
│   │   ├── batch/                # copy-builder-workspace
│   │   ├── integrations/         # amazon, shopify, zapier integrations
│   │   ├── projects/            # projects-filter-bar
│   │   ├── account/             # credit-usage-guide
│   │   └── ui/                  # shadcn/radix primitives
│   ├── pipelines/                # image gen pipelines (Replicate, Cloudinary)
│   ├── inngest/functions/        # background job functions
│   ├── stores/                  # Zustand stores
│   ├── hooks/                   # Custom React hooks
│   └── lib/                     # Utilities
├── prisma/schema.prisma
├── tailwind.config.ts
├── next.config.ts
└── vercel.json                   # Empty — project settings on Vercel control framework
```

## KEY DESIGN DECISIONS

| Decision | Value |
|---|---|
| Page load animation | GSAP fade-up (opacity 0→1, translateY 20→0, 0.6s) |
| Credit system | 1 credit = 1 image, exports free |
| Starter credits | 10 total, one-shot, no card |
| Empty state | "Generate with AI" — no indigo default |
| Theme modes | Both light + dark ship together |
| GSAP license | Free / open-source |
| Tailwind | v4 with `@theme` block — CSS variables only, NO `dark:` classes |
| No articles in CSS | Never use "the" or "a/an" in class names |
| Brand color empty state | Empty OR "Generate with AI" |

## ORCHA ACCESS CHECKLIST

```
1. Vercel CLI logged in?
   → vercel whoami

2. GitHub repo access?
   → gh repo view Alinoerie/productpixl

3. Local project path exists?
   → ls /home/alisionary/Documents/cursorproductpixl/app/page.tsx

4. Vercel projects accessible?
   → vercel project ls | grep productpixl

5. Git push perms?
   → git -C /home/alisionary/Documents/cursorproductpixl push --dry-run

6. Key files check:
   → cat /home/alisionary/Documents/cursorproductpixl/.vercelignore
   → cat /home/alisionary/Documents/cursorproductpixl/vercel.json
```

## IMPORTANT WARNINGS

- **`.vercelignore`** — contains `app/` as commented-out exclusion. The active exclusion was removed (was blocking App Router builds). Do NOT re-add `app/` to `.vercelignore`.
- **Do NOT run `vercel build`** locally with `--prod` flag unless you mean it — it deploys immediately.
- **Vercel project `productpixl` (original)** has a stale production alias pointing to an old deployment. Do NOT touch it.
- **`productpixl7`** is the new clean project with the amber redesign.
- **No API keys or credentials** in any committed files.

## TAILWIND V4 THEME BLOCK (app/globals.css)

Brand colors are in `app/globals.css` under `@theme`. All color usage is via CSS variables:
- `var(--bg)` — page background
- `var(--fg)` — text foreground
- `var(--accent)` — brand amber `#F59E0B`
- `var(--muted)` — muted backgrounds

## GSAP SETUP (app/layout.tsx)

```tsx
// Fade-up on mount
useEffect(() => {
  gsap.from(pageRef.current, {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: 'power2.out',
  })
}, [])
```

## KANBAN BOARD

Run: `hermes kanban list` (from any directory)

The board has tasks for the ProductPixl project. Ali wants ALL tasks completed before declaring done.

## GITHUB

- Repo: `https://github.com/Alinoerie/productpixl.git`
- Branch: `main`
- Latest commit: `5d275c5` — "chore: trigger deployment with fixed .vercelignore"
- Orcha should NOT push to main without checking with Ali first.

## WHAT'S WORKING

- Homepage (amber brand, dark/light mode, GSAP fade-up)
- Pricing page
- Login / Auth (NextAuth v5)
- Dashboard
- Studio (images, A+ content, copy, video)
- Brand management
- Batch operations
- All API routes
- Image generation pipeline (Replicate → Cloudinary)

## WHAT TO VERIFY WITH ORCHA

1. All pages render correctly (homepage, pricing, login, dashboard, studio)
2. Dark/light mode toggle works
3. GSAP fade-up animation fires on page load
4. Auth flow (Google OAuth + email magic link)
5. Image generation pipeline end-to-end
6. No console errors in browser
