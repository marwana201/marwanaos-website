# WP-WEB-15 — SEARCH CONSOLE SETUP

**Datum:** 2026-12-12 · **Status:** OWNER ACTION REQUIRED
**Domain:** `marwanaos-website.pages.dev` (Cloudflare Pages Free)

## Wat werkt en wat niet

| Methode | Mogelijk? | Reden |
|---|---|---|
| Domain property (`pages.dev`) | ❌ | DNS van `pages.dev` is van Cloudflare — geen TXT-record mogelijk |
| URL-prefix property | ✅ | `https://marwanaos-website.pages.dev/` — alleen deze vorm is beschikbaar |
| DNS-verificatie | ❌ | zelfde reden als domain property |
| HTML-bestandsverificatie | ✅ **aanbevolen** | bestand in site-root, geen code-wijziging |
| HTML-meta-tag | ✅ | vereist `<meta>` in `<head>` van homepage + redeploy |
| GA/GTM | ⚠️ | vereist analytics-account — buiten gratis-scope, niet nodig |

## Aanbevolen pad: HTML-bestandsverificatie (URL-prefix)

1. Ga naar https://search.google.com/search-console
2. Log in met het Google-account van de eigenaar.
3. **Add property → URL prefix** → vul in:
   `https://marwanaos-website.pages.dev/`
   (exact met `https://` en trailing slash)
4. Kies verificatiemethode **"HTML file"**.
5. Download het `googleXXXXXXXX.html`-bestand.
6. **Stuur mij (Devin) dit bestand** of plaats het zelf in de
   repo-root van `marwanaos-website` — het moet op
   `https://marwanaos-website.pages.dev/googleXXXXXXXX.html`
   answering met HTTP 200. (Verificatiebestanden zijn
   eigenaar-specifiek en mogen nooit in gitIgnore-
   discussies terechtkomen; ze zijn niet geheim maar wel
   eigendom aan de verifying-user gebonden.)
7. Deploy naar productie (`main`) — het bestand moet op de
   **productie-URL** staan, niet op preview.
8. Klik **Verify** in Search Console.
9. Dien de sitemap in:
   `https://marwanaos-website.pages.dev/sitemap.xml`
10. Gebruik **URL Inspection** op `/en/` en `/nl/` om
    indexering te testen; vraag **Request indexing** aan
    voor beide homepage's.

## Alternatief: HTML-meta-tag

Als bestand-upload niet mogelijk is:

1. In Search Console: methode **"HTML tag"** kiezen.
2. De `<meta name="google-site-verification" content="…">`
   tag wordt door mij in de `<head>` van alle 14 pagina's
   geplaatst (of via gedeelde head-template als die bestaat).
3. Commit + push + productie-deploy, daarna Verify.

## Bing Webmaster Tools

Makkelijkste route — **import vanuit GSC**:

1. Maak Bing Webmaster Tools-account (Microsoft-account).
2. Kies **Import from Google Search Console** → Sites selecteren
   → Import. Bing verifieert automatisch.
3. Sitemap wordt automatisch mee-imported.

Alternatief zonder GSC: `BingSiteAuth.xml` in root (zelfde
patroon als Google-bestand) of `msvalidate.01` meta-tag.

## Monitoring na verificatie

- **Coverage/Pages report**: indexeringsfouten per URL.
- **Sitemaps report**: sitemap-status + discovered URLs.
- **Performance report**: echte query-data → feeding
  KEYWORD_STRATEGY matrix.
- **URL Inspection**: live test per EN/NL-pagina.

## Belangrijke notities

- Verificatie is gebonden aan het Google-account van de
  eigenaar — ik kan geen account of verificatie voor hem
  aanmaken.
- Het `google*.html`-bestand moet **permanent** op de site
  blijven; verwijderen = verificatie-verlies.
- Preview (`preview-next-01.…`) is een aparte property als je
  die ook wilt monitoren — optioneel, canonicals wijzen toch
  naar productie.
- Geen betaalde services nodig; alles hierboven is gratis.
