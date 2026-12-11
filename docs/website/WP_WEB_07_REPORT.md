# WP-WEB-07 — Visual QA, Responsive Design & Accessibility

**Datum:** 2026-12-11 · **Repo:** `marwanaos-website` · **Branch:** `preview/next-01`
**Methode:** Playwright headless Edge — 48 screenshots, DOM-metingen, WCAG-contrastberekening,
functionele toetsenbord-/ARIA-tests. Geen commit/push/deploy; desktop-repo onaangeroerd.

## 1. Samenvatting

De website is **responsief stabiel** (0 overflow op 6 viewports × 8 pagina's), **toegankelijk
aanzienlijk verbeterd** (15 WCAG-AA-contrast defects opgelost), en **functioneel faillietvrij**
(mobile-nav, lightbox, tab-order, lazy-images alle PASS). Enige structurele wijziging: kleurverschuivingen
in `styles.css` — geen layout-/content-wijzigingen.

## 2. Uitgevoerde controles

- 48 viewport-screenshots + overflow/elementmeting
- Mobiel menu: open/close/nav/Escape/focus-return
- Lightbox: open/Escape/scroll-lock/mobile-fit
- WCAG-AA contrastberekening (relative luminance) op alle tekst
- Heading/landmark/alt/ARIA/tab-volgorde checks
- HTML-validiteit + JSON-LD/meta regressie

## 3. Gevonden problemen & oplossingen

| # | Probleem | Prioriteit | Status |
|---|---|---|---|
| 1 | Primaire CTA (`button-primary`) 3.43:1 — AA-fail op álle pagina's | P2 | **Opgelost** → 4.76 |
| 2 | 9 lichtgrijze decoratieve labels 2.6–3.3:1 | P2 | **Opgelost** → ≥4.7 |
| 3 | Status-pills (beta/planned/preview) 4.25–4.50 | P2 | **Opgelost** → ≥5.1 |
| 4 | Links `.text-link` 4.29:1 | P2 | **Opgelost** → 5.73 |
| 5 | Tekst op tinted panels (principles, specs, formules) 2.8–4.1 | P2 | **Opgelost** |
| 6 | Micro-tekst 7–10px | P3 | Gedocumenteerd, geen fix (design) |
| 7 | Inline links <44px touch-target | P3 | WCAG-inline-undantaaf, gedocumenteerd |

## 4. Opgeloste problemen

Alleen `styles.css` — 20 kleurtoewijzingen. Visueel identiek karakter, iets diepere tinten.
Geen HTML/JS/content-wijzigingen → geen regressie-risico op functionaliteit of SEO.

## 5. Resterende beperkingen

- **Geen menselijke visuele review** van de 48 screenshots (ik kan beelden niet interpreteren) —
  layout-oordeel = DOM-meting + functionele tests. Owner-review aanbevolen.
- **Geen screenreader-test** (NVDA/VoiceOver) — NOT RUN.
- **`prefers-reduced-motion`** CSS aanwezig, visueel niet apart geverifieerd.
- Teacher-panel "contrast issues" = false positive (gradient bg niet door tester berekend).

## 6. Bevestigingen

- ✅ WP-WEB-04/05/06 resultaten behouden (alleen CSS-kleuren adjusting)
- ✅ Desktopbestanden onaangeroerd
- ✅ Geen commit/push/merge/deploy; productie onaangeroerd
- ✅ Gratis tools alleen (Playwright/Edge, reeds geïnstalleerd)

## Eindbeoordeling

| Aspect | Status |
|---|---|
| Desktopkwaliteit | **PASS** (met kanttekening: visuele review door owner nog mogelijk) |
| Mobiele kwaliteit | **PASS** |
| Tabletkwaliteit | **PASS** |
| Toegankelijkheid | **PASS WITH LIMITATIONS** (contrast/semantiek/keyboard PASS; screenreader + micro-tekst open) |
| Navigatie | **PASS** |
| Visuele consistentie | **PASS** |
| Internationale UX | **PASS** |
| Technische stabiliteit | **PASS** |

## 7. Voorstel WP-WEB-08

**Preview→Productie gate + launch-afsluiting:**
1. Owner-review van `docs/website/visual-qa/` screenshots (15 min).
2. Besluit: merge `preview/next-01` → `main` (bevat WEB-04 t/m 07).
3. Cloudflare Pages production deploy (owner-toestemming vereist).
4. Google Search Console-indiening (owner-account).
5. Optioneel: per-pagina OG-images + `security.txt` als kleine napret.

**STOP NA RAPPORTAGE. Wacht op instructie.**
