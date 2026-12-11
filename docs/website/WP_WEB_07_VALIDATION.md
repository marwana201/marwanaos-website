# WP-WEB-07 — Technical Validation

Regressiecontrole na na CSS-wijzigingen (alleen `styles.css` gewijzigd in deze WP).

## HTML-validiteit

| Pagina | Resultaat |
|---|---|
| alle 8 (`*.html`) | **8/8 OK** — custom parser, geen unclosed/stray tags |

## Structured data & meta (WP-WEB-06 behoud)

- JSON-LD blokken: 7 pagina's × 1 blok = **ongewijzigd** (CSS-only diff)
- Canonicals, OG/twitter-tags, sitemap, robots: **ongewijzigd**

## CSS-wijzigingen (enige code-diff)

15 kleurtoewijzingen in `styles.css` — geen structurele/layout-wijzigingen:
- 3 status-pill tekstkleuren donkerder
- `.button-primary` bg + hover donkerder
- 9 lichtgrijze decoratieve labels → `var(--muted)`
- `.text-link`, `.principle-number`, `.principle-list p`, `.spec-item span`,
  `#4d7fb8`→`#3f6490`, `.mini-board b` Donkerder

**Visuele impact:** minimale tintverschuiving naar iets dieper grijs/blauw —
binnen het bestaande Floating-Glass/Sientific-Minimalism-palet.

## Functionele tests (Playwright)

| Test | Resultaat |
|---|---|
| Mobiel menu open/dicht/nav-gsluiten/Escape+focus | ✅ |
| Lightbox open/Escape/sluit/body-scroll-lock | ✅ desktop + mobile |
| Lazy screenshots (product) | ✅ alle 5 laden na scroll |
| Tab-volgorde | ✅ skip-link first |
| Horizontale overflow (6 viewports × 8 pagina's) | ✅ 0 |

## Links & assets

- Interne links: ongewijzigd, voorheen geverifieerd
- `og-image.png`, screenshots, fonts: HTTP 200 (ongewijzigd)
- Downloadlinks beta.5: ongewijzigd (WP-WEB-05 FAQ intact)

## Preview vs productie

- Alle wijzigingen lokaal op `preview/next-01` — **productie onaangeroerd** ✅
- Geen deploy, geen merge, geen commit ✅

## Resterende "fouten"

- Geen HTML/CSS/JS-fouten.
- product.html `_metrics.json` `imgs_bad=6` = lazy-load artefact (bevestigd: alle 5
  screenshots laden na scroll; 6e is lightbox-placeholder met lege src — by design).
- index `.visual-glow` >container op 360/390px = decoratieve blur-blob, géén overflow.
