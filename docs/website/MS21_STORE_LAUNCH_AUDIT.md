# MS-21 — Microsoft Store Launch Audit & Update Proposal

**Datum:** 2026-12-30
**Website:** https://marwanaos-website.pages.dev (Cloudflare Pages)
**Repo:** `marwanaos-website` · branch `preview/next-01`
**Store listing:** https://apps.microsoft.com/detail/9NSNFLC96L16 (MarwanaOS, free, MSIX, Windows x64, Win10 1809+/Win11)
**Scope:** Fase 1 (read-only audit) + Fase 2 (implementatievoorstel). Geen files gewijzigd.

---

## 0. Repo-context

- Canonieke pagina's leven in `en/` en `nl/`; root-HTML-bestanden
  (`index.html`, `download.html`, …) zijn **legacy EN-duplicaten** die via
  `_redirects` permanent 301-en naar `/en/…`. Ze worden geserveerd noch
  geïndexeerd (sitemap bevat alleen `/en/` + `/nl/`).
- Er zijn **uncommitted lokale wijzigingen** op `privacy.html`,
  `en/privacy.html`, `nl/privacy.html` — die bevatten al correcte
  Store-gerelateerde privacyteksten ("Microsoft Store build … updated
  through the Microsoft Store"). Deze vallen buiten mijn wijziging en
  blijven onaangeroerd.
- `docs/website/MARWANAOS_PRODUCT_FACTSHEET.md` (untracked) is de
  interne "bron van waarheid" — bevat op regel ~21 nog
  `Toekomstig kanaal | Marwana Store … In preparation, niet beschikbaar`.
  **Zelf ook verouderd.**

---

## 1. Auditbevindingen (live pagina's)

### A. `en/download.html` + `nl/download.html` — **grootste(cluster)**

| Locatie | Huidige tekst (EN) | Waarom verouderd | Voorgestelde correctie |
|---|---|---|---|
| L2/L11 meta description + twitter:description | "…installer, portable ZIP, checksums and a step-by-step installation guide" | Beschrijft alleen GitHub-kanaal | "…available free on the Microsoft Store, with GitHub as an alternative…" |
| L23–26 JSON-LD `SoftwareApplication` | `downloadUrl` → `/en/download`, geen store-kanaal | Mist primair distributiekanaal | Optioneel `installUrl`/aanvulling; conservatief: url's laten, FAQ bijwerken |
| L77 JSON-LD FAQ "How do updates work?" | "A **future** Microsoft Store edition will receive updates through Microsoft Store instead; both channels will be documented here once available." | Store is live | "Store installs update via Microsoft Store; GitHub installs keep the signed in-app updater." |
| L108 hero-lead | "Download the Windows build directly from the **official GitHub repository**." | Store is primair | "…free on the Microsoft Store — GitHub remains an alternative." |
| L109–116 download-card | Primary button = GitHub `.exe`, secondary = `.zip`; micro-note "Files are served by GitHub Releases" | CTA wijst naar-second-best kanaal | Primary CTA → Store-listing; GitHub installer/ZIP als secundaire card |
| L117–123 spec-grid | Version/Status/Platform/License | Mag kanaal toevoegen | Optioneel `Channel: Microsoft Store / GitHub` |
| L131–136 "Choose your download" | Alleen Installer (.exe) + Portable (.zip) kaarten | Store-optie ontbreekt | Drie kaarten of herindeling: Microsoft Store (aanbevolen) / Installer / Portable |
| L139–145 "Where MarwanaOS is heading next" | Store-card `status-planned` "In preparation"; "**Not yet available** — requires certification…"; micro-note "The Store edition is not yet available…" | Feitelijk onwaar — Store is live | Sectie hernoemen naar "Two ways to install"; Store-card → `status-stable` "Available now" + link; ARM64 blijft "later phase" |
| L150–153 "Before you install" | SmartScreen-item verwijst naar unsigned installer | Klopt alleen voor GitHub-pad | Contextualiseren: "Only applies to the GitHub installer; Store installs don't trigger SmartScreen" |
| L158–165 "Installation in four steps" | Steps = GitHub-installer-flow | Nieuwkomers moeten eerst Store zien | Store-installatie als stap 1–2, GitHub als alternatief blok |
| L172 FAQ "How do updates work?" | "A **future** Microsoft Store edition…" | Zie L77 | Zelfde correctie als JSON-LD |

`nl/download.html` spiegelt exact (NL-wording analoog, o.a. L77,
L108, L116, L140, L142–145, L153, L172).

### B. `en/index.html`, `nl/index.html`, `index.html` (root)

| Locatie | Huidige tekst | Correctie |
|---|---|---|
| index L168 eco-card | `Marwana Store — status-planned "In preparation"` — "PROJECT MARWANA STORE — a planned Microsoft Store edition… intended as the **future** primary download channel… **Not yet available.**" | → `Microsoft Store — Available now`, link naar apps.microsoft.com/detail/9NSNFLC96L16; "primair kanaal, GitHub als alternatief, updates via Store, Windows x64 (ARM64 later)" |
| Hero (L94–97) + closing (L294) | CTA "Download MarwanaOS" → `/en/download` | Ongewijzigd correct — download-pagina leidt naar Store. Geen actie nodig |
| Nav-cta "Explore on GitHub ↗" / footer GitHub ↗ | — | Behouden als alternatief kanaal |

### C. `en/product.html` L80 · `nl/product.html` L80 · `product.html` L74

Zelfde "Marwana Store — In preparation … Not yet available;
publication depends on … Microsoft certification" card in de
"ON THE HORIZON"-sectie → omzetten naar "beschikbaar"-feit met link.
"Two projects, one product"-intro phải herzien: ECLIPSE blijft
design-discovery, maar Store is niet langer "in preparation".

### D. `en/roadmap.html` (L33, 47, 62) · `nl/roadmap.html` · `roadmap.html`

- Rail FASE 01 "installable via GitHub" → "available via Microsoft
  Store and GitHub".
- Rail FASE 02: `Marwana Store — In prep.` → verplaatsen naar FASE 01
  als "Microsoft Store — Available" (of pill `Stable`).
- Sectie 02 card "Marwana Store … Not yet available" → zelfde
 _available_-correctie als product.html.
- Sectie 03 "Native ARM64 — for the **future** Microsoft Store edition,
  planned after the initial x64 release" → Store x64 is er; ARM64
  blijft later. Light aanpassing van de wording.
- NL-spiegel idem.

### E. `en/getting-started.html` · `nl/getting-started.html` · root

- Stap 1 (L102–105): "get the Windows installer (or the portable ZIP)"
  → Store-first instructie + GitHub-alternatief.
- SmartScreen-FAQ (L149 EN / NL equivalent): alleen relevant voor
  GitHub-installer → labelen als zodanig.
- Updates-sectie (L143–144): "release notes on GitHub" + "download the
  newest installer" → distinguir Store-updates vs GitHub-updater.
- JSON-LD FAQ (L50–53) idem.

### F. Privacy-pagina's

`privacy.html`, `en/privacy.html`, `nl/privacy.html` — **al correct**
(uncommitted lokale wijzigingen van de eigenaar/developer; bevatten
"Microsoft Store build … updated through the Microsoft Store").
Geen actie, maar wel deudaanmelding: deze wijzigingen zijn nog niet
gecommit.

### G. `sitemap.xml`

Alle `<lastmod>` = 2026-12-12/18. Bij implementatie: bijgewerkte pagina's
→ `2026-12-30`. Canonicals en hreflang kloppen; geen structurele wijziging.

### H. Overig

- `community.html` (en/nl): "Stable download (v1.0.0)" — generiek
  correct; optioneel "via Microsoft Store or GitHub" toevoegen.
  **Niet vereist.**
- `educators.html`, `learn/*`, `lessons/*`: geen Store-claims. Geen actie.
- `assets/i18n/*.json`, `script.js`, `styles.css`: geen Store-strings.
- `robots.txt`: correct.
- `_redirects`: root→`/en/` 301's kloppen; geen actie.

### I. Interne doc (untracked)

`docs/website/MARWANAOS_PRODUCT_FACTSHEET.md` — "bron van waarheid" voor
marketingcontent — bevat verouderde Store-status. Voorgesteld:regel
"Toekomstig kanaal" bijwerken naar "Microsoft Store — live sinds
2026-12 (apps.microsoft.com/detail/9NSNFLC96L16), GitHub blijft
alternatief". **Owner-beslissing** of dit document mee-update (het is
untracked; niet onderdeel van de deploy).

