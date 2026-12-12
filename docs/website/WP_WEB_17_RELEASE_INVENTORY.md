# WP-WEB-17 — RELEASE INVENTORY

**Datum:** 2026-12-12 · **Audit-only, geen commits**

## Git-state

| Item | Waarde |
|---|---|
| Branch | `preview/next-01` |
| Preview HEAD | `93b1aaf` (origin gesynchroniseerd) |
| Production HEAD (`main`) | `bef2d98` |
| Commits `main..preview` | 5: `bc256c8`, `85304ca`, `b530bb6`, `ae7f298`, `93b1aaf` |
| Productie-diff | **63 bestanden, +3403/−239** |

## Productie-diff classificatie (main → preview)

| Categorie | Bestanden |
|---|---|
| WP-WEB-12 i18n-infrastructuur | `_redirects`, `assets/i18n/{en,nl,routes}.json`, `assets/i18n/i18n.js`, `tools/check_i18n.py` |
| WP-WEB-13 locale trees | `en/` (7 pagina's), `nl/` (7 pagina's), `sitemap.xml`, `styles.css` (+lang-switch), `tools/build_en_locale.py` |
| WP-WEB-14 screenshots | `assets/images/products/` (23 bestanden) + product-pagina's |
| Documentatie (WP-12 t/m 14) | 17 bestanden `docs/website/` |

**Geen `functions/` in de diff** — Share Functions blijven
untracked en uitgesloten.

## Uncommitted wijzigingen (post-`93b1aaf`)

| Bestand | WP | Classificatie |
|---|---|---|
| `en/privacy.html` | 15 | SEO — meta/OG/Twitter description uitgebreid |
| `nl/privacy.html` | 15 | SEO — idem NL |
| `styles.css` | 16 | Bugfix — header-overflow 641–850px |
| `docs/website/WP_WEB_14C_RELEASE_REPORT.md` | 14C | documentatie |
| `docs/website/WP_WEB_15_*.md` (6) | 15 | documentatie |
| `docs/website/WP_WEB_16_*.md` (6) | 16 | documentatie |
| `functions/` | — | **UITGESLOTEN** — untracked, niet staged, niet deployed |

## Code-diff verificatie

- `en/privacy.html`: 3 meta-tags (description, og:description,
  twitter:description) →-expanded, correct Engels, ~110 tekens.
- `nl/privacy.html`: idem, correct Nederlands.
- `styles.css`: **+1 regel** — additive media query
  `@media(min-width:641px) and (max-width:850px)`; geen bestaande
  regels gewijzigd of verwijderd; géén conflicterende selectors.
- Canonical/hreflang/JSON-LD: **onaangeroerd**.

## Documentatieconsistentie

- 13 WP-14C/15/16-docs aanwezig; commit-referenties kloppen
  (`93b1aaf`, `ae7f298`, `bef2d98`);
  statuses consistent (PASS WITH LIMITATIONS / READY WITH
  LIMITATIONS); geen claims zonder bewijs aangetroffen.

## Onverwachte bestanden

**Geen** — alle uncommitted items zijn gekend en geclassificeerd.
