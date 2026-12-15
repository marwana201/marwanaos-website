# WP-WEB-21A Production Release Report

**Date:** session date · **Merge commit:** `91147ad` · **Pushed:** `8b5a0b9..91147ad → origin/main`
**Production:** https://marwanaos-website.pages.dev/
**Scope:** WP-21A Cloudflare Web Analytics only.

## 1. Preflight

- `origin/main` @ `8b5a0b9` (WP-20B/C merge); `origin/preview/next-01` @ `980b1dc`.
- Merge-base diff `main...preview` = **47 files**: 44 HTML + `_headers` (WP-21A `1724585`), plus 2 docs (`WP_WEB_21A_PREVIEW_RELEASE_REPORT.md`, `WP_WEB_20BC_PRODUCTION_RELEASE_REPORT.md` — the latter was committed to preview after the previous production merge).
- `functions/` in diff: **0 files**. GSC verification file: **0 changes** (not in diff).
- No unexpected changes; no conflicts.

## 2. Merge & Deploy

- Separate worktree `C:\Users\marwa\AppData\Local\Temp\mw-21a-merge` on `origin/main` (detached) — local working tree and untracked `functions/` never touched.
- `git merge --no-ff origin/preview/next-01` → merge commit **`91147ad`**, clean, 47 files +294/−41.
- Verified post-merge: `git diff HEAD^1 HEAD -- functions/` = 0; GSC file diff = 0.
- Pushed `HEAD:main` → `8b5a0b9..91147ad`. Cloudflare Pages production build deployed.

## 3. Production Validation

| Check | Result |
|---|---|
| All 36 sitemap routes | **200 + exactly 1 beacon each** |
| Beacon script | `static.cloudflareinsights.com/beacon.min.js` → 200 (31,853 B) |
| CSP live | `script-src 'self' https://static.cloudflareinsights.com`; `connect-src 'self' https://cloudflareinsights.com` |
| GSC verification file | 200, **0 beacons**, byte-identical |
| Console errors | **0** on `/en/` (1440px), `/nl/lessons/` (390px), `/en/learn/visualizations` (390px), `/en/privacy` (1440px) |
| Horizontal overflow | **0** @1440 and @390px |
| Privacy texts | cookieless description live on EN/NL `/privacy` |
| Redirects | `/` → 301, `/learn` → 301 (unchanged) |
| WP-SHARE `/les/<token>` | Pages Function alive — invalid token → 404 "not found" (expected) |
| Legacy routes | `/404` custom page serves with beacon; clean-URL redirects intact |

## 4. Analytics Verification

- Beacon is live on production; pageviews will flow to Cloudflare Web Analytics under the shared site token.
- **Preview and production share token `57b0e40c…`** — dashboard aggregates both hostnames; they cannot be distinguished in the standard Cloudflare Web Analytics view (no per-hostname split in the basic dashboard).
- Token left unchanged per instructions.
- **Owner action:** verify data arrival in Cloudflare dashboard → Web Analytics → site. Early numbers include preview traffic.

## 5. Exclusions / Limits

- No other website changes; no new features; desktop repo untouched.
- `functions/` verified unchanged in merge; local stale copy remains untracked and unused.
- Dashboard-side confirmation requires owner Cloudflare access — verified client-side only (beacon present, script 200, no CSP blocks, no console errors).

## 6. Status

**PRODUCTION RELEASE SUCCESS**
