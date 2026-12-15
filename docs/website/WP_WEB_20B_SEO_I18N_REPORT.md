# WP-WEB-20B — SEO & i18n Report

## Routes & metadata

| Route | Canonical | hreflang | Title (EN) |
|---|---|---|---|
| `/en/learn/` | self | en/nl/x-default | Learning Center \| MarwanaOS |
| `/nl/learn/` | self | en/nl/x-default | Leercentrum \| MarwanaOS |
| `/en/learn/start` (+nl) | self | reciprocal | Getting Started with MarwanaOS \| ... |
| `/en/learn/whiteboard-basics` (+nl) | self | reciprocal | Whiteboard Basics \| ... |
| `/en/learn/visualizations` (+nl) | self | reciprocal | Teaching Mathematics Through Visualizations \| ... |

- Meta descriptions ~150 chars, per-locale, keyword-led.
- OG/Twitter tags present; `og:type=article` on tutorials.
- BreadcrumbList JSON-LD: Home → Learn → tutorial (hub: Home → Learn).

## i18n

- Full EN/NL parity: 8 pages, mirrored structure, native-quality Dutch (not machine-literal).
- `routes.json`: 11 slugs; `check_i18n.py --strict` → **33/33 PASS** including canonical/hreflang validation for all new slugs.
- Language switcher: `data-page` attributes correct; verified live — renders reciprocal links (`/en/learn/start` ↔ `/nl/learn/start`).

## Sitemap & redirects

- `sitemap.xml`: 14 → **22 URLs**, new entries carry en/nl/x-default alternates, `lastmod=2026-12-14`.
- `_redirects`: `/learn`, `/learn.html` → `/en/learn/` (matches existing locale-root pattern).
- `robots.txt` unchanged (still allows all + sitemap reference).

## Checker fix

`tools/check_i18n.py` sitemap validation used non-recursive `glob("*.html")`; updated to `rglob` with nested-path → URL mapping so `en/learn/index.html` → `/en/learn/` and `en/learn/start.html` → `/en/learn/start` validate correctly. All 22 sitemap URLs resolve.

## Notes for GSC

New URLs enter sitemap on next deploy; expect discovery via sitemap + internal links (nav/footer on all 14 existing pages). No canonical/hreflang changes to existing pages.
