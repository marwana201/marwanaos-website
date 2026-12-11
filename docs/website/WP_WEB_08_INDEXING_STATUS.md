# WP-WEB-08 — Google Indexeringsstatus

**Datum:** 2026-12-11 · **Status:** PRE-PUBLICATIE

## Huidige staat

| Fase | Status |
|---|---|
| Gepubliceerd (productie) | **OUDE VERSIE** — `marwanaos-website.pages.dev` draait `f66a3a4` (initial commit, vóór WP-04 t/m 07) |
| Nieuwe versie (preview) | Live op `1d7a26ab.marwanaos-website.pages.dev` — wacht op merge |
| Door Google ontdekt | Onbekend — site te nieuw, geen Search Console-data |
| Sitemap ingediend | **NEE** — OWNER ACTION REQUIRED (Search Console-account) |
| Geïndexeerd | Onbekend — waarschijnlijk 0–beperkt (nieuwe site, geen verificatie) |
| Vindbaar op zoektermen | Onbekend — te vroeg voor ranking-data |

## Feiten

- Productie-site bestaat en serveert (HTTP 200, HTTPS via Pages).
- Sitemap/robots/canonical/JSON-LD staan KLAAR in de nieuwe versie —
  het publieke domein heeft die nog niet (oudere deploy).
- **Belangrijk:** indexering kan pas Meaningvol starten ná productie-deploy
  van de nieuwe versie én Search Console-verificatie.

## Te volgen stappen (na merge + Search Console)

1. Owner: Search Console-property toevoegen + verifiëren (zie GUIDE).
2. Sitemap indienen: `sitemap.xml`.
3. URL Inspection op 4 kernpagina's + "Request Indexing".
4. Over ~1–2 weken: Pages-rapport checken op "Indexed" vs "Discovered".

## Eerlijke noot

Een geslaagde sitemap-indiening betekent **niet** dat pagina's geïndexeerd zijn.
Google beslist zelf over crawl- en indexfrequentie. Voor een site van enkele
dagen is "Discovered - currently not indexed" normaal.
