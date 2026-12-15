# WP-WEB-20C — Lesson Library Report

Date: 2026-12-14 · Branch: `preview/next-01` · Status: **IMPLEMENTED — awaiting release authorization**

## Scope delivered

A bilingual lesson library (`/en/lessons/`, `/nl/lessons/`) with hub + 6 complete lessons across three domains, integrated into the WP-20B Learning Center.

| # | Domain | EN route | NL route |
|---|---|---|---|
| Hub | — | `/en/lessons/` | `/nl/lessons/` |
| 1 | Algebra | `/en/lessons/linear-relationships` | `/nl/lessons/lineaire-verbanden` |
| 2 | Algebra | `/en/lessons/solving-linear-equations` | `/nl/lessons/lineaire-vergelijkingen-oplossen` |
| 3 | Geometry | `/en/lessons/pythagorean-theorem` | `/nl/lessons/stelling-van-pythagoras` |
| 4 | Geometry | `/en/lessons/angles-geometric-reasoning` | `/nl/lessons/hoeken-en-meetkundige-redeneren` |
| 5 | Functions | `/en/lessons/functions-and-graphs` | `/nl/lessons/functies-en-grafieken` |
| 6 | Statistics | `/en/lessons/exploring-data` | `/nl/lessons/data-ontdekken` |

## Files added (14 HTML)

`en/lessons/{index,linear-relationships,solving-linear-equations,pythagorean-theorem,angles-geometric-reasoning,functions-and-graphs,exploring-data}.html`
`nl/lessons/{index,lineaire-verbanden,lineaire-vergelijkingen-oplossen,stelling-van-pythagoras,hoeken-en-meetkundige-redeneren,functies-en-grafieken,data-ontdekken}.html`

## Files modified

- `assets/i18n/routes.json` — 7 new slugs (18 total)
- `sitemap.xml` — 22 → **36 URLs**, `lastmod 2026-12-14`
- `_redirects` — `/lessons`, `/lessons.html` → `/en/lessons/` 301
- `en/learn/index.html`, `nl/learn/index.html` — "Lesson library"/"Lesbibliotheek" card added to hub grid
- All 22 existing locale pages — `Lessons`/`Lessen` link added inside `footer-links` (after Learn/Leren)

**Not touched:** `functions/`, GSC file, WP-20B tutorial content (only additive hub card), desktop repo.

## Lesson structure

Every lesson implements the mandated 11-part frame: audience+level → learning goals → prerequisites → context → lesson flow → student activities → teacher questions → misconceptions → formative assessment → differentiation → reflection/next step → MarwanaOS integration (existing / recommended / future).

Each lesson opens with a visible level badge and "all lessons" back-link; the hub groups lessons under Algebra / Geometry / Functions & statistics.

## MarwanaOS integration policy

Only verified features claimed as available (Whiteboard, MathLive, Math Studio, Lesson Planner). Interactive extras (parameter sliders, conjecture canvas, function explorer, data-story builder) are explicitly labelled *possible future* — didactics never subordinated to the tool.

## Test results

- `check_i18n.py --strict`: **47 PASS / 0 WARN / 0 FAIL**
- Local HTTP: all 14 files 200
- Playwright/Edge: 28 screenshots (`docs/website/screenshots/wp20c/`) — 14 routes × desktop+mobile
- Overflow: 0 issues after one fix (NL h1 long compound → reworded)
- Language switcher populated on all pages; internal lesson links verified (5–10 per page)
- Regression: `/en/`, `/nl/`, learn hub routes all 200
