# WP-WEB-16 — VALIDATION REPORT

**Datum:** 2026-12-12 · `check_i18n.py --strict`: **25/25 PASS**

## Testdekkingsmatrix

| Domein | Methode | Resultaat |
|---|---|---|
| Functionele regressie | HTTP-crawl 14 URL's + link-extractie | PASS |
| Taalwisselaar | Playwright DOM-inspectie 14 pagina's | PASS (externe targets exact) |
| Viewports | Playwright 5 breedtes × 6 pagina's | 30/30 PASS |
| Keyboard/focus | Playwright Tab-sequentie | 15/15 focus-visible |
| Contrast | computed-style meting | ≥4.5:1 AA |
| Reflow/zoom | viewport 320px + ~683px | PASS (na fix) |
| Security headers | curl HEAD op 4 routes | PASS |
| Secrets | grep html/js/css/json | PASS |
| Downloads | curl -I GitHub Releases | 3× 200 + hashes |
| Performance | resource-timing | ~176KB, ~1-3s |
| i18n-checker | `check_i18n.py --strict` | 25/25 PASS |
| SEO | crawl meta/hreflang/canonical/JSON-LD | PASS |

## Codewijzigingen (WP-16)

| Bestand | Wijziging | Reden |
|---|---|---|
| `styles.css` | +1 media query (641–850px nav-wrap) | P1 header-overflow fix |
| `en/privacy.html` | meta descriptions uitgebreid | WP-15 (eerder) |
| `nl/privacy.html` | idem | WP-15 (eerder) |

## Git-status (eind)

```
 M en/privacy.html, nl/privacy.html   (WP-15)
 M styles.css                          (WP-16 fix)
?? docs/website/WP_WEB_14C_RELEASE_REPORT.md
?? docs/website/WP_WEB_15_*.md (6)
?? docs/website/WP_WEB_16_*.md (6)
?? functions/ (ongewijzigd, uitgesloten)
```

## Eindoordeel

**`READY WITH LIMITATIONS`** — geen P0/P1, alle technische
controles PASS of eerlijk NOT RUN/MEASURED. Productie vereist:
commit van WP-15+16 + merge-autorisatie + owner-acties (GSC,
screenreader).