---

## 2. Implementatievoorstel (Fase 3, na goedkeuring)

**Branch:** `store-launch-update` vanaf `main` (of huidige
`preview/next-01` — zie open vraag Q3).

1. **Download-pagina's** (en/nl, 6 bestanden incl. root-duplicaten):
   Store als primaire CTA + downloads-kaart "Microsoft Store —
   Available now" met link `https://apps.microsoft.com/detail/9NSNFLC96L16`;
   GitHub installer/ZIP als secundairalternatief met eigen update-uitleg;
   Store-first installatiestappen; SmartScreen-notitie gescopeerd op
   GitHub-pad; FAQ + JSON-LD FAQPage bijgewerkt; meta-description
   verrijkt met "free on the Microsoft Store".
2. **Index/product/roadmap** (en/nl + root): Store-card van
   "In preparation/Gepland" → "Available now/Beschikbaar" met Store-link;
   roadmap FASE 01/02 herschikken; ARM64-expliciet "later phase".
3. **Getting-started** (en/nl + root): Store-first installatiestap;
   twee update-kanalen gescheiden uitgelegd.
4. **sitemap.xml**: `lastmod` → 2026-12-30 voor gewijzigde URL's.
5. **Geen** wijzigingen aan: design/CSS, nav-structuur, ECLIPSE-status
   (blijft "design discovery", niet released), Community/educators/
   learn/lessons-pagina's, privacy-pagina's (al correct), repo/desktop-app.
