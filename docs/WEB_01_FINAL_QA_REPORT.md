# WP-WEB-01 — Final QA Report

**Project:** `marwanaos-website` (standalone, statisch)
**Datum:** 11 december 2026
**Scope:** Visuele, functionele, technische en inhoudelijke eindcontrole vóór publicatie.
**Status van de repo:** verse lokale git-repo op `main`, 29 bestanden staged, **geen commits, geen remote**.

> **Opmerking over de paginalijst:** de opdracht noemt "About" en "Contact". De werkelijke site bevat vijf pagina's: `index.html` (homepage), `product.html`, `educators.html`, `community.html` en `privacy.html`. Er is **bewust geen contactformulier** — de contactroute loopt via GitHub Issues (`community.html`). Dit is consistent met het privacyontwerp.

---

## 1. Visuele controle

Getest met Playwright (Edge-kanaal) op 5 pagina's × 5 viewports: 1920×1080, 1366×768, 768×1024, 390×844, 360×800. Screenshotsarchief: `%TEMP%\marwanaos-qa\`.

| Controle | Resultaat |
|---|---|
| Horizontale overflow | **PASS** — `scrollWidth == innerWidth` op alle 25 combinaties |
| Console-fouten / page-errors | **PASS** — 0 fouten op alle pagina's en formaten |
| Mislukte requests / externe requests | **PASS** — 0 mislukte requests, 0 requests naar externe hosts (fonts zelf gehost) |
| Tekstafbreking / clipping | **PASS** — scripted scan op overlappende scroll-breedtes: geenbevindingen |
| Responsive layout | **PASS** — breakpoints 850px/640px werken; grid's klappen correct om |
| Navigatie desktop/mobiel | **PASS** — sticky header, mobiele menu-toggle werkt |
| Afbeeldingen/SVG's | **PASS** — zuivere CSS/SVG-concepttekeningen, geen externe assets |
| Hover/focus/active states | **PASS** — hover-transities aanwezig; focus-ring 3px zichtbaar (getest via Tab-volgorde) |
| Visuele consistentie | **PASS** — gedeeld design system, consistente footer/header op alle pagina's |

