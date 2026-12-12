# WP-WEB-15 — VALIDATION REPORT

**Datum:** 2026-12-12

## Checks

| Check | Resultaat |
|---|---|
| `check_i18n.py --strict` | **25/25 PASS, 0 WARN, 0 FAIL** |
| SEO-metadata (14 pagina's) | PASS — titles/descriptions/canonical/OG/twitter correct |
| Sitemap | PASS — 14 URLs, alle resolven |
| Hreflang | PASS — en/nl/x-default, reciprocal |
| Canonical | PASS — self-referencing productiedomein |
| JSON-LD | PASS — valide `@graph`/`@type`-sets, geen fake ratings |
| EN/NL-linkcontrole | PASS — locale-bomen consistent |
| Responsive (WP-14C live) | PASS — 0 overflow op 1920/1366/768/375 |
| Console-errors (WP-14C live) | PASS — 0 |
| Afbeeldingen (WP-14C live) | PASS — 23/23 laden |
| Accessibility | PASS — alt-teksten, `alt=""` decoratief, H1=1, skip/labels eerder geverifieerd |
| Privacy-meta descriptions | PASS — uitgebreid EN+NL (~110 tekens) |

## Wijzigingen na wijziging

Enkel `en/privacy.html` + `nl/privacy.html` meta-tags —
`check_i18n.py --strict` herhaald: 25/25 PASS. Geen regressie.

## Niet-gemeten (eerlijk)

- Lighthouse-scores / Core Web Vitals — geen tooling gedraaid;
  indicaties: geoptimaliseerde assets + lazy-loading + statische
  site = lage verwachte TTFB/LCP.
- Search Console-data — vereist owner-verificatie.
- Screenreader — niet opnieuw gedraaid (was NOT RUN in WP-12).

## Eindbeoordeling

**PASS WITH LIMITATIONS** — alle technische SEO-controles PASS;
beperking = GSC-verificatie wacht op eigenaar + geen
traffic-data beschikbaar.
