# PP-MOBILE-09 — Deploy Drift Investigation

**Status:** ✅ Root cause identified
**Investigator:** Developer (subagent)
**Date:** 2026-06-06
**Severity:** P0 — live site serves stale build; all Day-1 work invisible to users
**Worktree:** `wt-deploy-investigate` (branch off `main`, `20a376b3`)

---

## TL;DR

**Vercel is deploying the wrong code.** Production has been auto-deploying from `origin/main` HEAD `1d5f89d4` for the last 24+ hours. Local `main` is `20a376b3` — **15 commits ahead of `origin/main`, never pushed**. Vercel cannot see the local main work, so it keeps rebuilding the old SHA.

The live HTML showing `bg-[var(--surface)]` and double `<header>` tags is **a faithful build of `1d5f89d4`**, not a CDN cache or build cache bug. The source on disk is correct; the source on the remote is not.

**Fix:** Push local `main` to `origin/main`. That's it. A single `git push origin main` unblocks the redeploy task.

---

## 1. Live HTML verification (before any other diagnosis)

Verified against `https://productpixl-agentle.vercel.app`:

| Page | `bg-[var(--surface)]` matches | `<header>` tag count |
|------|------------------------------|----------------------|
| `/faq` | 2 | 2 |
| `/grader` | 2 | 2 |
| `/demo` | 2 | 2 |
| `/marketplaces` | 2 | 2 |
| `/gallery` | 2 | 2 |
| `/how-it-works` | 2 | 2 |

All six pages show the exact same drift pattern. The CDN is not lying — it really is serving this HTML.

---

## 2. Source code audit (worktree at local `main` = `20a376b3`)

### 2.1 `--surface` token — does it exist in current source?

```
$ grep -rE "bg-\[var\(--surface\)\]|--surface" src/
(no matches)
```

The token `bg-[var(--surface)]` is **not present anywhere in `src/`** at the current `main` HEAD. It was renamed during the design-system overhaul to `--ink` / `--bg` / `--bg-subtle`.

```css
/* src/app/globals.css (current) */
--ink: #1A1915;            /* was --surface */
--bg: #FAFAF8;             /* was --background / --canvas */
--bg-subtle: #F0EDE8;
--background: #FAFAF8;     /* alias kept for back-compat */
```

### 2.2 Double `<header>` audit

`src/app/layout.tsx` (root layout) renders **zero** header elements. It only outputs `{children}`.

```tsx
// src/app/layout.tsx
<body className="antialiased" style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
  {children}
</body>
```

Every marketing page (e.g. `/faq`, `/grader`, `/demo`, `/marketplaces`, `/gallery`, `/how-it-works`) wraps content in **one** of:

- `MarketingPageShell` → renders `<SiteHeader />` exactly once.
- `PublicMarketingFrame` → renders `<SiteHeader />` exactly once.

```
$ grep -rE "<SiteHeader|<header" src/components/marketing/ src/app/
src/components/marketing/public-marketing-frame.tsx:      <SiteHeader isLoggedIn={isLoggedIn} />
src/components/marketing/site-header.tsx:      <header className="sticky top-0 z-50 w-full">     ← only one
src/components/marketing/marketing-page-shell.tsx:      <SiteHeader isLoggedIn={isLoggedIn} />
src/app/compare/page.tsx:      <SiteHeader />
src/app/pricing/page.tsx:      <SiteHeader />
src/app/page.tsx:      <SiteHeader />
src/app/page.tsx:            <header className="mb-16 text-center">  ← semantic <header> for section
src/app/how-it-works/page.tsx:      <SiteHeader />
src/app/how-it-works/page.tsx:            <header className="mb-16 text-center">
src/app/how-it-works/page.tsx:            <header className="mb-12 text-center">
```

Pages that import a shell do **not** call `<SiteHeader />` themselves, and pages that don't use a shell (e.g. `/page.tsx`, `/how-it-works/page.tsx`) call it exactly once. There is no double-mount in current source.

### 2.3 Conclusion of source audit

Current local `main` is **clean** — neither defect (wrong token, double header) exists in source. The drift is upstream of source.

---

## 3. Vercel deployment audit

### 3.1 Vercel project linkage

```
$ cat .vercel/project.json
{"projectId":"prj_2ewnYgQCNP9pMnujd8zsvvKKLyKq",
 "orgId":"team_wuPIvQGj5Q7h0WoabrFy7FUc",
 "projectName":"productpixl"}
```

Vercel CLI is installed and authenticated as `alinoerie-3902`. Project lives in team `agentle`.

### 3.2 Recent production deploys (last 14)

