# WP-WEB-09 — FINAL INTERNATIONAL WEBSITE EVALUATION

**Datum:** 2026-12-12 · **Repo:** `marwanaos-website` · **Branch:** `preview/next-01` (lokaal, niet gepusht)
**Productie:** `https://marwanaos-website.pages.dev/` (release `6e47907`/`d03dd96`)
**Modus:** Audit-first. Geen push, merge of deploy.

## Eindbeoordeling: **READY WITH MINOR FIXES** — ★★★★☆ (8.6/10)

De website is technisch gezond, products zijn eerlijk gelabeld en geen enkele
belangrijke productclaim is onjuist. De gevonden defecten zijn klein en twee
ervan zijn **reeds lokaal verholpen** (CSP-gerelateerde defects,zie §4).

## 1. Geteste surface

| Pagina | Getest |
|---|---|
| index, product, download, getting-started, educators, community, privacy, 404 | ✅ HTML-validiteit, links, metadata, JSON-LD, responsiveness (eerder), live HTTP |

## 2. Geverifieerde sterke punten

- **Producttruth:** 26 claims geauditeerd — 0 INCORRECT, 0 OUTDATED, 0 fictieve claims.
  Statusmodel (beta/preview/development/planned) consistent en evidence-based
  (`PRODUCT_CLAIMS_AUDIT.md`).
- **Prestaties (gemeten, productie, desktop 1366px):**
  LCP **420 ms**, CLS **0.0127**, FCP 320–900 ms, load <800 ms,
  ~166–190 KB transfer, 8–9 resources, **0 failed requests, 0 externe hosts**.
  →comfortabel binnen "good" CWV-drempels.
- **Toegankelijkheid:** 1×h1 per pagina, geen heading-skips, skip-link,
  focus-visible outlines, `prefers-reduced-motion` respecteerd,
  lightbox `display:none`+`aria-hidden` als closed, aria-labels uniform (WP-08-fix live).
- **SEO:** canonicals, sitemap (7 URLs), robots, JSON-LD (Organization/WebSite/
  SoftwareApplication/BreadcrumbList/FAQPage), volledige OG+Twitter-metadata,
  `og:locale=en_US`, `lang="en"` op alle pagina's.
- **Content:** eerlijke beta-positionering, geen fake social proof,
  contactkanaal duidelijk, privacy-notice correct conservatief.
- **Links:** alle interne refs resolven; alle externe URLs HTTP 200
  (GitHub repo/issues/releases, beta.5-assets, ICMI, mailto).

## 3. Bevestigde defecten

| ID | Defect | Ernst | Status |
|---|---|---|---|
| F1 | **CSP `style-src 'self'` blokkeerde 4 inline `style=`-attributen** (index, product×2, getting-started) → styles werden genegeerd (console errors op productie) | P2 | **FIXED lokaal** — omgezet naar CSS-klassen |
| F2 | **Lightbox scroll-lock brak op productie**: `document.body.style.overflow` wordt door dezelfde CSP geblokkeerd → pagina scrolde door achter de lightbox | P1 (functional) | **FIXED lokaal** — `body.no-scroll`-klasse i.p.v. inline style; scroll-lock geverifieerd |
| F3 | 3 van 5 screenshots tonen zichtbare Nederlandse UI-strings | P2 | OPEN — mitigatie: noot op product.html; definitieve fix = app-i18n (desktop-repo, buiten scope) |
| F4 | Display Guard op getting-started als beta, maar absent in ecosystem-grids | P3 | OPEN |
| F5 | Volledige screenreader-spreektest nooit uitgevoerd | P2 | OPEN — owner/NVDA nodig |

## 4. Lokale fixes toegepast (niet gecommit/gepusht)

| Bestand | Wijziging | Verificatie |
|---|---|---|
| `index.html` | inline styles → classes (`.eco-heading h2`, `.section-lead`) | HTML OK |
| `product.html` | 2× inline styles → `micro-note--center`, callout hero-actions | HTML OK |
| `getting-started.html` | inline style → `micro-note--tight` | HTML OK |
| `styles.css` | 5 utility-klassen + `body.no-scroll{overflow:hidden}` toegevoegd | — |
| `script.js` | `body.style.overflow` → `classList` `no-scroll` | Lightbox lock/unlock **PASS** (Playwright, localhost) |

Regressierisico: **laag** —_classes zijn-additief; callout-regel is scoped
(alleen product.html heeft hero-actions in callout). Geen productclaims
aangeraakt.

## 5. Tests uitgevoerd vs niet uitgevoerd

**Uitgevoerd:** HTML-validiteit 8/8 · JSON-LD parse · alle interne/externe links ·
HTTP-statussen (8 pagina's + assets + 404) · responsiveness 6 viewports (WP-07,
48 screenshots) · keyboard tab-order (logisch) · lightbox open/Escape/scroll-lock
(lokaal, na fix) · mobile menu · LCP/CLS/FCP/load gemeten op productie ·
console-error capture (CSP-bevinding) · productclaim-audit 26 claims ·
AX-tree check (WP-08: 553 nodes, 0 unnamed).

**Niet uitgevoerd:** volledige NVDA/Narrator-spreektest (**NOT RUN** — NVDA niet
geïnstalleerd; Windows Narrator kan niet geautomatiseerd worden) ·
real-device tests (alleen geëmuleerde viewports) · Google-indexeringsdata
(geen Search Console) · long-term CLS-observatie.

## 6. SEO & discoverability

Technisch volledig: canonicals, sitemap, robots, structured data, social meta,
`lang`/`og:locale`. **Indexering: ONBEKEND** — publicatie ≠ indexering; Search
Console is OWNER ACTION REQUIRED (handleiding: `WP_WEB_08_GOOGLE_SEARCH_CONSOLE_GUIDE.md`).
Geen ranking-beloftes.

## 7. Internationaal

Engelse kwaliteit hoog, terminologie consistent, notation Unicode-veilig,
contactFeedbackkanaal.include(), "not affiliated"-disclaimer aanwezig.
Enige linguïstische ruwheid: screenshot-NL-UI (F3). Zie INTERNATIONAL_READINESS.md.

## 8. Owner-beslissingen vereist

1. **Release-besluit F1/F2-fixes:** de CSP-fixes staan lokaal op
   `preview/next-01` — goedkeuring nodig voor commit+push+merge+deploy.
2. **Screenshot-taal (F3):** accepteren met noot, of desktop-i18n eerst
   afmaken (buiten website-scope) dan screenshots verversen.
3. **Search Console:** owner-acties conform handleiding.
4. **Display Guard (F4):** card toevoegen aan ecosystem-grids of label-weghalen
   — kleine content-beslissing.

## 9. Bescherming-bevestiging

✅ Alleen website-repo aangeraakt · ✅ desktop-repo read-only · ✅ geen push/merge/deploy/commit
✅ productclaims niet gewijzigd · ✅ bestaande functionaliteit behouden
