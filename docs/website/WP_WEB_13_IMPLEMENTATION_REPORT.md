# WP-WEB-13 — IMPLEMENTATION REPORT

**Datum:** 2026-12-12 · **Branch:** `preview/next-01`
**Commits:** `85304ca` (WP-12 infra, gate-approved) · `b530bb6` (docs v2)
**Deze fase:** uncommitted werk — geen push/merge/deploy.

## 1. Wat is gebouwd

### Locale trees (Fase 1)

- `en/` — 7 pagina's, mechanisch gegenereerd uit de root-EN-bron via
  `tools/build_en_locale.py` (head-metadata, canonicals, hreflang,
  link-herschrijving, i18n-runtime + switcher-mount).
- `nl/` — 7 pagina's, volledig handmatig vertaald met dezelfde
  structuureenheid, Lay-out, statuslabels en functionaliteit.

### Vertaalcatalogi (Fase 2)

`pages.*`-secties bleiben leeg — de locale-pagina's zijn **echte
statische HTML** (geen runtime-vertaling van paginacontent nodig).
De `common.*`-catalog (24 keys) dekt chrome-elementen; de
`[data-i18n]`-hooks zijn prepareerd maar niet vereist voor deze
pagina's. Eerlijk oordeel: catalogen zijn NIET de content-bron voor
WP-13; de HTML-bestanden zijn dat.

### Routering (Fase 4)

`_redirects` (nieuw): 14 rules — `/` en alle 6 andere root-pagina's
(zowel clean als `.html`-vorm) 301'en naar hun `/en/`-equivalent.
`/en/*` en `/nl/*` worden nooit geredirect. Geen loops.

### SEO (Fase 5)

- Per pagina: `<html lang>`, self-canonical, hreflang en+nl+x-default,
  eigen title/description/OG/twitter, `og:locale` (en_US/nl_NL),
  JSON-LD met locale-URLs + `inLanguage` (incl. FAQPage op
  download/getting-started, BreadcrumbList op subpagina's).
- `sitemap.xml` herschreven: 14 locale-URLs met wederkerige
  `xhtml:link` hreflang-alternates; root-URL's verwijderd (301's).
- `robots.txt` ongewijzigd (correct).
- `tools/check_i18n.py` uitgebreid: sitemap-validatie dekt nu
  locale-trees.

### Design (Fase 9)

`styles.css` +8 regels: `.lang-switch` pill (EN/NL), accent #568DD1,
focus op active state. Geen andere CSS-wijzigingen; visuele
identiteit onaangeroerd.

## 2. Screenshotintegratie (Fase 3) — DEFERRED

WP-12A-shortlist is **niet** gekopieerd. Reden: publicatie vereist
feitelijke beeldinspectie (taal, app, kwaliteit, **persoonsgegevens**).
Die pixel-inspectie is in deze omgeving niet uit te voeren; de
spec beveelt expliciet géén publicatie zonder die controle.
Bovendien zijn 2 shortlisted EN-beelden pre-fix anomalieën
(NL-titelbalk) en zijn Connected-beelden leeg — conform spec
uitgesloten. De bestaande `assets/screenshots/*` op de productpagina
blijven ongewijzigd. → WP-WEB-14 met owner-QC.

## 3. Gewijzigde/nieuwe bestanden

| Pad | Wijziging |
|---|---|
| `en/*.html` (7) | NEW — gegenereerd |
| `nl/*.html` (7) | NEW — handmatig vertaald |
| `_redirects` | NEW — 14×301 root→/en/ |
| `sitemap.xml` | REWRITTEN — 14 locale-URLs + hreflang |
| `styles.css` | +8 regels lang-switch |
| `tools/build_en_locale.py` | NEW — generator |
| `tools/check_i18n.py` | sitemap-check locale-aware |

Ongewijzigd: alle root-pagina's, `functions/`, assets,
robots.txt, `_headers` (CSP ongewijzigd — i18n.js is same-origin
`script-src 'self'` ✓).

## 4. Vertaaldekking

7/7 pagina's in beide talen: nav, hero, alle secties, tool-grid
(10 applicaties), eco-grid (10 cards), community (19 kaarten),
FAQ's, footer, aria-labels, alt-teksten, metadata, JSON-LD.
Productnamen (MarwanaOS, Whiteboard, Math Studio, MarwanAI,
Teacher Workspace, Connected, MARWANA CHAT, Display Guard,
Math animations) consistent in beide talen. Statuslabels
vertaald: "Beschikbaar in beta", "In ontwikkeling", "Gepland",
"Beschikbaar in preview", "Per geval", "Nu beschikbaar".

## 5. Bekende beperkingen

- `pages.*`-catalogs leeg (opzet — HTML is content-bron).
- `data-i18n`-attributen nog niet op pagina's gezet (chrome is
  statisch vertaald; hooks voor toekomstige dynamiek).
- Screenshots deferred (zie §2).
- `getting-started.html` (root) heeft een pre-existente
  footer-linkduplicatie — in NL gecorrigeerd door de footer in
  standaardvolgorde te houden; EN-bron onaangeroerd.
- `en/`-pagina's zijn gegenereerd; regenereren vereist
  `python tools/build_en_locale.py` na root-wijzigingen.

## 6. Git-status (eind)

```
 M sitemap.xml, styles.css, tools/check_i18n.py
?? _redirects, en/, nl/, tools/build_en_locale.py,
?? functions/ (ongewijzigd, uitgesloten)
```

## 7. Eindoordeel

**PASS WITH LIMITATIONS** — tweetalige site is functioneel
bewezen (25/25 strict-checks, 32/32 runtime-pagina's schoon);
beperking = screenshotintegratie deferred naar WP-14 (vereist
visuele QC) en `pages.*`-catalogs ongevuld (opzet).
