# WP-WEB-07 — Visual QA

Methodiek: Playwright (headless Edge) tegen localhost-build van `preview/next-01`.
**48 screenshots** (8 pagina's × 6 viewports) in `docs/website/visual-qa/` + `_metrics.json`.
Eerlijke noot: screenshots zijn geautomatiseerd vastgelegd; visuele interpretatie is beperkt tot
objectieve DOM-meting (overflow, elementbreedtes, scroll-hoofden) — geen menselijke "schoonheidsoordeel".

## Viewport-resultaten

| Viewport | OverX | Gevonden |
|---|---|---|
| 360×800 | 0/8 pagina's | index: `.visual-glow` decorator overschrijdt container (bewust bleed, géén pagina-overflow) |
| 390×844 | 0/8 | idem |
| 430×932 | 0/8 | clean |
| 768×1024 | 0/8 | clean |
| 1366×768 | 0/8 | clean |
| 1920×1080 | 0/8 | clean |

**Geen horizontale overflow op enig viewport.** Enkele "small targets" (<44px) = overwegend
inline text-links in alinea's/footer — WCAG 2.5.8-inline-undantaaf; buttons/CTA's zelf zijn
≥40px hoog. Primaire CTA's (button-primary) ~44px+.

## Per pagina

| Pagina | Layout | Opmerkingen |
|---|---|---|
| index | clean | hero-visual decoratieve glow bleed (intentioneel); eco-grid 3→2→1 responsief |
| product | clean | 5 screenshots lazy-load correct (getest na scroll); lightbox werkt |
| download | clean | spec-grid 3→2→1; FAQ details klappen |
| getting-started | clean | tool-grid 2→1; 11 tool-cards met status-tags |
| educators/community/privacy/404 | clean | single-column cards |

## Mobiele navigatie (functioneel getest, 390px)

- Hamburger toggle: `display:none→flex`, `aria-expanded false→true` ✅
- Nav-link klik → nav sluit automatisch + navigeert ✅
- Escape → menu sluit + focus keert terug naar toggle ✅
- Geen scroll-lock issues (€body overflow unchanged).

## Lightbox (functioneel getest)

- Open: `aria-hidden=false`, afbeelding geladen, `body{overflow:hidden}` ✅
- Escape sluit + herstelt scroll ✅
- Mobiel 390px: afbeelding 367×206px — past, geen clipping ✅
- Sluiten via backdrop-klik + close-knop (aria-label "Close image") ✅

## Toetsenbord

- Tab-volgorde logsch: skip-link → brand → nav → CTA's (first focus = skip-link) ✅
- `:focus-visible` outline (#7ba7dd, 3px) op alle links/buttons ✅
- Menu ESC + focus-return ✅

## Screenshots

`docs/website/visual-qa/{viewport}_{page}.png` — 48 bestanden.
**Let op:** ik kon de beelden niet visueel interpreteren;-layout-oordeel is DOM-meting
+ functionele tests, niet menselijke visuele review. Aanbevolen: owner scapshot-check.
