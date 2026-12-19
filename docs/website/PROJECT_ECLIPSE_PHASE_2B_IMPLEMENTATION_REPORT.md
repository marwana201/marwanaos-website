# PROJECT ECLIPSE — Phase 2B Implementation Report

## Scope delivered

C+ homepage (Modern Teacher Workspace + Scientific Editorial discipline + restrained Blueprint details) implemented locally for **three homepage routes**: `/` (legacy EN), `/en/`, `/nl/`. Light + Dark themes with manual toggle and `prefers-color-scheme` default. Self-hosted fonts. **Zero git operations.**

## Files changed

| File | Change |
|---|---|
| `index.html` | Rewritten to evolved design (legacy `.html` links preserved, root canonical kept) |
| `en/index.html` | Rewritten to evolved design (all SEO/i18n/JSON-LD/hreflang preserved verbatim) |
| `nl/index.html` | Same, full Dutch copy; legacy NL conventions kept ("Downloaden", "In ontwikkeling") |

## Files added

| File | Purpose |
|---|---|
| `assets/eclipse.css` | Homepage-only design layer: tokens, dark theme, hero frame, shot cards, workflow, showcase, status strip, ECLIPSE card, theme toggle, fonts |
| `assets/theme.js` | Synchronous head bootstrap — sets `data-theme` pre-paint (no FOUC), CSP-safe external file |
| `assets/eclipse.js` | Theme toggle wiring, localStorage persistence, theme-color meta, localized labels |
| `assets/fonts/newsreader-{500,600,700}.woff2` | Serif display accent — SIL OFL |
| `assets/fonts/jetbrains-mono-{400,500,700}.woff2` | Spec/figure labels — SIL OFL |

## Files deliberately untouched

`styles.css`, `script.js`, `assets/i18n/**`, `functions/**`, `_headers`, `_redirects`, `sitemap.xml`, `robots.txt`, `google2a1856eb07fe3356.html`, all non-homepage pages (en/*, nl/*, legacy *.html), all product/screenshot assets, desktop repo, git state (no add/commit/push/branch).

## Design decisions

1. **Isolated layer**: new `eclipse.css`/`eclipse.js` loaded only on the 3 homepage routes — zero blast radius on the other ~33 pages.
2. **Evolution, not replacement** (owner addendum): kept headline, eyebrow system, hero-bottom strip, product/eco card structure, philosophy/teacher/closing sections, footer, blue accent, Manrope/DM Sans. Replaced only the CSS mock-window hero visual with a real desktop screenshot; replaced card mini-windows with real localized screenshots.
3. **Honest status correction**: MarwanAI now labeled **Beta** (was "In development" — RELEASE_NOTES says beta; beta is the accurate, still-conservative label).
4. **MarwanAI card image caveat**: uses math-toolbox capture (no dedicated MarwanAI `images/products/` asset); real MarwanAI shot used in showcase. Documented in screenshot review.
5. **ECLIPSE section is informational only** — non-clickable, no dates/commitments, explicitly "design discovery · Phase E1".
6. **No new external requests**: fonts self-hosted; only existing Cloudflare beacon remains external.
7. **Status strip numbers** (17/3/6) come from the Phase-1 product-truth audit; Windows 10/11 + local-first verified.

## Theme implementation

`data-theme` on `<html>`; `theme.js` in `<head>` (not deferred) resolves localStorage → `prefers-color-scheme` → light, before first paint. `eclipse.css` dark block overrides shared `styles.css` vars so retained components (nav, cards, footer, philosophy, teacher panel) theme without markup changes. Toggle persists via localStorage for the session.

## Known limitations

- MarwanAI platform-card visual is math-toolbox, not MarwanAI (capture gap).
- `assets/screenshots/*` gallery images are language-neutral (EN UI) on the NL page — consistent with existing product page behavior.
- Dark theme not yet contrast-machine-verified per element.
- Only 5 homepage screenshots exist in `assets/screenshots/`; richer per-app coverage exists under `assets/images/products/` for future `/apps/` page.

## Suggested next phase (2C — pending owner approval)

Owner visual review → decide: (a) approve homepage for commit/release train, (b) request adjustments, (c) proceed to `/apps/` + `/roadmap/` pages reusing `eclipse.css` components, (d) schedule dedicated screenshot session for capture gaps.

## Git state at handoff

`M index.html`, `M en/index.html`, `M nl/index.html` + untracked `assets/eclipse.{css,js}`, `assets/theme.js`, 6 font files, 5 docs reports, plus all pre-existing untracked ECLIPSE/WP docs. **Nothing staged, committed, pushed, or deployed.**