6. **Tabo's:** geen release-datum verzinnen; "free" wél (Store-prijs €0,
   bevestigd); geen ARM64-native claim; geen ECLIPSE-release claim.

**Verificatie (Fase 4):** HTML-lint op gewijzigde files, link-check op
nieuwe Store-URL's, EN/NL pariteits-check, sitemap-XML validatie,
locale-consistentie (`tools/check_i18n.py`), visuele QA via lokale
static-server screenshots (desktop+mobiel) — conform bestaande
`docs/website/visual-qa/`-werkwijze.

---

## 3. Open vragen voor de eigenaar

- **Q1 — Root-legacy-pagina's:** ook bijwerken (koste: ~6 extra bestanden,
  identieke EN-wijzigingen) of ongemoeid laten omdat `_redirects` ze toch
  301't? *Advies: bijwerken voor consistentie, maar optioneel.*
- **Q2 — Product factsheet:** interne bron-van-waarheid doc
  (`docs/website/MARWANAOS_PRODUCT_FACTSHEET.md`, untracked) ook
  corrigeren? *Advies: ja — anders blijft de "truth source" verouderd.*
- **Q3 — Branch-base:** vanaf `main` of `preview/next-01` (huidige
  checkout)? Er ligt ook een `release/share`-branch. *Advies: checken
  welke branch de live-site serveert vóór Phase 3.*
- **Q4 — Store-link Everywhere:** alleen download-pagina prominent, of
  ook directe Store-knop in hero van index? *Advies: download-pagina als
  hub; hero blijft "Download" → download-pagina (consistent, minder
  clutter).* 

**EINDSTATUS FASE 1+2: `READY FOR OWNER APPROVAL` — wacht op
goedkeuring van audit + voorstel + antwoorden op Q1–Q4 voordat er een
branch of file wordt aangemaakt.**
