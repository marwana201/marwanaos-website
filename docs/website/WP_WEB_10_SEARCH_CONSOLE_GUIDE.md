# WP-WEB-10 — GOOGLE SEARCH CONSOLE GIDS (eigenaaractie)

**Doel:** `https://marwanaos-website.pages.dev/` verifiëren en sitemap indienen.
**Budget:** €0 — Search Console is gratis. **Tijd:** ~15–20 minuten.
**Belangrijk:** alleen jij kunt dit doen (Google-account + eigendom). Ik kan geen
account aanmaken of tokens verzinnen.

## Stap 1 — Open Search Console

Ga naar https://search.google.com/search-console en log in met een
Google-account (elke Gmail werkt).

## Stap 2 — Property toevoegen

Kies linkerkeuzelijst → **Add property**.

- Vul in: `marwanaos-website.pages.dev` (zonder `https://` — dat is de
  "Domain"-variant; die vereist DNS-toegang die je op `pages.dev` NIET hebt).
- Klik **Continue**.

> Wil je álle subdomeinen someday dekken, dan is een eigen domein nodig —
> dat is een aparte, betaalde beslissing. Voor nu: URL-prefix property.

## Stap 3 — Verificatiemethode kiezen

Google toont 5 methoden. Voor `pages.dev` werken er twee praktisch:

| Methode | Werkt op pages.dev? | Moeite |
|---|---|---|
| **HTML tag** (`<meta name="google-site-verification" …>`) | ✅ JA — aanbevolen | Laag |
| **HTML file** (`googleXXXX.html` in root) | ✅ JA | Laag |
| Google Analytics / GTM | ⚠️ alleen als je die al gebruikt | — |
| **DNS TXT** | ❌ NEE — je hebt geen DNS-toegang tot pages.dev | — |

### Optie A — HTML-tag (aanbevolen)

1. Selecteer **HTML tag** → Google toont iets als:
   `<meta name="google-site-verification" content="AbC123…">`
2. **Kopieer de volledige tag.**
3. Stuur hem aan mij (of plak hier) — ik voeg hem toe in de `<head>` van
   alle pagina's, commit, en na deploy klik jij op **Verify**.
De `content`-waarde is geen geheim wachtwoord, maar behandel hem wel zorgvuldig.

### Optie B — HTML-bestand

1. Selecteer **HTML file** → download het `googleXXXX.html`-bestand.
2. Plaats het bestand in de website-root (naast `index.html`) en stuur me
   de bestandsnaam of het bestand — ik commit het, jij klikt Verify.

> Na verificatie kun je tag/bestand laten staan (Google beveelt aan het te
> behouden) of verwijderen — beide mag, maarlaten is/netter voor her-verificatie.

## Stap 4 — Sitemap indienen (pas ná verificatie)

1. Linkerkeuzelijst → **Sitemaps**.
2. Vul in: `sitemap.xml` (of de volledige URL
   `https://marwanaos-website.pages.dev/sitemap.xml`).
3. **Submit** → status wordt "Success" of "Couldn't fetch" (retry na deploy).

## Stap 5 — Belangrijkste pagina's inspecteren

1. Bovenin de zoekbalk: plak `https://marwanaos-website.pages.dev/` →
   **Test live URL** → **Request indexing**.
2. Herhaal voor: `/product`, `/download`, `/getting-started`, `/community`.
3. Controleer linkerkeuzelijst → **Pages** na ~1–2 weken op "Indexed".

## Stap 6 — Statussen begrijpen (eerlijk)

| Term | Betekenis |
|---|---|
| Discovered – currently not indexed | Google kent de URL maar heeft 'm niet geïndexeerd — **normaal bij nieuwe sites** |
| Crawled – currently not indexed | Bezoek seen, geen index —-content/redeneer later |
| Indexed | Verschijnt in Google's index → kan getoond worden |

Een successfulle sitemap-indiening ≠ indexering. Wacht 1–4 weken.

## Wat NIET te doen

- Geen nep-account, geen doorway-pages, geen keyword-stuffed content.
- Geen betalende SEO-tools nodig.
- Geen "Request indexing" spammen (max 10–20 URLs/dag is genoeg).
