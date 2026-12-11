# WP-WEB-08 — Google Indexeringsstatus

**Datum:** 2026-12-11 · **Status:** GEËXPLOITEERD — WACHT OP SEARCH CONSOLE

## Huidige staat

| Fase | Status |
|---|---|
| Gepubliceerd (productie) | ✅ **NIEUWE VERSIE LIVE** — `6e47907` op `marwanaos-website.pages.dev` (WP-04 t/m 08) |
| Preview | `1d7a26ab...` — identieke inhoud als productie |
| Door Google ontdekt | Onbekend — site te nieuw, geen Search Console-data |
| Sitemap ingediend | **NEE** — OWNER ACTION REQUIRED |
| Geïndexeerd | Onbekend — waarschijnlijk 0–beperkt |
| Vindbaar op zoektermen | Onbekend — te vroeg voor ranking-data |

## Gepubliceerde SEO-basis (nu live)

- sitemap.xml: 7 canonieke URLs
- robots.txt: Allow + sitemap-verwijzing
- Canonical URLs op alle pagina's
- JSON-LD: Organization, WebSite, SoftwareApplication, BreadcrumbList, FAQPage
- OG/Twitter metadata compleet (og-image.png 1200×630)
- 404 pagina met noindex

## Te volgen stappen (eigenaar)

1. Search Console openen → property `https://marwanaos-website.pages.dev/` toevoegen.
2. Verifiëren via **HTML-tag** of **HTML-bestand** (DNS TXT werkt niet voor `*.pages.dev`).
3. Sitemap indienen: `https://marwanaos-website.pages.dev/sitemap.xml`.
4. URL Inspection op /, /product, /download, /community → "Request Indexing".
5. Plak me de verificatiecode → ik voeg toe, commit, deploy (1 commit).
6. Over ~1–2 weken: Pages-rapport checken op "Indexed" vs "Discovered".

## Eerlijke noot

Gepubliceerd ≠ geïndexeerd ≠ vindbaar. Voor een site van enkele dagen is
"Discovered - currently not indexed" normaal. Geen ranking-beloftes.