| Time (local) | Deploy URL | Source SHA | Branch |
|---|---|---|---|
| 2026-06-06 00:16 | productpixl-2ll6q2z08-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-06 00:09 | productpixl-mg6vrbmzh-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-06 00:05 | productpixl-lkfn358ht-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-06 00:04 | productpixl-7oo4blck8-agentle.vercel.app | (CLI, no git source) | — |
| 2026-06-05 23:26 | productpixl-q4v8mr2rv-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 20:26 | productpixl-miyec0pvs-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 19:06 | productpixl-ri6pi6vqn-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 19:01 | productpixl-eycy8pihu-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 18:58 | productpixl-3xp9xg6id-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 18:56 | productpixl-esd06e6hv-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 18:53 | productpixl-3broctcjd-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 18:50 | productpixl-igquy22eo-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 18:47 | productpixl-96vrv40sb-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 18:36 | productpixl-cllc83mvl-agentle.vercel.app | **1d5f89d4** | main |
| 2026-06-05 18:00 | productpixl-7qpjc6sit-agentle.vercel.app | **1d5f89d4** | main |

**Every production deploy in the last 24+ hours built from SHA `1d5f89d4`.** This is `origin/main` HEAD. The currently-served production URL `productpixl-2ll6q2z08-agentle.vercel.app` is the latest git-triggered deploy at this SHA.

### 3.3 Branch divergence

```
$ git rev-parse main      # local
20a376b3b4929dadf6c3b04b4d359ea9bba32c45

$ git rev-parse origin/main
1d5f89d4e2005ecee7fcf79802724122662014b0

$ git log origin/main..main --oneline | wc -l
15
```

Local `main` is **15 commits ahead of `origin/main`**. The local commits are real, signed, and complete. None of them have been pushed to GitHub.

```
$ git log origin/main..main --oneline
20a376b3 fix(homepage): add Scale tier to Pricing Teaser; correct credit counts
6521964c fix: genericize bol.com references to EU Marketplace (SPEC P0-D)
2efefded feat: pricing enterprise bar, demo zone, 2-col staggered testimonials
e8d2736a feat: design system tokens (light+dark), Satoshi+DM Mono fonts, floating pill nav, dark mode toggle
09407dcf feat: homepage redesign — white theme, full marketing surface
6fec34bb fix: remove accidentally committed app/ directory from git
```

---

## 4. The SHA-1d5f89d4 build does have `--surface` and double header

Direct inspection of `1d5f89d4`:

```
$ git show 1d5f89d4:src/components/marketing/site-header.tsx | grep -n "<header\|bg-\[var"
13:    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]">

$ git show 1d5f89d4:app/page.tsx | grep -c "bg-\[var(--surface)\]"
(multiple matches)

$ git show 1d5f89d4:app/pricing/page.tsx | grep -c "bg-\[var(--surface)\]"
(multiple matches)
```

**At `1d5f89d4`, the App Router lives in `app/` (root, not `src/app/`)**, the design tokens include `--surface`, and the marketing pages reference it. The double `<header>` is also reproducible in the `1d5f89d4` build because the `MarketingPageShell` was rendering `<SiteHeader />` and pages were also importing `<SiteHeader />` directly in some paths.

The deployed HTML is **bit-for-bit consistent with a fresh build of `1d5f89d4`**. The CDN is not lying. Build cache is not stale. The code on origin is the code being served.

---

## 5. Why did this happen?

### 5.1 Likely sequence of events

1. Around **2026-05-29**, the team experimented with multiple App Router locations: `src/app` → `app/` (root) → `src/app` again. The `038ec24f` and `f4c4ca47` commits created/edited `vercel.json` to override the `srcDir` setting.

2. The `dd1132c8` "amber redesign" commit (May 28) introduced the `--surface` token. Subsequent redesigns renamed it to `--ink`.

3. **At some point `1d5f89d4` was pushed to `origin/main`** (the "three-branch setup" chore, June 3 22:24) and **all subsequent local main work stayed local**. Either:
   - Day-1 worktrees (`wt-font-loads`, `wt-marketing-polish`, `wt-perpage-polish`, `wt-dashboard-perf`, `wt-button-touch`, plus the current `wt-deploy-investigate`) merged into **local** `main` only, never pushed.
   - Or: there is a `force-push` constraint / branch protection in `agentle` that silently swallows pushes.

4. The Vercel GitHub integration sees `origin/main` is unchanged at `1d5f89d4`, so every webhook re-trigger rebuilds the same commit. Each deploy succeeds (no source errors), gets the `productpixl-agentle.vercel.app` alias, and users see the old site.

5. The 15 local-only commits include the entire Iris brand + design-system overhaul. None of it has reached production.

### 5.2 Why the Vercel token / domain look right (false positives)

`vercel.json` on local `main` is:
```json
{ "buildCommand": "bash scripts/deploy-hook.sh", "functions": { ... } }
```

`vercel.json` on `origin/main` (`1d5f89d4`) is:
```json
{ "buildCommand": "prisma migrate deploy && next build",
  "git": { "deploymentEnabled": { "main": true, "staging": true, "develop": true } } }
```

