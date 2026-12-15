# WP-WEB-20B/C-R — Controlled Release Execution Report

Date: 2026-12-15 · Repo: `marwana201/marwanaos-website`
Scope executed: **preview release only** — production (`main`) untouched.

## Verdict: **PREVIEW RELEASE SUCCESS**

## Commits on `preview/next-01` (pushed `f99f87f..de6ba40`)

| Commit | Content |
|---|---|
| `be79ef9` | feat: EN/NL Learning Center + lesson library — 22 new HTML files |
| `f6c3227` | feat: routes.json (18 slugs), sitemap (36 URLs), `_redirects`, check_i18n nested-path fix, nav/footer links on 14 locale pages |
| `93140ad` | docs: 11 WP-20B/20C reports |
| `de6ba40` | fix: inline styles → `.u-*` utility classes (CSP `style-src 'self'` violation found during preview validation) |

## Files in release

- **Added:** `en/learn/` (4), `nl/learn/` (4), `en/lessons/` (7), `nl/lessons/` (7), 11 report docs
- **Modified:** `_redirects`, `assets/i18n/routes.json`, `sitemap.xml`, `tools/check_i18n.py`, `styles.css`, 14 locale HTML (nav/footer links)

## Files excluded (verified)

- `functions/` — still untracked (`??`), `git diff main...HEAD -- functions/` = **0 lines** → release contains zero functions changes; stale local `les/[token].js` was never staged
- `docs/website/screenshots/` (15 MB) — excluded
- Older docs WP-17B/18/19A/20A — excluded per scope
- GSC verification file — untouched (already on main)
- Desktop repo — untouched

## Preview validation — `preview-next-01.marwanaos-website.pages.dev`

| Test | Result |
|---|---|
| All 36 routes | **36/36 → HTTP 200** (clean URLs resolve natively) |
| `/learn`, `/lessons` redirects | 301 → `/en/learn/`, `/en/lessons/` |
| sitemap.xml | 200, 36 `<loc>` entries |
| Canonical/hreflang | correct per locale (canonical → production domain, established pattern) |
| Titles | EN/NL correct on learn + lessons hubs |
| Console errors | **0** after CSP fix (was 4–8/page before `de6ba40`) |
| Horizontal overflow @390px | 0 on sampled pages |
| Language switcher | renders, reciprocal hrefs verified |
| `check_i18n --strict` | 47 PASS / 0 FAIL (local, same tree as preview) |
| WP-SHARE protection | `functions/` diff vs main = empty; merge will not touch it |

## Issue found & fixed during validation

Inline `style=""` attributes (114 occurrences) violated the strict CSP (`style-src 'self'`) — invisible locally (no CSP headers on `http.server`), blocked on Pages. Fixed in `de6ba40` via `.u-mt-0/.u-mt-10/.u-mt-14/.u-my-18` utility classes appended to `styles.css`. Re-validated: 0 console errors.

## Merge proposal to `main` (NOT executed)

```
git fetch origin
git worktree add ../marwanaos-main-merge main   # or origin/main
git -C ../marwanaos-main-merge merge --no-ff preview/next-01
git -C ../marwanaos-main-merge diff HEAD^..HEAD --stat   # verify scope
git -C ../marwanaos-main-merge push origin HEAD:main
git worktree remove ../marwanaos-main-merge
```

Worktree avoids the untracked `functions/` conflict entirely; `functions/` is not in the preview diff so the merge cannot alter it. WP-SHARE commits on `main` are preserved (merge, not rebase).

## Production risk assessment

| Risk | Level |
|---|---|
| functions/ regression | **None** — not in diff; verified 0-line diff |
| Content regression | Low — additive pages + nav/footer links only |
| CSP/style issues | Resolved — re-validated on preview |
| Sitemap surge 14→36 | Low — valid XML, standard re-crawl |
| Rollback | Cloudflare Pages instant rollback / `git revert -m 1` |

## Status

**PREVIEW RELEASE SUCCESS** — awaiting explicit authorization for the `main` merge and production deployment.
