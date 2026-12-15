# WP-WEB-20B — Learning Center Implementation Report

Date: 2026-12-14 · Branch: `preview/next-01` · Status: **IMPLEMENTED — awaiting release authorization**

## Scope delivered

New bilingual Learning Center (`/en/learn/`, `/nl/learn/`) with hub + 3 didactic tutorials.

| Route | File | Purpose |
|---|---|---|
| `/en/learn/` `/nl/learn/` | `en|nl/learn/index.html` | Hub with 6 categories |
| `/en/learn/start` `/nl/learn/start` | `en|nl/learn/start.html` | Tutorial 1: Getting Started |
| `/en/learn/whiteboard-basics` `/nl/learn/whiteboard-basics` | `en|nl/learn/whiteboard-basics.html` | Tutorial 2: Whiteboard Basics |
| `/en/learn/visualizations` `/nl/learn/visualizations` | `en|nl/learn/visualizations.html` | Tutorial 3: Visualizations (linear functions) |

## Files changed / added

**Added (8 HTML):** `en/learn/{index,start,whiteboard-basics,visualizations}.html`, `nl/learn/{...}.html`

**Modified:**
- `assets/i18n/routes.json` — 4 new slugs (`learn`, `learn-start`, `learn-whiteboard-basics`, `learn-visualizations`)
- `sitemap.xml` — 8 new `<url>` entries (22 total), `lastmod 2026-12-14`
- `_redirects` — `/learn`, `/learn.html` → `/en/learn/` 301
- `tools/check_i18n.py` — sitemap validator now uses `rglob` + nested-path URL mapping
- 14 existing locale pages — `Learn`/`Leren` link added to nav and footer (before Community)

**Not touched:** `functions/`, GSC verification file, all existing content/SEO config, desktop repo.

## Design notes

- Reuses existing design system: `page-hero`, `eyebrow`, `eco-grid`/`eco-card`, `callout`, `section`, `container narrow` — consistent with Elegant Floating Glass identity; no dashboard-style clutter.
- Hub presents 6 categories; two point to tutorials, others to existing pages (Getting started, Educators) to avoid dead ends.
- All tutorials describe only verifiably existing features: Whiteboard pages, MathLive formula editor, concept maps, Lesson Planner, Download flow.
- Language switcher works via existing `data-page` + `routes.json` mechanism — verified rendering reciprocal EN↔NL links.

## Test results

- `tools/check_i18n.py --strict`: **33 PASS / 0 WARN / 0 FAIL**
- Local HTTP: all 8 new `.html` files 200; clean URLs resolve on Cloudflare Pages (same mechanism as existing pages)
- Playwright (Edge): 16 screenshots — `docs/website/screenshots/wp20b/` (8 routes × desktop 1440px + mobile 390px)
- Overflow check: **0 horizontal overflow** on all 8 pages at both viewports
- Regression: `/en/`, `/nl/`, `/en/product`, `/nl/community`, `/en/download`, `/sitemap.xml`, `/robots.txt` all 200
- Language switcher: populated on all new pages, correct reciprocal hrefs
