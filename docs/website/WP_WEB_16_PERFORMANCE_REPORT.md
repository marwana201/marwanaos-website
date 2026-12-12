# WP-WEB-16 — PERFORMANCE REPORT

**Datum:** 2026-12-12 · **Scope:** preview live, representatieve
pagina's EN+NL.

## Gemeten (Playwright resource-timing)

| Pagina | Load (networkidle) | Totaalgewicht | JS | CSS | Afbeeldingen |
|---|---|---|---|---|---|
| en/ | ~1.0s | ~189KB | 3KB | 7KB | lazy, favicon |
| en/product | ~1.2s | ~175KB | 3KB | 7KB | lazy gallery |
| nl/product | ~3.2s | ~176KB | 3KB | 7KB | lazy gallery |

*Let op: lazy-images onder de fold tellen niet mee in initiële
transfer; productpagina laadt alle 10–13 captures pas bij scroll.*

## Beoordeling

| Aspect | Resultaat |
|---|---|
| HTML-grootte | ~5KB per pagina — exceptioneel licht |
| CSS | 7KB, single file, critically small |
| JavaScript | 3KB (`script.js` + `i18n.js`) — geen frameworks |
| Afbeeldingen | WP-14 assets 17–143KB, `loading="lazy"`, geoptimaliseerde JPEG desktop |
| Fonts | DM Sans/Manrope — `font-src 'self'`, self-hosted of systeemfallback |
| Layout shift | **NOT MEASURED** (geen CLS-instrumentatie gedraaid) |
| Core Web Vitals | **NOT MEASURED** — geen Lighthouse/WebPageTest |

## Verwachte CWV-profiel (indicatie, geen meting)

Statische site, ~5KB HTML, ~10KB CSS+JS, lazy images →
LCP/CLS/INP waarschijnlijk goed, maar **geen scores verzonnen**.

## Conclusie

**PASS met NOT MEASURED** op CWV/CLS — objectieve basis is
gunstig; een echte Lighthouse-run op productie is een
WP-17-optie.
