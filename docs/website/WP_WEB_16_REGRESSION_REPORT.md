# WP-WEB-16 — REGRESSION REPORT

**Datum:** 2026-12-12 · **Scope:** preview
`preview-next-01.marwanaos-website.pages.dev` @ `93b1aaf`
(+ uncommitted WP-15/16 wijzigingen).

## Functionele regressie — 14/14 pagina's EN+NL

| Check | Resultaat |
|---|---|
| HTTP-status | **PASS** — alle 14 sitemap-URL's → 200 |
| `lang`-attribuut | **PASS** — correct per locale |
| Navigatie | **PASS** — header-nav + footer aanwezig op alle pagina's |
| Footer | **PASS** |
| Taalwisselaar | **PASS** — 2 links/pagina, `is-current` correct, **target = exacte equivalent in andere taal** (14/14 geverifieerd) |
| Interne links | **PASS** — 16 unieke routes, **0 broken** |
| Externe links | **PASS** — GitHub, mailto, ICMI — verwachte set |
| Contactlinks | **PASS** — mailto `MarwanaOS@outlook.com` |
| GitHub-links | **PASS** — repo + releases |
| Downloadlinks | **PASS** — GitHub Releases (zie SECURITY/HASH) |
| 404-pagina | **PASS** — bestaat, juiste status |
| Redirects | **PASS** — `/`→`/en/` + 6 root-pagina's, live geverifieerd |
| Mobiele navigatie | **PASS** — hamburger ≤640px, menu werkt |
| Console-errors | **PASS** — **0** op alle 14 pagina's |
| Failed requests | **PASS** — **0** (favicon uit observatie) |

## Viewport-regressie — 5 breedtes × 6 kernpagina's

| Viewport | Pagina's getest | Overflow | Errors |
|---|---|---|---|
| 1920×1080 | en/, en/product, nl/, nl/product, nl/download, en/community | 0 | 0 |
| 1366×768 | idem | 0 | 0 |
| 768×1024 | idem | 0 | 0 |
| 375×812 | idem | 0 | 0 |
| 320×568 | idem | 0 | 0 |

**Totaal: 30/30 PASS.**

## Productafbeeldingen (WP-14 assets)

| Check | Resultaat |
|---|---|
| 23 bestanden | **PASS** — alle fysiek aanwezig in `assets/images/products/` |
| EN/NL-toewijzing | **PASS** — per-taal mappen correct |
| Paths in HTML | **PASS** — alle src's resolven (WP-14C live-verified) |
| Alt-teksten | **PASS** — beschrijvend EN+NL |
| Lazy-loading | **PASS** — `loading="lazy"` |
| Lightbox | **PASS** — werkt (WP-14C) |
| Privacy | **PASS** — owner-QC conform WP-14 |

## SEO/Indexeerbaarheid (WP-15 herhaald)

- Canonical: self-referencing productiedomein — **PASS**
- hreflang en/nl/x-default reciprocal — **PASS**
- Sitemap 14 URLs — **PASS**
- robots.txt — **PASS**
- JSON-LD valide — **PASS**
- Geen `noindex` — **PASS**

## Downloads & integriteit

- exe + zip + SHA256SUMS: **HTTP 200** via GitHub Releases CDN
- SHA256SUMS bevat geldige hashes voor zip/exe
- Size-claims (104.3/69.8MB) consistent met release
- Statuslabels honest: beta.5, geen 1.0.0-claim — **PASS**

## Gevonden & verholpen defect

**P1 — Header-overflow 641–850px** (responsible: `.primary-nav`
+ `.lang-switch` pasten niet in containerbreedte):
- Reproduceerbaar: 53px overflow op 683px
- Fix: CSS media query `@media(min-width:641px) and
  (max-width:850px)` — nav-wrap wrapt, primary-nav naar
  tweede rij, header groeit 78→115px
- Geverifieerd: 0 overflow op 641–850px over alle geteste
  pagina's; geen regressie >850px of ≤640px
- Wijziging: `styles.css` (uncommitted, WP-16 fix)

## Conclusie

**PASS** — na één verholpen P1-defect. Geen resterende
functionele regressies.