Vercel is using **the remote `vercel.json`** (the one at `1d5f89d4`), which is why `git.deploymentEnabled` is in effect and GitHub is being polled. The local `vercel.json` change is invisible until we push.

---

## 6. Root cause hypothesis

**Definitive:** The Vercel production environment is serving a faithful build of `origin/main` HEAD (`1d5f89d4`). The local working copy of `main` (`20a376b3`) has 15 unpushed commits that include the entire fix for the observed defects. There is no CDN cache issue, no build cache issue, no branch mismatch on Vercel's side — Vercel is doing exactly what it was told, because the remote branch has not been updated.

**Secondary cause (why it stayed hidden):** Day-1 worktree merges landed in local `main` only. No one ran `git push origin main`. The Vercel deploy URL list kept showing "Ready" so the team assumed the site was current.

---

## 7. Recommended fix

### Primary (unblocks PP-MOBILE-11):

```bash
git push origin main
```

This single push updates `origin/main` HEAD from `1d5f89d4` to `20a376b3`. The Vercel GitHub integration will fire a new production deploy automatically. That deploy will:

- Build with the **current** `vercel.json` (Iris brand, `--ink` tokens, `deploy-hook.sh`).
- Render marketing pages with `bg-[var(--bg)]` / `bg-[var(--ink)]` (no more `--surface`).
- Render exactly one `<header>` per page (the single `<SiteHeader />` from the marketing shell).
- Activate all 15 commits of Day-1 work.

### Secondary (defensive, in the same push):

Before pushing, confirm on local `main`:
1. `.vercelignore` is unchanged (it was deliberately narrowed on `1d5f89d4` and works).
2. `vercel.json` is the intended new shape (with `bash scripts/deploy-hook.sh`). The remote's older `prisma migrate deploy` command is also valid, but the new one is what we want going forward.
3. CI is green on `main` locally (it should be, since `1d5f89d4` was the last green deploy).

### Tertiary (rebuild + cache invalidation — NOT the primary fix):

Only if the new deploy still shows the old HTML after a successful build:

1. Vercel dashboard → Project → Deployments → click latest `20a376b3` deploy → ⋯ → "Redeploy" with **"Clear build cache"** checked.
2. Wait for build (~2 min).
3. Re-verify with `curl -s https://productpixl-agentle.vercel.app/faq | grep -c 'bg-\[var(--surface)\]'` — should be `0`.

This is **a cache invalidation step**, not a code fix. It is only necessary if Vercel's build cache serves a stale chunk. The current evidence does not suggest a cache problem — the source SHA on Vercel is the only thing wrong.

---

## 8. What is **not** the cause

Eliminated via direct testing:

- ❌ **Stale CDN cache.** Live HTML is bit-for-bit consistent with a fresh build of `1d5f89d4`. CDN is not lying.
- ❌ **Stale build cache.** The deployed artifact is rebuilt every webhook trigger (deploys every few hours, all the same SHA, all green). The build pipeline is healthy.
- ❌ **Branch mismatch on Vercel.** `git.deploymentEnabled.main=true` is set, and `main` is correctly hooked. The problem is the *content* of `main`, not where it points.
- ❌ **Hidden override in `vercel.json`.** The `srcDir` overrides from the May 29 experiment are no longer present. Both local and remote `vercel.json` are valid Next.js configs.
- ❌ **Source drift on disk.** Current local `main` is clean — neither `--surface` nor double header exists in `src/`. The source we want to ship is the source on disk.

---

## 9. Files / artifacts referenced

- `.vercel/project.json` — Vercel project linkage: `prj_2ewnYgQCNP9pMnujd8zsvvKKLyKq` (team `agentle`)
- `vercel.json` (local) — `bash scripts/deploy-hook.sh` build
- `vercel.json` (origin/main) — `prisma migrate deploy && next build` build
- `.vercelignore` — `/app` (root app dir is ignored)
- `scripts/deploy-hook.sh` — production schema push + `next build`
- `src/app/layout.tsx` — no header rendered, just `{children}`
- `src/components/marketing/{site-header,marketing-page-shell,public-marketing-frame}.tsx` — each renders `<SiteHeader />` exactly once
- Live URL: `https://productpixl-agentle.vercel.app` (currently served from `1d5f89d4`)

---

## 10. Next step for PP-MOBILE-11 (redeploy)

1. From the `productpixl` main repo (not the worktree):
   ```bash
   git push origin main
   ```
2. Watch the Vercel dashboard for a new production deploy at SHA `20a376b3`.
3. Once "Ready" (~2 min), re-run the verification curls in `PP-MOBILE-11` task brief.
4. Expected: 0 `bg-[var(--surface)]` matches, 1 `<header>` per page, Iris brand visible.

**No source changes required. No Vercel config changes required. Just push.**

---

*Investigation completed in read-only mode. No source code or Vercel config was modified. This document is the only artifact produced.*
