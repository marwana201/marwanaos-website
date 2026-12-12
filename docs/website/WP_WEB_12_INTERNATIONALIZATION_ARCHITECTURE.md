# WP-WEB-12 — INTERNATIONALIZATION ARCHITECTURE

**Status:** implemented foundation (WP-12) · **Volgende fase:** WP-WEB-13 (locale trees + content)
**Datum:** 2026-12-12 · **Repository:** marwanaos-website

## 1. Architectuurkeuze

**Echte statische HTML per locale** (`en/`, `nl/`) + gedeelde i18n-runtime.

Overwogen alternatieven:

| Optie | Afgekeurd omdat |
|---|---|
| Client-side JSON swap op één HTML-set | Geen echte hreflang/canonical per taal; SEO zwak; FOUC |
| Build-time generator (11ty/Hugo) | Nieuwe toolchain + build-stap voor 7 statische pagina's; Cloudflare Pages Free vereist geen build |
| `_redirects` voor talen | Alleen routing; lost content-duplicatie niet op |

Gekozen model: elke locale krijgt eigen directory met eigen HTML;
vertalingen leven in centrale JSON-catalogs die door een kleine
same-origin runtime (`i18n.js`) worden geladen voor chrome-elementen
(`[data-i18n]`-attributen). SEO-metadata (lang, canonical, hreflang,
OG, JSON-LD) staat **server-side in de HTML** — zoekmachines zien de
juiste taal zonder JavaScript.

## 2. Bestandsstructuur

```
assets/i18n/
  routes.json   route-map: slug -> {en:{url,file}, nl:{url,file}}
  en.json       English catalog (source of truth)
  nl.json       Dutch catalog (fallback: en.json)
  i18n.js       runtime: window.MarwanaI18n.t(), data-i18n fill,
                language switcher via routes.json
  en/  nl/      (WP-13) locale HTML trees
tools/
  check_i18n.py architecture checker (11 PASS / 1 expected WARN;
                --strict = WP-13 release gate)
```

## 3. Routeconventies

- 7 pagina's × 2 talen = 14 routes in `routes.json`:
  `/en/`, `/en/product`, `/en/educators`, `/en/community`,
  `/en/download`, `/en/getting-started`, `/en/privacy` (+ `nl`-varianten).
- Root `/` blijft **EN** voor backwards compatibility; WP-13 voegt
  `_redirects` `GET / /en/ 301` toe zodra `en/index.html` bestaat.
- `404.html` blijft gedeeld op root-niveau; errorpagina's worden
  niet gelokaliseerd.
- URL's zijn clean (Cloudflare Pages pretty-URL): `/en/product`
  serveert `en/product.html`.

## 4. Vertaalstructuur

- Catalogs: `en.json` = bron; `nl.json` moet 1-op-1 pariteit hebben
  (checker handhaaft; `--strict` faalt bij ontbrekende NL-keys).
- Huidige dekking: **24 `common.*`-keys** (skip-link, nav, footer,
  language switcher). `pages.*` blijft leeg tot WP-13 content
  produceert — dat is opzet, geen gat.
- `i18n.js` fallback: `LANG` -> `en` -> key-naam zelf, met
  `console.warn` per ontbrekende key (zichtbaar in devtools).
- Geen cookies/tracking; taalkeuze is impliciet via URL (deelbare,
  SEO-vriendelijk). Geen localStorage-voorkeur nodig zolang elke
  pagina zijn eigen URL heeft.

## 5. SEO-architectuur (WP-13 contract)

Per locale-pagina vereist (checker handhaaft zodra bestand bestaat):

- `<html lang="en|nl">`
- `<link rel="canonical">` = eigen locale-URL
- `hreflang="en"`, `hreflang="nl"`, `hreflang="x-default"` (-> en)
- Eigen `<title>`/meta description per taal
- OG-tags per taal; JSON-LD per pagina (taalonafhankelijk waar zinvol)
- Meertalige sitemap in WP-13 (huidige sitemap = 7 EN-root-URLs,
  alle valide — checker bevestigd)

## 6. Taalwisselaar

- Mount: `[data-lang-switch]` in elke pagina; optioneel
  `data-page="slug"` attribuut.
- Rendert `<nav class="lang-switch">` met EN/NL links die **alleen
  locales linken die een route hebben** voor de huidige pagina
  (routes.json-aangedreven — geen dode links).
- `hreflang`+`lang`+`aria-current`+`title` correct; accentkleur
  `#568DD1` via `styles.css` in WP-13.
- Geen JS = geen switcher; HTML blijft volledig bruikbaar zonder
  scripts (progressive enhancement).

## 7. Fallbackstrategie

1. Ontbrekende NL-key -> `en.json` (checker rapporteert als WARN,
   strict=FAIL).
2. Ontbrekende key in beide -> key-naam + console.warn.
3. Ontbrekende catalog-file -> lege catalogus, zelfde warn-pad.
4. Vertalingen worden **nooit verzonnen** — ontbrekende content
   wordt gerapporteerd, niet gegokt.

## 8. Teststrategie

`tools/check_i18n.py` — 12 checks:

- Route coverage (7 root-pagina's entry) ✅
- Geen dubbele URLs (14 uniquely) ✅
- NL/EN key-parity ✅ (24 keys)
- Geen lege EN-waarden ✅
- SEO-metadata per locale-pagina (strict zodra bestand bestaat)
- Sitemap-only-valid-routes ✅ (7 URLs)
- Locale-pending als WARN (of FAIL met `--strict`)

**Huidige resultaat:** 11 PASS · 1 WARN (14 pending routes —
by design) · 0 FAIL. `--strict` FAILt zoals bedoeld tot WP-13.

Aanvullend (eerder in WP-12 getest): Playwright-probe van
`i18n.js` — `t()` werkt, fallback op key-naam werkt, switcher
rendert correcte hrefs (`/en/community`, `/nl/community`).

## 9. Beperkingen

- Locale-trees bestaan nog niet; geen pagina is nog truly NL.
- Chrome-strings (24 keys) zijn vertaald; paginacontent niet.
- `functions/` volledig buiten scope.
- Root `/` is EN zonder redirect tot WP-13 — bewust voor
  backwards compatibility.
- Visuele QC van screenshots vereist (WP-WEB-12A).

## 10. WP-WEB-12A bevindingen (verwerkt)

Zie `WP_WEB_12A_SCREENSHOT_INVENTORY.md` + `_SELECTION.md`:
84 PNG's (40 EN / 42 NL / 2 onbekend), shortlist 16 EN + 10 NL.
Gaten: calendar-EN, pre-fix titelbalken (teaching_library,
calculator), lege Connected-shots. Retakes aangevraagd via
`WP_WEB_12B_DESKTOP_RETAKE_REQUEST.md`. **Nog geen assets
gekopieerd naar de website.**

## 11. Voorbereiding WP-WEB-13

1. Maak `en/` + `nl/` trees uit de 7 root-pagina's.
2. Vul `pages.*`-catalogs met alle paginacontent (title, meta,
   secties) — largest workstream.
3. Voeg `_redirects` `/` -> `/en/` 301 toe.
4. Update sitemap met hreflang-alternates.
5. `check_i18n.py --strict` als release gate.
6. Optimaliseer + publiceer shortlisted screenshots
   (`assets/images/products/…`) met tweetalige alt-teksten.
