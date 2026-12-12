# WP-WEB-17 — OWNER ACTIONS

**Datum:** 2026-12-12 · **Alleen-eigenaar-acties, niet geblokkeerd**

| Actie | Status | Detail |
|---|---|---|
| Google Search Console-verificatie | **OWNER ACTION** | URL-prefix `https://marwanaos-website.pages.dev/`; HTML-bestandsmethode; zie `WP_WEB_15_SEARCH_CONSOLE_SETUP.md` |
| Sitemap indienen (GSC) | **OWNER ACTION** | na verificatie: `https://marwanaos-website.pages.dev/sitemap.xml` |
| Bing Webmaster Tools | **OWNER ACTION** | import via GSC of eigen verificatie |
| Screenreader spot-check | **NOT RUN** | handmatige checklist onderaan |
| Core Web Vitals | **NOT MEASURED** | lab tooling optioneel (Lighthouse op productie na release) |
| GitHub Discussions activeren | **OPTIONEEL** | repo-instelling |
| Community/externe registraties | **OPTIONEEL** | zie `WP_WEB_15_INTERNATIONAL_DISCOVERABILITY.md` |

## Screenreader handmatige checklist (eigenaar)

Te testen met NVDA (Windows, gratis) of Narrator:

1. Open `https://marwanaos-website.pages.dev/en/` — luistert de
   pagina-structuur correct (h1→h2→h3)?
2. Tab door navigatie — zijn linknamen en volgorde logisch?
3. Is de skip-link "Skip to content" de eerste stop?
4. Open `/nl/` — worden Nederlandse labels correct gelezen?
5. Productpagina: zijn gallery-afbeeldingen described
   (alt-teksten)?
6. Taalwisselaar: wordt "EN"/"NL" als link aangekondigd?
7. 404-pagina: is de foutmelding duidelijk?

## GSC-verificatie — exacte stappen

1. https://search.google.com/search-console → Add property →
   **URL prefix** → `https://marwanaos-website.pages.dev/`
2. Methode **HTML file** → download `googleXXXX.html`
3. Geef mij het bestand → ik plaats het in repo-root
4. Commit + merge + productie-deploy (bestand moet live staan)
5. Verify → dien sitemap in → URL Inspection op `/en/` + `/nl/`

*Zonder eigen domein is Domain property onmogelijk — URL-prefix
is de enige correcte vorm.*
