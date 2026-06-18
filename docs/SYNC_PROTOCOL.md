# ProductPixl — Sync Protocol & Lane Discipline

> Loaded by every agent on every session. Hard rule: **one canonical tree, no parallel work, lanes never cross, every commit has purpose.**

---

## 1. The ONE canonical tree

| | Value |
|---|---|
| **Path** | `/home/alisionary/Documents/cursorproductpixl` |
| **GitHub** | `https://github.com/Alinoerie/productpixl` |
| **Vercel project** | `prj_2ewnYgQCNP9pMnujd8zsvvKKLyKq` (name: `productpixl`) |
| **Production URL** | `https://productpixl.vercel.app` (prod) · `https://productpixl.com` (target, not yet wired) |
| **Branches** | `main` (prod) · `staging` · `develop` (previews) |
| **Package** | `cursorproductpixl` · v0.1.0 |
| **App Router root** | `app/` (NOT `src/app/`) |

**Everything in this repo is in scope. Nothing outside it is in scope.**

If you find yourself in a different folder, **stop**. `cd` to the canonical path. Do not work in a parallel tree, even if it has files you recognise.

### Rogue trees (do not work in these)

| Path | Why rogue | Action |
|---|---|---|
| `/home/alisionary/.openclaw/workspace/projects/Active Projects/productpixl/` | No GitHub remote · 15 commits ahead of origin/main, never pushed · production-unsafe `db push` hook in `scripts/deploy-hook.sh` · no Prisma migrations | Quarantined 2026-06-18 to `~/.agentic-os/_quarantine_2026-06-18/productpixl_rogue_v1/` |
| `/home/alisionary/.kimaki/projects/productpixl/` | Spec + KB render cache (not the code) | Read-only; do not work in it |
| Any other tree with `package.json` matching `cursorproductpixl` | Not the canonical tree | Investigate origin, then quarantine |

---

## 2. Pre-work sync check (mandatory)

Before **any** commit, push, or deploy on this repo, run:

```bash
cd /home/alisionary/Documents/cursorproductpixl
bash scripts/sync-guard.sh
```

The guard checks: cwd, remote, branch (blocks direct commit to main), origin sync, working-tree cleanliness, env files, Prisma migrations, build/lint tooling.

If it exits non-zero, **do not proceed.** Fix what it flagged.

---

## 3. Lane discipline — who owns what

Each lane has ONE owner. The owner is the only agent that writes to that lane. No cross-lane work. No "while I'm in the file" edits.

| Lane | Scope | Owner | Branch pattern | Worktree? |
|---|---|---|---|---|
| **Lane A** | UI primitives (`src/components/ui/`) | Developer | `feat/lane-a-*` | one at a time |
| **Lane B** | App routes — studio + dashboard | Developer | `feat/lane-b-*` | one at a time |
| **Lane C** | App routes — onboarding/products/projects | Developer | `feat/lane-c-*` | one at a time |
| **Lane D** | API routes (`app/api/*`) | Developer | `feat/lane-d-*` | one at a time |
| **Lane E** | Background jobs (Inngest + pipelines) | Developer | `feat/lane-e-*` | one at a time |
| **Lane F** | Marketing surface (homepage, pricing, gallery) | Marketing | `feat/lane-f-*` | one at a time |
| **Lane G** | Accessibility + i18n | Developer | `feat/lane-g-*` | one at a time |
| **Lane H** | Mobile P0+P1 (touch floors, theme-color) | Developer | `mobile-p0-p1-lane-h` | one at a time |
| **Lane I** | Mobile P2+P3+P4 (gallery, breadcrumb, GSAP) | Developer | `feat/lane-i-*` | one at a time |
| **Lane Z** | Infra (CI, Vercel, Prisma, branches, env) | Developer + Archi | `chore/infra-*` | no worktree (main) |

### Lane rules (HARD)

1. **One worktree per lane.** No two worktrees on the same lane at the same time.
2. **Owner is the only writer.** A lane owner does not touch another lane's files. If a fix needs a change in another lane, file a handoff — do not edit it yourself.
3. **One commit per task.** Each commit's subject line includes the lane + UUID prefix, e.g. `feat(lane-i): picsum→showcase (P2-16)`.
4. **No "while I'm in the file" scope creep.** If you open a file for a Lane B fix and see a Lane F bug, do not fix the Lane F bug. File it, finish Lane B, hand off.
5. **No drive-by refactors.** Refactors get their own lane, their own branch, their own PR.
6. **Handoff doc required.** If your work touches more than 3 files across 2 lanes, stop and write a handoff before continuing.

---

## 4. Branch → Vercel → prod

```
local branch (feat/lane-i-mobile-fix)
  └─ push to origin
       └─ open PR against main
            └─ CI: typecheck + lint + build (must pass)
                 └─ merge to main
                      └─ Vercel auto-deploys to productpixl.vercel.app
```

**No direct push to main.** Even Ali. Use a PR. CI gates it.

For staging: merge to `staging` after `main` is green. For dev: merge to `develop` freely.

---

## 5. When in doubt

1. **Where am I?** Run `pwd`. If it's not `/home/alisionary/Documents/cursorproductpixl`, stop.
2. **What's my branch?** Run `git branch --show-current`. If it's `main` and you want to commit, stop and branch off.
3. **Am I in sync?** Run `bash scripts/sync-guard.sh`. If it fails, fix first.
4. **Whose lane am I in?** Look at the table above. If you don't know, ask Archi before editing.
5. **Is this in scope?** Read `PRODUCTPIXL_FULLSTACK_SPEC.md`. If the spec doesn't mention it, file it as a proposal, do not build it.

---

## 6. Day-1 hard rules (read once, obey forever)

- **Dev port = 3001.** Never 3000. Vercel dev uses 3000.
- **Studio Iris dark** is the authoritative brand. Legacy Amber stays on the marketing surface until Gate 5 closes it out.
- **No new AI providers.** Replicate + Tavily only. Adding OpenAI/Anthropic = rewrite the prompt router.
- **No new auth providers.** Google OAuth only.
- **No `db push` on staging/prod.** `prisma migrate deploy` is the production command.
- **Secrets stay in `.env`.** Never paste `DATABASE_URL`, Stripe keys, Replicate token, Cloudinary creds, or Resend key into commits or chat.
- **No force push to `main` or `master`.** Hard stop. Admin override only.
- **No message real humans on Ali's behalf.** Drafts only.

---

_Loaded into every session start. If this doc is stale, that's a bug — fix it in the same PR that changes the tree._
