# WP-WEB-16 — PRODUCTION READINESS

**Datum:** 2026-12-12 · **Eindoordeel: `READY WITH LIMITATIONS`**

## Statusoverzicht

| Domein | Status | Toelichting |
|---|---|---|
| Functionele regressie | **PASS** | 14/14 pagina's, 0 errors, 0 broken links |
| EN/NL-equivalentie | **PASS** | switcher exact, content parallel |
| Productafbeeldingen | **PASS** | 23 assets, owner-QC, lazy+lightbox |
| Accessibility (WCAG 2.2 AA) | **PASS** | keyboard/focus/contrast/reflow — screenreader NOT RUN |
| Security headers | **PASS** | CSP/HSTS/nosniff/DENY/referrer/permissions |
| Secrets/privacy | **PASS** | geen credentials, geen tracking, geen forms |
| SEO/indexeerbaarheid | **PASS** | canonical/hreflang/sitemap/JSON-LD correct |
| Downloads | **PASS** | exe+zip+SHA256SUMS live, hashes geldig |
| Performance | **PASS** | ~5KB HTML, ~10KB CSS+JS, lazy images — CWV NOT MEASURED |
| Status-eerlijkheid | **PASS** | beta.5/Planned/In development correct |
| i18n-checker | **PASS** | 25/25 strict |

## Openstaande OWNER ACTIONS

| Actie | Type | Impact |
|---|---|---|
| Google Search Console URL-prefix verificatie | account+token | indexering meetbaar — niet-blokkerend |
| Sitemap indienen in GSC | na verificatie | versnelde discovery |
| Bing Webmaster Tools | account | secundaire engine |
| Screenreader handmatige controle | handmatig | a11y-voltooiing |
| GitHub Discussions activeren | repo-instelling | community (optioneel) |
| Community/externe registraties | extern | promotie (optioneel) |

## Resterende risico's

| Risico | Ernst | Mitigatie |
|---|---|---|
| WP-15+16 wijzigingen uncommitted | P2 | commit-autorisatie nodig vóór productie |
| `functions/` untracked share-proxy | P3 | niet deployed; bij activatie her-reviewen |
| MarwanAI-beeld ontbreekt | P3 | retake via desktop-workstream |
| EN mist 3 surfaces (calendar/calc/teaching-lib) | P3 | retakes lopen |
| Geen GSC-data | P2 | owner-verificatie |
| Screenreader niet getest | P2 | handmatige check |
| CWV niet gemeten | P3 | optionele Lighthouse-run |

## P0/P1-bevindingen

- **P0: geen**
- **P1: geen** (header-overflow was P1, verholpen in WP-16)

## Definitieve status

### `READY WITH LIMITATIONS`

De website is **technisch klaar voor productie**, maar:

1. WP-15/16-wijzigingen (privacy-meta, styles.css-fix, 7 docs)
   zijn **uncommitted** — productie vereist commit + merge
   naar `main` + deploy (aparte autorisatie).
2. Search Console-verificatie is owner-actie (niet-blokkerend
   voor release, wel voor meetbaarheid).
3. Screenreader-controle is NOT RUN.

**`READY WITH LIMITATIONS` betekent NIET dat publicatie is
auto­riseren — het vereist een aparte owner-beschikking.**