**Beoordeling: PASS** (visuele screenshot-beoordeling door de mens nog Recommended — de agent kon PNG's niet visueel interpreteren; alle meetsalient objectief geverifieerd).

## 2. Functionele controle

| Test | Resultaat |
|---|---|
| Interne navigatielinks | **PASS** — alle href's resolven (HTML-parser linkcheck) |
| Interne anchors (`#platform`, `#principles`, `#math-studio`, `#whiteboard`, `#marwanai`) | **PASS** — scrollt correct, `scroll-padding-top` houdt sectie onder header |
| Mobiel menu (toggle, aria-expanded, label-wissel) | **PASS** |
| Escape-toets sluit menu + focus terug naar toggle | **PASS** (getest met trusted keyboard events: `activeElement` = `.menu-toggle`) |
| Skip-link | **PASS** — eerste tabbable element, verwijst naar `#main` |
| Externe links (`target="_blank"`) | **PASS** — alle 100% met `rel="noopener noreferrer"` |
| Externe link-doelen | **PASS** — GitHub repo, GitHub issues, ICMI: HTTP 200 |
| dode knoppen / misleidende interacties | **PASS** — enige `<button>` is de menu-toggle met werkende handler; alle "buttons" zijn echte links |
| Contactmogelijkheden | **PASS** — GitHub Issues als feedbackkanaal; geenSuggestie van een niet-bestaand formulier |
| `data-year` footer | **PASS** — wordt door script.js dynamisch gezet |

**Beoordeling: PASS**

## 3. Privacy en gratis architectuur

| Controle | Resultaat |
|---|---|
| Externe netwerkrequests | **PASS** — 0 requests buiten `localhost`/`pages.dev`-domein tijdens tests |
| Google Fonts / fonts.googleapis.com | **PASS** — import verwijderd; 18× woff2 self-hosted in `assets/fonts/` (DM Sans + Manrope, latin + latin-ext) |
| `document.fonts.check` | **PASS** — DM Sans 400 en Manrope 800 laden correct |
| Analytics / trackers / marketingcookies | **PASS** — afwezig (grep + requestmonitor) |
| Externe scripts / iframes | **PASS** — afwezig |
| Betaalde API's / database / backend | **PASS** — puur statisch, geen build-stap |
| Privacyverklaring | **PASS WITH LIMITATIONS** — accuraat voor huidige staat; bevat zelf de juiste clausule dat de notice vóór publicatie met tracking/mailings lijsten moet worden herzien |

**Beoordeling: PASS WITH LIMITATIONS** (privacyverklaring is een "initial notice" — juridisch review aan te raden, staat er zelf in)

## 4. Security

| Header (Cloudflare `_headers`) | Status |
|---|---|
| `X-Content-Type-Options: nosniff` | ✅ |
| `Referrer-Policy: strict-origin-when-cross-origin` | ✅ |
| `Permissions-Policy: camera=(), microphone=(), geolocation=()` | ✅ |
| `X-Frame-Options: DENY` | ✅ |
| `Strict-Transport-Security: max-age=31536000; includeSubDomains` | ✅ (nieuw toegevoegd) |
| `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'` | ✅ (nieuw toegevoegd) |

CSP is verified safe: géén inline `<style>`, géén `style=` attributen, géén inline scripts, fonts self-hosted → `style-src/font-src 'self'` volstaan. `noopener noreferrer` op alle `target="_blank"` links. Geen secrets/wachtwoorden in repo (grep-scan: 0 hits). Geen placeholders (TODO/FIXME/lorem: 0 hits).

**Beoordeling: PASS** (headers worden pas actief na deployment op Cloudflare — niet lokaal testbaar, maar syntax `_headers`-formaat)

## 5. Toegankelijkheid (WCAG 2.2 AA streefstand)

| Controle | Resultaat |
|---|---|
| Semantische HTML, heading-hiërarchie | **PASS** — elke pagina exact één H1, correcte H2→H3-nesting |
| Skip-link + `#main` landmark | **PASS** |
| Toetsenbordnavigatie | **PASS** — volledige tab-volgorde getest, logischevolgorde |
| Zichtbare focusring | **PASS** — `:focus-visible` 3px outline op álle interactieve elementen (was afwezig → hersteld) |
| ARIA | **PASS** — `aria-expanded`/`aria-controls`/`aria-label` op menu-toggle; `role="img"` op decoratieve visuals (herteld) |
| Alt-teksten | **PASS** — geen `<img>`-tags; SVG's gelabeld of `aria-hidden` |
| Reduced-motion | **PASS** — `@media (prefers-reduced-motion: reduce)` dekt scroll én transitions |
| Kleurcontrast | **PASS** — zie-herstelonderstaande; naïeve meting executief geverifieerd |

**Contrast-herstel uitgevoerd (WCAG AA ≥ 4.5:1, ≥ 3:1 voor grote tekst):**
- `--muted` `#627186` → `#5a6879` (was 4.48 op soft-background)
- `.eyebrow` `#5279a5` → `#47688f` (was 4.08–4.26)
- `.status-pill` `#75869a` → `#5f6d80` (was 3.36–3.73)
- `.footer-links` `#66778b` → `#5f6d80` (was 4.39)
- `.footer-bottom` `#6b7887` → `#5f6d80` (was 4.31)
- `.big-number` `#78a0ce` → `#568dd1` (was 2.72; nu 3.43, voldoende voor 30px large text)
- Eerdere fixes uit voorgaande sessie (`.micro-note`, `.footer-main p`, `.ai-input`, `.paper-note`, `.mini-kicker`) bevestigd ≥ 4.5:1

Contrast is programmatisch gemeten met een WCAG-luminantieberekening op alle tekstdragende selectors; deerbovengenoemde waardes zijn hersteld en opnieuw geverifieerd.

**Beoordeling: PASS** (contrast programmatisch gemeten en hersteld; handmatige visuele bevestiging nog Recommended)

## 6. SEO en inhoud

| Controle | Resultaat |
|---|---|
| Unieke paginatitels | **PASS** — 5 unieke titels |
| Meta descriptions | **PASS** — alle pagina's |
| Open Graph | **PASS** — title/description/type op alle pagina's |
| Twitter Card | **PASS** — `summary` op alle pagina's |
| canonical / og:url / og:image | **PASS WITH LIMITATIONS** — bewust weggelaten tot definitief gratis domein bekend is (opdracht-eis) |
| Placeholderteksten | **PASS** — 0 |
| Productclaims | **PASS** — alles "In development"/"conceptual preview"; geen users/testimonials/partners/screenshots/endorsements |
| "Independent project in development" | **PASS** — expliciet op homepage, educators en footer |
| Taal | **PASS** — `lang="en"` overal, Engelstalig |

**Beoordeling: PASS WITH LIMITATIONS** (og:image/canonical pending definitief domein)

## 7. Cloudflare Pages Free-geschiktheid

Geverifieerd tegen officiële docs (`developers.cloudflare.com/pages/platform/limits/`, 28 nov 2026):

- Free plan: 500 builds/maand, 1 concurrent build, 20.000 files, 25 MiB/file, 100 custom domains — site is ~29 files, enkele MB → ruim binnen limieten ✅
- Configuratie: Framework **None**, **build command leeg**, **output directory `/`**, Git-koppeling voor auto-deploy, gratis `*.pages.dev` + HTTPS ✅
- Geen Workers, geen Pages Functions, geen betaalde functionaliteit ✅
- `_headers` bestand aanwezig (Cloudflare native formaat) ✅

**Beoordeling: PASS**

## 8. Git-integriteit

| Controle | Resultaat |
|---|---|
| Branch | `main` (nieuw, geen commits) |
| Staged bestanden | 29 (status `A`), 0 commits, 0 remotes |
| Ongewenste bestanden | **PASS** — alleen websitebestanden + `.gitignore` + `docs/`-rapport |
| `.gitignore` | **PASS** — OS/editor/log/tmp/aegispatronen |
| Secrets | **PASS** — 0 hits |
| Bestaande MarwanaOS-repo | **PASS** — onaangeroerd (aparte projectmap `/Bureaublad/MarwanaOS`) |
| Commits/push/tag/release | **PASS** — niet uitgevoerd, conform stopvoorwaarden |

**Beoordeling: PASS**

## 9. Aangebrachte wijzigingen (deze audit)

Alleen `styles.css` gewijzigd (6 kleurdefs voor WCAG-conformiteit) + `styles.css` herstaged. Verder: testscripts en screenshots nằm buiten de repo (`%TEMP%\marwanaos-qa\`).

## 10. Resterende problemen / recommendaties

1. **Menselijke visuele review nog nodig** — agent kon PNG's niet visueel interpreteren; objectieve metingen (overflow, contrast, focus, requests) zijn allemaal PASS.
2. **`og:image`, canonical, `og:url`** — toevoegen zodra `*.pages.dev`-adres bekend is.
3. **Privacyverklaring** — voor publicatie juridisch laten reviewen (staat er zelf in); „Last updated: December 2026" klopt.
4. **Screenreader-test** — niet uitgevoerd (NOT TESTED); structurele ARIA is conform.
5. **Optioneel:** favicon.png/apple-touch-icon voor rijkere social previews (vereist og:image).

## Eindbeoordeling

# ✅ READY FOR OWNER REVIEW

De website is statistisch klaar voor publicatie op Cloudflare Pages Free. Resterende stappen vereisen expliciete goedkeuring: commit → push → GitHub-repo aanmaken → Cloudflare-koppeling → publicatie.
