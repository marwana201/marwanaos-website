# MS-22 — Visual Polish & Responsive Consistency Report

**Status: `READY FOR REVIEW`**
**Date:** 2026-12-30
**Repo:** `marwana201/marwanaos-website`

---

## 1. Git basis

| Item | Value |
|---|---|
| Base branch | `origin/main` |
| Base commit | `5855480` ("Update website for Microsoft Store launch") |
| Work branch | `visual-polish-ms22` (tracks `origin/main`) |
| PR #9 / `store-launch-followup` | **Untouched** — no commits, no merge, no push |
| Production / Cloudflare | **Untouched** — nothing deployed |

Working tree contained only pre-existing untracked files (docs, `assets/logo-512.png`); none were modified or committed.

## 2. Changed files

| File | Change |
|---|---|
| `styles.css` | 3 surgical edits (see §5) — the **only** production-code change |
| `docs/website/MS22_VISUAL_POLISH_REPORT.md` | This report (new) |
| `docs/website/visual-qa/ms22-before/` | 84 before-screenshots (new) |
| `docs/website/visual-qa/ms22-after/` | 84 after-screenshots (new) |
| `tools/ms22_visual_audit.py`, `tools/ms22_screenshots.py` | Audit/screenshot tooling (new, untracked helpers) |
| `tools/ms22_audit_*.json` | Raw measurement data (untracked) |

No HTML, JS, SEO, redirect, sitemap, or content files were modified.

## 3. Audit scope

- **Pages:** all 38 public pages — EN+NL × {index, product, educators, community, download, getting-started, privacy, roadmap} + learn/{index,start,visualizations,whiteboard-basics} + lessons/{index + 6 lessons}.
- **Viewports:** 1920×1080, 1536×864, 1366×768, 1280×800, 1200×800, 1024×768, 768×1024, 390×844, 360×800 (all 7 required + 2 breakpoint-adjacent).
- **Themes:** light + dark (via `prefers-color-scheme`, same mechanism as `theme.js`).
- **Method:** real Chromium rendering (Playwright), DOM measurements — nav-cta line count via Range rects, horizontal overflow (`scrollWidth > clientWidth`), clipped text (`scrollWidth > clientWidth` on text elements), nav/link heights, per-page button inventory.
- **Runs:** 684 page-loads before/after, 0 errors.

## 4. Findings (before → after)

### F1 — FIXED: nav-cta wrapped to 2 lines on all desktop widths

**Before:** on 35 of 38 pages, at 1366/1536/1920 px the header CTA ("Get it on Microsoft Store ↗" / "Download via Microsoft Store ↗" / "Explore on GitHub ↗") shrank inside the flex `.nav-wrap` and broke onto two lines → nav height 63 px, unbalanced header. Only the 3 EN pages with the short "GitHub ↗" label escaped.

**Root cause:** `.container` caps the header row at 1160 px regardless of viewport. Brand + 7 nav links + theme toggle (with text label) + language switcher exceed that budget, so flex items shrank; `.nav-cta` had no `flex-shrink`/`white-space` guard and absorbed the deficit as wrapped text.

**After:** CTA is a single-line pill at every width; nav height is a uniform 39 px on all single-row layouts.

### F2 — FIXED: residual nav-link wrapping at 1101–1240 px (NL worst)

After the first guard, the rigidity moved the shrink to nav links: "For educators" / "Our approach" wrapped to 2 lines (nav height 55 px) on long-label pages, and NL overflowed the viewport horizontally (~1051–1330 px) because "Download via Microsoft Store ↗" is ~30 px wider than EN.

**Fix:** the compact nav variant (already designed for 1051–1240 px: 12.5 px font, tighter padding, icon-only theme toggle) now applies to **all** single-row widths ≥1241 px, and the two-row wrapped header now covers 641–1240 px. Rationale: the `.container` 1160 px cap means the full-size nav + labeled theme toggle can never fit on one row — the compact variant is the only one that fits EN and NL.

**After:** zero wrapped links, zero horizontal overflow, uniform 39 px nav ≥1241 px; wrapped zone (navH 50 px @1024/1200, 89 px @768 tablet) is pixel-identical to before — no regression.

