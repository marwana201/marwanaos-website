# WP-WEB-21A Preview Release Report

**Date:** 2025 (session) · **Branch:** `preview/next-01` · **Commit:** `1724585`
**Preview:** https://preview-next-01.marwanaos-website.pages.dev/
**Scope:** Cloudflare Web Analytics beacon integration only. No production changes.

## 1. Preflight

- Branch `preview/next-01`, HEAD `bb2f968` → commit `1724585`.
- 45 modified files: `_headers` + 44 `.html`. Verified via `git status`, `git diff`, `git diff --cached`.
- `_headers` diff: exactly two CSP additions — `script-src` += `https://static.cloudflareinsights.com`; new `connect-src 'self' https://cloudflareinsights.com`. No other header changes.
- Beacon injection: exactly 1× `beacon.min.js` per file, immediately before `</body>`, in all 44 non-verification HTML files.
- GSC verification file `google2a1856eb07fe3356.html`: byte-identical to HEAD (md5 `4dd52d87…` match), 0 beacons.
- `functions/`: still untracked, never staged, untouched.
- No unexpected changes detected.

## 2. Commit & Push

- Single commit `1724585` — "feat(website): integrate Cloudflare Web Analytics beacon (WP-21A)", 45 files, +173/−41.
- Pushed `bb2f968..1724585` → `origin/preview/next-01` only.
- Cloudflare Pages preview deployment completed; new build confirmed live (beacon present).

## 3. Preview Validation

| Check | Result |
|---|---|
| All 36 sitemap routes | **200 + exactly 1 beacon each** |
| Beacon script reachable | `static.cloudflareinsights.com/beacon.min.js` → 200 (31,853 B) |
| CSP headers live | `script-src 'self' https://static.cloudflareinsights.com`; `connect-src 'self' https://cloudflareinsights.com` |
| Console errors | **0** on `/en/`, `/en/learn/`, `/nl/lessons/data-ontdekken`, `/en/privacy` (Playwright/Edge, networkidle + 2.5 s dwell) |
| CSP/beacon violations | **0** |
| Double analytics events | None — single beacon per page, single script tag |
| Legacy/redirect routes | `/en/privacy.html`→301→`/en/privacy` (beacon on final page); `/404` serves custom 404 with beacon |
| GSC file on preview | 0 beacons, unchanged |
| WP-SHARE `/les/<token>` | Pages Function alive — invalid token → 404 "not found" (expected) |
| Mobile layout | unchanged — beacon is a non-rendering script; no layout impact |
| Privacy text | accurate cookieless description live on `/en/privacy`, `/nl/privacy`, `/privacy` |

Note: NL lesson slugs are translated (e.g. `/nl/lessons/data-ontdekken`); EN slugs do not apply to NL — verified correct, not a regression.

## 4. Cloudflare Web Analytics dashboard

- Beacon fires from preview hostname `preview-next-01.marwanaos-website.pages.dev`.
- Cloudflare Web Analytics reports per-site; preview and production share the same site token, so **dashboard data mixes preview + production traffic**. Cloudflare does not split by hostname in the standard dashboard view.
- Recommendation: treat early dashboard numbers as combined; production-only baseline can be approximated after production release, or filter by path/hostname if the dashboard exposes it.
- **Owner action:** confirm data appears in Cloudflare dashboard (Web Analytics → site) after some preview visits.

## 5. Exclusions (verified)

- Production `main`: untouched — no merge, no push, no deploy.
- `functions/`: 0 changes in commit.
- GSC verification file: byte-identical.
- Older untracked docs, screenshots: remain untracked, not committed.
- Working tree after commit: 0 modified tracked files.

## 6. Limitations

- Dashboard-side data verification requires owner access to Cloudflare; beacon delivery and CSP compatibility verified client-side only.
- Preview traffic will be indistinguishable from production in aggregate analytics until production release.

## 7. Status

**PREVIEW RELEASE SUCCESS** — awaiting explicit authorization for production merge/release.
