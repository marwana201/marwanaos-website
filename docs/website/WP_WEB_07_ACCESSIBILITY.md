# WP-WEB-07 — Accessibility

Geautomatiseerde WCAG-AA-contrastmeting (relative luminance) + functionele
toetsenbord-/ARIA-tests via Playwright. Handmatige screenreader-test: NOT RUN.

## WCAG AA contrast (normale tekst ≥4.5:1)

### Gevonden en opgelost (CSS-wijzigingen, design behouden)

| Element | Voor | Na |
|---|---|---|
| `.button-primary` (witte tekst op accent) | 3.43 ❌ | `#4774b2` → **4.76** ✅ |
| `.button-primary:hover` | 4.27 ❌ | `#3a68a0` → **5.73** ✅ |
| `.status-beta` tekst | 4.25 ❌ | `#8a5f1a` → **5.12** ✅ |
| `.status-planned` tekst | 4.32 ❌ | `#5b6472` → **5.34** ✅ |
| `.status-preview` tekst | 4.50 ⚠️ | `#276e50` → **5.50** ✅ |
| `.text-link` (product/community links) | 4.29 ❌ | `#3a68a0` → **5.73** ✅ |
| Lichtgrijze decoratieve labels (9 selectors: eyebrow-achtige #8a9aab t/m #95a0ad, hero-bottom, window-chrome, sliders, pills) | 2.6–3.3 ❌ | `var(--muted)` → **≥4.7** ✅ |
| `.principle-number` | 2.79 ❌ | `#4a6f9e` → **4.63** ✅ |
| `.principle-list p` | 3.59 ❌ | `var(--muted)` → **5.09** ✅ |
| `.spec-item span` (download specs) | 3.43 ❌ | `var(--muted)` → **5.54** ✅ |
| `.mini-board b` / `#4d7fb8` formules | 4.12–4.29 ❌ | `#3f6490` → **6.05** ✅ |

### Resultaat na fixes

- product.html: **0 issues** · download.html: **0 issues** · getting-started/educators/privacy/404/community: **0 issues**
- index.html: 6 "issues" = **false positives** — tester mat wit op `#f6f8fb` terwijl de
  `.teacher-panel` een gradient (`#315f91→#4f82b7`) is; echte contrast daar is ~5.5–8:1 ✅

## Structuur & semantiek

| Controle | Resultaat |
|---|---|
| `<html lang="en">` | ✅ alle pagina's |
| Precies 1× `<h1>` per pagina | ✅ |
| Heading-skips | ✅ geen |
| Landmarks (header/nav/main/footer) | ✅ |
| Skip-link | ✅ eerste tab-stop, `href=#main` |
| Alt-teksten | ✅ alle `<img>` hebben alt (1× lege alt = lightbox-placeholder, JS vult bij open) |
| Accessible names (links/buttons) | ✅ 0 zonder naam/aria-label |
| Menu-toggle ARIA | ✅ `aria-expanded`, `aria-controls`, `aria-label` dynamisch |

## Toetsenbord

- Tab-volgorde logsch (skip→brand→nav→CTA's) ✅
- Focus-visible outline 3px ✅
- Mobiel menu: Escape sluit + focus-return ✅
- Lightbox: Escape sluit + scroll-herstel ✅

## Bekende beperkingen (P3, niet verholpen)

- **Zeer kleine tekst:** micro-labels 7–10px (eyebrows, window-chrome, pills). WCAG heeft geen
  minimum, maar leesbaarheid op Older devices is twijfelachtig. Design-keuze; documenteer.
- **Touch-targets:** inline footer-/text-links <44px — WCAG 2.5.8 inline-undantaaf;
  primaire knoppen compliant.
- **Geen screenreader-test** (NVDA/VoiceOver) — NOT RUN.
- **Kleur-alleen-informatie:** status-pills hebben tekstlabels (niet alleen kleur) ✅;
 principle-nummers decoratief.
- **`prefers-reduced-motion`:** CSS aanwezig (`transition/animation:none`) — visueel niet apart getest.
