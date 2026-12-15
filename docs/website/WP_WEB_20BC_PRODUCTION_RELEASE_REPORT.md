# WP-WEB-20B/C-R — Production Release Report

Date: 2026-12-15 · Repo: `marwana201/marwanaos-website`
Authorization: owner-granted production release of WP-20B + WP-20C.

## Verdict: **PRODUCTION RELEASE SUCCESS**

## Merge details

| Item | Value |
|---|---|
| Source | `preview/next-01` @ `c87f1f6` |
| Target | `main` @ `09a7fa2` (incl. WP-SHARE merges) |
| Merge commit | **`8b5a0b9`** — `--no-ff`, ort strategy, zero conflicts |
| Push | `09a7fa2..8b5a0b9` → `origin/main` |
| Method | separate `git worktree` (`../marwanaos-main-merge`) — local untracked `functions/` never touched; worktree removed after push |
| Merge diff | 53 files, +1649/−39 — all within WP-20B/C scope |
| `functions/` in merge diff | **0 files** — WP-SHARE implementation preserved byte-identical |
| GSC verification file | untouched |

## Production validation — `marwanaos-website.pages.dev`

| Test | Result |
|---|---|
| 36 locale routes | **36/36 → HTTP 200** |
| `/` root | 301 → `/en/` (intended) |
| `/learn`, `/lessons` | 301 → `/en/learn/`, `/en/lessons/` |
| `sitemap.xml` | 200, **36 `<loc>`** entries |
| Canonical | self per locale, production domain |
| hreflang | en/nl/x-default reciprocal |
| Lang switcher | renders, reciprocal links |
| Console errors | **0** on all sampled pages (CSP clean) |
| Overflow @1440/@390px | 0 |
| Pages Functions (`/les/<token>`) | executes (404 for invalid token = function ran) |
| GSC file | reachable (308 clean-URL → 200) |

## Live URLs now public

- `/en/learn/`, `/nl/learn/` + 3 tutorials each
- `/en/lessons/`, `/nl/lessons/` + 6 lessons each
- Nav `Learn` + footer `Learn`/`Lessons` on all pages

## WP-SHARE protection — verified

- Merge diff contains **zero** `functions/` changes.
- `functions/` on main retains the WP-SHARE-20 waking-page version.
- Stale local untracked `functions/` was never staged, committed, or overwritten.
- `/les/` route responds via Pages Function.

## Limitations

- Screen-reader pass not run (standing limitation since WP-16).
- GSC sitemap will show 36 URLs on next fetch; expect normal re-crawl.
- Local untracked `functions/` remains stale vs main — owner may update it at convenience (not required for site operation).

## Rollback (if ever needed)

Cloudflare Pages dashboard → rollback to `09a7fa2` deployment, or `git revert -m 1 8b5a0b9` on main.
