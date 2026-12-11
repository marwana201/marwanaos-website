# WP-WEB-05 — Product Coverage & Capability Status

**Datum:** 2026-12-11 · **Repo:** `marwanaos-website` · **Branch:** `preview/next-01`
**Werkboom:** 5 modified bestanden + `docs/website/` (nieuw) — **geen commit, geen push, geen deploy**.
Desktop-repo: alleen read-only geraadpleegd voorfeitelijke status (release notes + registry).

## 1. Doel & resultaat

De website presenteerde alleen 3 tools en markeerde alles als "In development". Nu wordt het
volledige ecosysteem getoond met een **evidence-based 4-statussenmodel**, onderbouwd door de
officiële beta.5-release notes, de app-registry en de WP-PREVIEW-09-evaluatie.

## 2. Statusmodel (geïmplementeerd)

| Label | Betekenis | Kleur |
|---|---|---|
| Available in beta | In publics `v1.0.0-beta.5` | amber |
| Available in preview | In `1.0.0-preview.1`, nog niet als release gepubliceerd | groen |
| In development | Actief in ontwikkeling, niet algemeen beschikbaar | blauw |
| Planned | Roadmap, geen voltooiingsclaim | grijs |

Bezoekers-uitleg bijgevoegd op product.html en getting-started.html.

## 3. Productstatussen (bewijs per product)

| Product | Status | Kernfunctionaliteit | Bron |
|---|---|---|---|
| Desktop Shell | Available in beta | Boot, desktop, start menu, taskbar, palette, widgets, settings | beta.5 notes |
| Whiteboard | Available in beta | Pages, MathLive, magnetic alignment, lesson mode, persistence | beta.5 notes |
| Math Studio | Available in beta | Blocks, LaTeX, solving, undo/redo, autosave, PDF | beta.5 notes |
| Teacher Workspace | Available in beta | Presets, lesson controller, timer, classroom mode | beta.5 notes |
| Teaching Library | Available in beta | Categorized materials, favorites, metadata | beta.5 notes |
| Lesson Planner | Available in beta | Objectives, timed phases, notes | registry + getting-started |
| Math animations & toolbox | Available in preview | Animations + utilities (commit `eb80456`, post-beta.5) | git log desktop |
| Connected | In development | Accounts/workspaces/chat/share geïmplementeerd; **backend not public** | beta.5 notes + WP-09 |
| MARWANA CHAT | In development | Actief door owner herbouwd; NOT TESTED | owner + WP-05/09 |
| MarwanAI | In development | Lokaal(eerst) AI, optioneel, Ollama/API-key | beta.5 notes |
| Stable 1.0.0 / dynamic geometry / cloud sync / non-Windows | Planned | — | beta.5 known-limitations |

Volledige matrix: `WP_WEB_05_PRODUCT_STATUS_MATRIX.md`.

## 4. Gewijzigde pagina's

- **index.html** — 3 flagship-kaarten gecorrigeerd + "THE FULL ECOSYSTEM"-grid (9 kaarten).
- **product.html** — status-pills op detail-secties + ecosysteem-gedeelte (11 kaarten) met
  statusuitleg voor bezoekers.
- **getting-started.html** — status-tags op alle tool-cards + MARWANA CHAT toegevoegd + legend.
- **download.html** — FAQ "Is there a newer preview build?" + footer-dedup + 2 HTML-bugs gefixt.
- **styles.css** — 3 statusvarianten + eco-grid (responsive 3→2→1 kolom).

## 5. Validatie

- **HTML:** 8/8 pagina's parser-clean (download.html had 2 pre-existing bugs — gefixt).
- **Render:** localhost-server, alle labels/componenten correct renderen.
- **Links:** geen nieuwe dode links; eco-cards zijn tekst-only.
- **Claims:** geen tegenstrijdigheden; preview.1 uitdrukkelijk "niet gepubliceerd".
- **Visueel:** Floating Glass/Scientific Minimalism behouden; eco-grid hergebruikt card-esthetiek,
  geen extra decoratie.

## 6. Resterende onzekerheden

- Display Guard/Utilities "beta"-tag is registry-bazed, niet release-notes-expliciet.
- Connected's admin-sign-in (school deployments) niet guest-mentioned.
- Preview.1 is niet downloadbaar — label "Available in preview" is productstatus, geen
  downloadbelofte; download-pagina verduidelijkt dit.

## 7. Voorstel WP-WEB-06 (SEO & vindbaarheid)

1. JSON-LD `SoftwareApplication` + `WebSite` structured data.
2. OG-compleetheid: `og:image:width/height/alt`, `og:locale`, `twitter:image/title/description`.
3. Sitemap `lastmod` per pagina bijwerken.
4. Title/description-review per pagina op educator-zoekintentie.
5. Optioneel `security.txt`/`humans.txt`.

**Gestopt na rapportage. Geen commit/push/deploy. Wacht op instructie.**
