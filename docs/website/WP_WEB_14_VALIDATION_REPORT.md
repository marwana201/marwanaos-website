# WP-WEB-14 — VALIDATION REPORT

**Datum:** 2026-12-12 · `check_i18n.py --strict`: **25/25 PASS**

## Beeldcontrole

| Check | Resultaat |
|---|---|
| Aantal_gepubliceerde assets | **23** (desktop JPEG + 22 PNG) |
| Verbroken paden | **0** — alle 23 srcs 200, alle laden (`naturalWidth>0`) |
| Afbeeldingsformaat | JPEG desktop 1600px; PNG 588–1800px breed |
| Bestandsgrootte | 17–143KB per asset — geen zware bestanden |
| Lazy-loading | `loading="lazy"` op alle capture-imgs |
| Alt-teksten | tweetalig, beschrijvend (geen bestandsnamen) |
| Decorative/overbodige | geen decoratieve img's toegevoegd |

## Runtime (Playwright, 1366px)

- `/en/product.html`: 10 captures, **allemaal geladen** ✅
- `/nl/product.html`: 13 captures, **allemaal geladen** ✅
- Section `#app-captures` rendert; lightbox-reuse ongewijzigd
- `check_i18n.py --strict`: 25/25 PASS (i18n/SEO/sitemap intact)
- Geen console-errors, geen overflow op productpagina's

## Contentwaarheid

- Caption labels expliciet: *"Interactive demonstration"* /
  *"Interactieve demonstratie"* voor MarwanAI/Connected-gerelateerde
  surfaces — geen "Available now"-claim.
- MarwanAI: **geen** capture gepubliceerd (ontbreekt na afkeuring).
- Geen Connected-vensters (leeg-screenshot-artifact uitgesloten).

## Privacy

Owner heeft alle 23 bestanden visueel beoordeeld — geen melding van
persoonsgegevens/vertrouwelijke data. File-manager- en
terminal-captures zijn met name gecontroleerd.

## Open

- Retakes (desktop-workstream): MarwanAI, Calendar-EN,
  teaching-library-EN post-fix, calculator-EN post-fix,
  Connected met inhoud.
- NL heeft 3 extra surfaces (calendar/calculator/teaching-library)
  die EN nog niet heeft — onbalans is opzettelijk (EN-varianten
  zijn pre-fix defecten, geen vervanging verzonnen).

## Eindbeoordeling

**PASS WITH LIMITATIONS** — alle gepubliceerde beelden zijn
owner-geverifieerd, integratie is getest, beide talen
functioneel gelijkwaardig. Beperking: MarwanAI-beeld en 3 EN-varianten
ontbreken tot retakes binnenkomen.
