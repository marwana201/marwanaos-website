# WP-WEB-20C — SEO & i18n Report

## Routes & metadata (14 new pages)

| Route pair | Canonical | hreflang | og:type |
|---|---|---|---|
| `/en|nl/lessons/` | self per locale | en/nl/x-default | website |
| 6 lesson pairs | self per locale | en/nl/x-default | article |

- Per-locale titles/descriptions; NL uses localized slugs (`lineaire-verbanden`, `stelling-van-pythagoras`, etc.) — good for NL SEO.
- BreadcrumbList JSON-LD: Home → Lessons → lesson (hub: Home → Lessons).
- `check_i18n.py --strict`: **47/47 PASS** — canonical, hreflang reciprocity, sitemap validity all green.

## i18n

- Full EN/NL parity: 14 pages, mirrored structure.
- Mathematical terminology localized correctly: ricohtingscoëfficiënt, startwaarde, stelling van Pythagoras, hypotenusa, mediaan, spreiding.
- Language switcher: `data-page` slugs registered for all 7 new page-pairs; verified live rendering.
- Content fixes during QA: Spanish fragments → Dutch; Dutch callout headings → English on EN pages; long-compound h1 reworded for mobile.

## Sitemap & redirects

- `sitemap.xml`: 22 → **36 URLs**; all new entries carry en/nl/x-default alternates, `lastmod=2026-12-14`.
- `_redirects`: `/lessons`, `/lessons.html` → `/en/lessons/` 301.

## Internal linking

- Learn hub: "Lesson library" card added (EN+NL).
- Footer: `Lessons`/`Lessen` link added inside `footer-links` on all 22 existing+learn pages (nav unchanged — avoids clutter).
- Lessons cross-link to each other (next-step chain) and back to `/learn/` tutorials where pedagogically relevant.
- Lesson pages link back to `/en|nl/lessons/` hub via "All lessons" breadcrumb link.

## Notes for GSC

14 new URLs enter sitemap on next deploy. Expected discovery via sitemap + footer links site-wide. No changes to existing canonicals/hreflang.
