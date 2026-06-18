#!/usr/bin/env bash
# ============================================================================
# productpixl sync-guard.sh
# Run this before any commit, push, or deploy on the productpixl repo.
# Exits non-zero on any violation.
# ============================================================================
set -euo pipefail

# -------- Config: the ONE canonical tree --------
CANONICAL_REPO="/home/alisionary/Documents/cursorproductpixl"
CANONICAL_REMOTE="https://github.com/Alinoerie/productpixl.git"
ROGUE_TREE="/home/alisionary/.openclaw/workspace/projects/Active Projects/productpixl"

# Colors (only when stdout is a tty)
if [[ -t 1 ]]; then
  RED='\033[0;31m'; YEL='\033[1;33m'; GRN='\033[0;32m'; BLU='\033[0;34m'; NC='\033[0m'
else
  RED=''; YEL=''; GRN=''; BLU=''; NC=''
fi
ok()   { printf "${GRN}✓${NC} %s\n" "$*"; }
warn() { printf "${YEL}⚠${NC} %s\n" "$*" >&2; }
fail() { printf "${RED}✗${NC} %s\n" "$*" >&2; exit 1; }
hdr()  { printf "\n${BLU}── %s ──${NC}\n" "$*"; }

# -------- 1. CWD check --------
hdr "1. Working directory"
CWD="$(pwd)"
if [[ "$CWD" == "$CANONICAL_REPO"* ]]; then
  ok "cwd is inside canonical repo: $CWD"
else
  fail "cwd is $CWD. Canonical repo is $CANONICAL_REPO. cd there first."
fi

# -------- 2. Git repo + remote check --------
hdr "2. Git remote"
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  fail "Not a git repo. Are you in the right tree?"
fi
REMOTE="$(git config --get remote.origin.url 2>/dev/null || echo "")"
if [[ "$REMOTE" != "$CANONICAL_REMOTE" ]]; then
  fail "remote.origin.url is '$REMOTE'. Expected: $CANONICAL_REMOTE"
fi
ok "remote OK: $REMOTE"

# -------- 3. Branch check --------
hdr "3. Branch"
BRANCH="$(git branch --show-current)"
case "$BRANCH" in
  main|staging|develop)
    warn "On protected branch: $BRANCH. Commits here go to prod."
    if [[ "$BRANCH" == "main" && "${ALLOW_MAIN:-0}" != "1" ]]; then
      fail "Direct commit to main is blocked. Branch off first, or set ALLOW_MAIN=1."
    fi
    ;;
  feat/*|fix/*|chore/*|docs/*|refactor/*|test/*)
    ok "On feature branch: $BRANCH"
    ;;
  *)
    warn "Unusual branch name: $BRANCH. Should match feat/* fix/* etc."
    ;;
esac

# -------- 4. Sync with origin --------
hdr "4. Sync with origin"
git fetch origin --prune --quiet 2>&1 | head -5 || warn "fetch failed (offline?)"
AHEAD=$(git rev-list --left-right --count "$BRANCH"..."origin/$BRANCH" 2>/dev/null | awk '{print $1}' || echo "?")
BEHIND=$(git rev-list --left-right --count "$BRANCH"..."origin/$BRANCH" 2>/dev/null | awk '{print $2}' || echo "?")
if [[ "$AHEAD" == "0" && "$BEHIND" == "0" ]]; then
  ok "In sync with origin/$BRANCH (0 ahead / 0 behind)"
else
  warn "Drift: $AHEAD ahead, $BEHIND behind origin/$BRANCH"
  if [[ "$AHEAD" != "0" ]]; then
    warn "Local has unpushed commits. Push before opening a PR."
  fi
  if [[ "$BEHIND" != "0" ]]; then
    warn "Local is behind origin. Run: git pull --rebase origin $BRANCH"
  fi
fi

# -------- 5. Working tree status --------
hdr "5. Working tree"
if git diff --quiet HEAD 2>/dev/null && git diff --cached --quiet 2>/dev/null; then
  ok "Clean working tree"
else
  warn "Working tree has uncommitted changes:"
  git status --short | head -10
  if [[ "${ALLOW_DIRTY:-0}" != "1" ]]; then
    fail "Commit or stash before proceeding (or set ALLOW_DIRTY=1 to override)."
  fi
fi

# -------- 6. Rogue tree check (warn only — the tree still exists on disk) --------
hdr "6. Rogue tree awareness"
if [[ -d "$ROGUE_TREE" ]]; then
  warn "Rogue tree still on disk: $ROGUE_TREE"
  warn "It is NOT connected to GitHub or Vercel. Do not work in it."
  warn "If you have unfinished work there, cherry-pick to a feature branch on the canonical repo."
else
  ok "Rogue tree is gone (or quarantined). Good."
fi

# -------- 7. Env files --------
hdr "7. Env files"
for f in .env.example .env.local; do
  if [[ -f "$f" ]]; then ok "$f present"; else fail "$f missing"; fi
done
if [[ -f .env.production.local ]]; then
  ok ".env.production.local present (12 keys expected)"
else
  warn ".env.production.local missing — needed for Vercel-style prod build locally"
fi

# -------- 8. Prisma migrations --------
hdr "8. Prisma migrations"
if [[ -d prisma/migrations ]] && [[ -n "$(ls -A prisma/migrations 2>/dev/null | grep -v migration_lock)" ]]; then
  COUNT=$(ls -d prisma/migrations/*/ 2>/dev/null | wc -l)
  ok "prisma/migrations has $COUNT migration(s)"
else
  fail "prisma/migrations missing or empty. No migration history = unsafe prod deploys."
fi

# -------- 9. Build sanity --------
hdr "9. Build sanity (pnpm)"
if [[ -f pnpm-lock.yaml ]]; then ok "pnpm-lock.yaml present"; else fail "no lockfile"; fi
if command -v pnpm >/dev/null 2>&1; then ok "pnpm: $(pnpm --version)"; else fail "pnpm not on PATH"; fi
if [[ -f node_modules/next/package.json ]]; then ok "node_modules/next installed"; else warn "no node_modules — run pnpm install"; fi

# -------- 10. Lint sanity --------
hdr "10. Lint sanity"
if grep -q '"lint"' package.json; then ok "lint script present"; else warn "no lint script"; fi

# -------- Done --------
hdr "sync-guard result"
printf "${GRN}✓ PASS${NC} — proceed with your commit/push/deploy.\n"
