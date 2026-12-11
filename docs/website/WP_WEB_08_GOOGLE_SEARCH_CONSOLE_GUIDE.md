# WP-WEB-08 — Google Search Console Handleiding (eigenaar)

**Doel:** de productiewebsite vindbaar maken via Google. Alles gratis.
**Canonieke URL:** `https://marwanaos-website.pages.dev/`
**Sitemap:** `https://marwanaos-website.pages.dev/sitemap.xml`

> **Geen wachtwoorden/codes delen met mij.** Deze handleiding is voor jou;
> ik heb geen toegang tot je Google-account en vraag daar ook nooit om.

## Stap 1 — Search Console openen

Ga naar **https://search.google.com/search-console** en log in met je
Google-account (dezelfde als je voor GitHub/Cloudflare gebruikt mag, of een
andere — het maakt niet uit).

## Stap 2 — Property toevoegen

Kies **"Add property"** en gebruik de linkeroptie:

- **URL prefix:** `https://marwanaos-website.pages.dev/`

(Niet "Domain" — dat vereist een eigen domein; het `pages.dev`-subdomein
is niet van jou als rootdomein, dus URL-prefix is de juiste keuze.)

## Stap 3 — Eigendom verifiëren

Google biedt 4 methoden. Voor een statische Cloudflare-Pages-site zijn deze REALISTISCH:

| Methode | Werking | Moeilijkheid |
|---|---|---|
| **HTML-bestand** ⭐ aanbevolen | Google geeft een bestand `googleXXXX.html`; je uploadt het naar de site-root | Makkelijk — ik kan dit voor je doen als je het bestand hier plakt |
| **HTML-tag** | `<meta name="google-site-verification">` in elke pagina `<head>` | Makkelijk — ik voeg het toe |
| **Google Analytics** | alleen als je GA gebruikt (wij niet) | n.v.t. |
| **DNS TXT** | TXT-record in Cloudflare DNS | Werkt NIET voor `*.pages.dev`-subdomeinen (je beheert die DNS niet) |

**Aanbeveling:** HTML-tag of HTML-bestand — beide doe ik kosteloos voor je
zodra je de verificatiecode van Google hebt.

## Stap 4 — Sitemap indienen

Zodra geverifieerd:

1. Linkerzijbalk → **Sitemaps**.
2. Bij "Add a new sitemap" vul je in: `sitemap.xml`
   (Search Console maakt er automatisch de volledige URL van).
3. **Submit** — Google accepteert het sitemap-bestand (~7 URL's).

## Stap 5 — Belangrijkste pagina's inspecteren

Linkerzijbalk → **URL Inspection** (linksboven). Inspecteer deze URL's
één voor één:

- `https://marwanaos-website.pages.dev/` (homepage)
- `https://marwanaos-website.pages.dev/product`
- `https://marwanaos-website.pages.dev/download`
- `https://marwanaos-website.pages.dev/community`

Per URL:
- **"Test Live URL"** → controleert of de pagina correct serveert.
- **"Request Indexing"** → vraag Google om te crawlen (max. ~10/dag quota).

## Stap 6 — Indexeringsstatus controleren

Linkerzijbalk → **Pages** (of **Indexing → Pages**):

- **Indexed** = Google heeft de pagina in zijn index.
- **Crawled - currently not indexed** = Google zag hem maar indexed niet (normaal bij nieuwe sites).
- **Discovered - currently not indexed** = in sitemap, nog niet gecrawld.
- **Error** = probleem (bv. 404, redirect-loop) — melden bij mij.

## Stap 7 — Fouten oplossen

- **"Page with redirect"** → canonical wijst ergens anders;Controlled door ons.
- **"Crawled - currently not indexed"** → wacht; nieuwe sites hebben tijd nodig.
- **"Duplicate without user-selected canonical"** → zou niet moeten gebeuren
  (canonical-tags zijn correct). Melden als het optreedt.

## Eerlijke verwachtingen

- Sitemap indienen ≠ direct geïndexeerd. Google crawlt in eigen tempo (dagen–weken).
- "Request Indexing" versnelt maar garandeert niets.
- Ranking voor "mathematics teaching software" kost maanden content + authority.
- Geen betaalde SEO-tools nodig; Search Console is 100% gratis.

## Wat ik voor je kan doen (na Receipt van de verificatiecode)

- HTML-tag in alle 8 pagina's `<head>` zetten.
- Of `googleXXXX.html` bestand in de site-root plaatsen.
- Daarna opnieuw deployen via de WP-WEB-08-merge (één keer, gebundeld).