### F3 — PASS: everything else

- Horizontal overflow: **0** occurrences (before & after, all pages/viewports/themes).
- Clipped/truncated text: **0** occurrences.
- Buttons: single `.button` system (pill radius, primary/secondary variants, consistent padding/hover) — no inconsistencies found.
- Footer, heroes, cards, grids, tables (`td`/`th` checked on lesson pages): no flags.
- Hover/focus/active states: unchanged CSS, still intact.
- NL/EN parity: both languages verified at every viewport; NL-specific overflow eliminated.
- Light/dark: identical geometry in both themes; dark color layers (`site-theme.css` for content pages, `eclipse.css` for index) are intentionally separate but consistent — no action needed.

## 5. Exact CSS changes (`styles.css`)

```css
/* 1) base .primary-nav .nav-cta rule — prevent the pill from shrinking/wrapping */
.primary-nav .nav-cta{flex-shrink:0;white-space:nowrap;margin-left:10px;padding:10px 18px;...

/* 2) wrapped header row: was 641–1050 px, now 641–1240 px */
@media(min-width:641px) and (max-width:1240px){...}   /* was max-width:1050px */

/* 3) compact single-row nav: was 1051–1240 px, now all widths ≥1241 px */
@media(min-width:1241px){...}                        /* was 1051–1240 px */
```

No new colors, fonts, frameworks, or selectors introduced. All values reuse the existing designed breakpoints.

## 6. Visual verification

- **Screenshots:** `docs/website/visual-qa/ms22-before/` and `ms22-after/` — 84 PNGs each: 7 representative pages (EN+NL index/download/product/roadmap/privacy) × 6 viewports (1920/1366/1024/768/390/360) × light+dark, real Chromium rendering.
- Key comparison: `l_l1366_en_index.png` / `d_d1920_nl_index.png` — before shows the two-line CTA; after shows the single-line pill.
- Note: images could not be machine-inspected in this environment; correctness is established by the DOM metrics above (line counts, heights, overflow flags) which are deterministic.

## 7. Test results

| Check | Result |
|---|---|
| `check_i18n.py` | **49/49 PASS** |
| JSON-LD structured data | **56 blocks, 0 invalid** |
| Horizontal overflow (684 loads) | **0** |
| Wrapped CTA / wrapped nav links | **0** (was 35/38 pages) |
| Clipped text | **0** |
| Required resolutions 1920/1536/1366/1024/768/390/360 | **PASS** (+1280/1200 boundary) |
| NL/EN parity | **PASS** |
| Light/dark themes | **PASS** |
| Internal links / routes | **PASS** (all 38 resolve, sitemap 38 URLs valid) |
| SEO/canonicals/hreflang/redirects/sitemap | **PASS — untouched** |

## 8. Remaining attention points

1. **Theme toggle is now icon-only (◐) at all desktop widths ≥1241 px** — previously it showed "Light theme"/"Donker thema" text at ≥1241. This matches the already-shipped behavior for 1051–1240 px and is required for the nav to fit; the button keeps its `aria-label`. *Status: NEEDS REVIEW (owner aesthetic sign-off).* If the text label must return on large screens, the alternative is a wider header container — a larger design change I did not make.
2. **Header is two rows for 641–1240 px** (was 641–1050). At e.g. 1152×864 the header is taller. This is the existing designed wrap layout, applied earlier. *Status: NEEDS REVIEW (minor).*
3. Mobile ≤640 px and tablet-wrap layouts are byte-identical to before (navH 89 @768 unchanged).

## 9. Confirmation

- PR #9 (`store-launch-followup`): **not modified, not merged, not pushed**.
- Production website & Cloudflare: **untouched** — all testing was against a local `http.server` instance.
- No product claims, Store IDs, URLs, privacy content, SEO elements, or redirects were changed.
- Only `styles.css` changed in production code; everything else is report/screenshot/tooling artifacts.

## Verdict: **READY FOR REVIEW**

Stop point reached. Awaiting explicit owner permission before any push/merge/deploy.
