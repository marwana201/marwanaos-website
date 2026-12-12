# WP-WEB-14 — IMPLEMENTATION REPORT

**Datum:** 2026-12-12 · **Branch:** `preview/next-01` @ `ae7f298`
**Eindoordeel: PASS WITH LIMITATIONS**

## Verloop

1. **QC-gate:** pixel-inspectie was in deze omgeving onmogelijk
   (geen beeldmodel/OCR) →_BLOCKED_.geregistreerd.
2. **Owner-QC:** eigenaar beoordeelde de 27-kandidaat shortlist
   visueel → 23 goedgekeurd, 4 afgekeurd.
3. **Integratie:** goedgekeurde set gekopieerd naar
   `assets/images/products/{app}/{en,nl}/` en in de
   product-pagina's van beide talen opgenomen.

## Assetstructuur

```
assets/images/products/
  desktop/{en,nl}.jpg        1600px, ~143KB (geoptimaliseerd)
  whiteboard/{en,nl}.png     1800×1102 / 80–91KB
  math-studio/{en,nl}.png    1700×1005 / 27–28KB
  teacher-workspace/{en,nl}.png 1400×900 / 40KB
  display-guard/{en,nl}.png  900×712 / 31–32KB
  lesson-planner/{en,nl}.png 1200×825 / 27–29KB
  math-toolbox/{en,nl}.png   1025×800 / 25–26KB
  file-manager/{en,nl}.png   1225×800 / 37–38KB
  terminal/{en,nl}.png       1075×700 / 17KB
  settings/{en,nl}.png       1175×825 / 59–62KB
  calendar/nl.png            1100×800 / 25KB (EN retake open)
  calculator/nl.png          588×825 / 22KB (EN retake open)
  teaching-library/nl.png    1250×825 / 21KB (EN retake open)
```

Brontree (`MarwanaOS/docs/localization/screenshots_i18n06/`) is
read-only bleven; alleen kopieën werden gepubliceerd.

## Pagina-wijzigingen

- `en/product.html` — nieuwe sectie `#app-captures` "The app,
  in English": 10 venster-captures (desktop, whiteboard,
  math-studio, teacher-workspace, display-guard, lesson-planner,
  math-toolbox, file-manager, terminal, settings).
- `nl/product.html` — zelfde sectie "De app, in het Nederlands":
  13 captures (dezelfde 10 + calendar, calculator, teaching-library
  — surfaces die in NL aantoonbaar gelokaliseerd zijn).
- Bevestigde/lightbox-functionaliteit hergebruikt
  (`shot-card`/`data-lightbox`); `loading="lazy"`; alt-teksten
  tweetalig en beschrijvend.

## Afgekeurd (4)

- `en/nl_marwanai_win04` — bleken Whiteboard-vensters → **MarwanAI
  mist beeld** (toegevoegd aan retake-verzoek).
- `en_teaching_library_win00`, `en_calculator_win00` — NL-titelbalk
  pre-fix.

## Beperkingen

- MarwanAI heeft **geen** publiceerbare capture (retake nodig).
- EN mist calendar/calculator/teaching-library-beelden (NL-only
  surfaces in de set; retakes lopen via WP-14 retake-doc).
- Verborgen thumbnails in lightbox gebruiken dezelfde assets.

## Git-status

```
 M en/product.html, nl/product.html
?? assets/images/products/   (23 bestanden)
?? docs/website/WP_WEB_14_*.md (4)
?? functions/ (ongewijzigd)
```

Geen commits/push — wacht op autorisatie.
