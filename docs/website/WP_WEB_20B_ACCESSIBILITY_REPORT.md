# WP-WEB-20B — Accessibility Report

## Automated checks (Playwright/Edge, all 8 pages × 2 viewports)

| Check | Result |
|---|---|
| Horizontal overflow @1440px | PASS — 0/8 pages |
| Horizontal overflow @390px | PASS — 0/8 pages |
| `<h1>` present, single per page | PASS |
| `lang` attribute per locale | PASS (`en`/`nl`) |
| Skip link → `#main` | PASS (inherited template) |
| Language switcher rendered | PASS — semantic `<nav>` + `hreflang`/`lang`/`aria-current` |
| Heading hierarchy | PASS — h1 → h2 sections → h3 in callouts |
| Images | N/A — no raster images on new pages (text-only design) |

## Manual review points

- Color contrast: reuses existing tokens (verified in WP-16 regression — unchanged).
- Focus styles: inherited from `styles.css` (unchanged).
- `aria-label` on nav landmarks present in both locales.
- Math formulas written as text (`y = ax + b`) — readable by screen readers; no MathML/MathJax dependency added (consistent with existing site).
- Reading level: plain language, short paragraphs, lists — suitable for international teacher audience.

## Limitations

- No screen-reader pass performed (consistent with WP-16 status: NOT RUN).
- No automated axe/Lighthouse run in this phase.

## Verdict

**PASS with same limitations as WP-16** — no new accessibility risks introduced; all inherited patterns verified working on new routes.
