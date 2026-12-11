# WP-WEB-05 — Findings

## Doorgevoerde wijzigingen (alleen website-repo, geen commit)

| Bestand | Wijziging |
|---|---|
| `index.html` | Statussen gecorrigeerd (Math Studio/Whiteboard → "Available in beta", MarwanAI → "In development") + nieuw **"THE FULL ECOSYSTEM"**-grid met 9 componenten incl. Desktop Shell, Connected, MARWANA CHAT en roadmap-card |
| `product.html` | Status-pills op de 3 detail-secties + nieuw ecosysteem-gedeelte met 11 kaarten en statusuitleg voor bezoekers |
| `getting-started.html` | Status-tags op alle 11 tool-cards + nieuwe MARWANA CHAT-card + legend |
| `download.html` | FAQ-item "Is there a newer preview build?" (beta.5 = newest public, preview.1 intern) + footer-deduplicatie + **2 HTML-validiteitsbugs gefixt** (`</p>`→`</code>`, ontbrekende `</div>`) |
| `styles.css` | Nieuwe classes: `.status-preview`, `.status-dev`, `.status-planned`, `.eco-grid`, `.eco-card` (+ responsive) |

## Gevonden & verholpen defecten

- **HTML-invaliditeit (pre-existing, HEAD):** download.html had een `<code>`-blok.closed met `</p>`
  en een ongeopende `</div>` — beide gefixt; alle 8 pagina's nu parser-clean.
- **Footer-duplicatie** op download.html (P2 uit WP-09) — gefixt.
- **Status-onnauwkeurigheid:** alle productkaarten zeiden "In development" terwijl beta.5
  geverifieerde werkende tools bevat — gecorrigeerd naar het 4-statussenmodel.

## Status per product (kort)

- **Available in beta:** Desktop Shell, Whiteboard, Math Studio, Teacher Workspace,
  Teaching Library, Lesson Planner — bewijs: officiële beta.5-release notes.
- **Available in preview:** Math animations & toolbox — commit `eb80456` post-beta.5.
- **In development:** Connected (backend not public), MARWANA CHAT, MarwanAI.
- **Planned:** 1.0.0 stable, dynamic geometry, cloud sync, non-Windows.

## Resterende onzekerheden

- **Display Guard & Utilities** in getting-started getagd als "beta" — deze staan in de
  app-registry en getting-started beschrijft ze als onderdeel van de omgeving; expliciete
  vermelding in beta.5-notes ontbreekt (klein restrictieverschil, geen tegenstrijdigheid).
- **beta.5 ARM64** is "fysiek getest op Snapdragon X Plus only" — site noemt Windows 10/11 x64
  correct; ARM64-emulatie is een niche-detail dat bewust niet uitgelicht wordt.
- **Connected**: release notes noemen "Administrator sign-in for school/owner deployments" —
  niet op de site vermeld (backend niet public, geen guest-facing feature).

## Validatie

- HTML-parser: **8/8 pagina's OK** (was 1 FAIL op download.html).
- Live-render op localhost:8978: alle statuslabels + eco-grid's aanwezig; CSS geladen.
- Geen dode links geïntroduceerd (eco-cards zijn tekst-only, geen nieuwe hrefs).
- Geen conflicterende claims: preview.1 uitdrukkelijk "niet gepubliceerd" op download-pagina.
- Geen fictieve testimonials/users/partners toegevoegd.
