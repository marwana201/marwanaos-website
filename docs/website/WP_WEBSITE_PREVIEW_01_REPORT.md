# WP-WEBSITE-PREVIEW-01 — International Website Owner Evaluation

**Datum:** 2026-12-11 · **Repo:** `marwanaos-website` · **Branch:** `preview/next-01` @ `302cfbb`
**Werkboom:** schoon (0 wijzigingen) — alle deliverables zijn nieuwe docs; geen code aangeraakt.
**Grens gerespecteerd:** desktop-repo niet geopend/gewijzigd; geen commits, pushes, deploys.

## 1. Huidige toestand

De website is een volwassene, eerlijke, statische site: 8 HTML-pagina's (index, product, educators,
community, download, getting-started, privacy, 404), custom CSS (201 regels, Floating-Glass/
Scientific-Minimalism, accent #568DD1, Manrope/DM Sans), Vanilla-JS (mobile-nav, lightbox,
year-stamp), sitemap/robots/_headers met strakke security-headers. Git-geschiedenis: 2 commits
(schoon). Documentatie van eerdere WPs aanwezig in `docs/`.

**Preview-status:** `https://1d7a26ab.marwanaos-website.pages.dev` live en identiek aan de
repo-inhoud (spot-checked download-pagina). Productie `marwanaos-website.pages.dev` draait een
oudere versie (geen Download-nav) — preview→main merge is de bewuste volgende gate.

## 2. Resultaten per pagina

| Pagina | Beoordeling |
|---|---|
| index.html | Sterk: hero met CSS/SVG-illustratie, platform-grid met status-pills, principes, educator-panel, CTA. Eerlijk "public beta"-label. |
| product.html | Content-rijk (3 tool-secties + real screenshots + lightbox). Statussen als "CONCEPTUAL PREVIEW" — consistent maar grof; mist Connected/chat/shell. |
| educators.html | Beknopt, integer, eerlijke developmental-disclaimer, feedback-uitnodiging. |
| community.html | Goed: GitHub repo/issues, ICMI-link, mailto met categorie-Enumeratie (tips→klachten→samenwerking). Voldoet aan contact-eis. |
| download.html | Excellent: beta.5 met-installatie/ZIP, SHA256-checksums, specs, FAQ, SmartScreen-waarschuwing. Links live geverifieerd (HTTP 200). |
| getting-started.html | Grondig: install→first launch→tools→language→updates→troubleshooting. |
| privacy.html | Transparent; eerlijke "initial notice, geen juridisch advies"-disclaimer. |
| 404.html | Aanwezig met navigatie terug. |

## 3. Desktop / tablet / mobiel

- **Desktop 1920×1080:** alle layouts correct, geen overflow (`overflowX=false` gemeten),
  screenshots 1600px breed laden.
- **Laptop 1366×768 / tablet:** breakpoint 850px_COLLAPSES grids naar 2→1 kolom; code-verified.
- **Mobiel 375px:** breakpoint 640/480px met hamburger-nav, single-column, 44px+ targets;
  `prefers-reduced-motion` honoured. **Visuele multi-viewport-verificatie NOT RUN**
  (teststack kon viewport niet resizen) —.cf. WP-WEB-07.

## 4. SEO & Google-vindbaarheid

**Aanwezig:** unieke titles + meta descriptions per pagina, canonical URLs, OG-tags,
twitter:card, sitemap.xml (7 URL's), robots.txt, semantische HTML (header/nav/main/footer,
h1 per pagina, skip-link), interne linkstructuur met.anchor-pagina's.

**Ontbreekt:** JSON-LD structured data, `twitter:image`, OG-afmetingen/alt, per-pagina
lastmod in sitemap, eventupele `og:locale`. Geen structured data = gemiste rich-result-kans.

## 5. Internationale doelgroep

De site is consequent Engelstalig en educator-gericht: "mathematics educators", "lesson
preparation", "classroom presentation". Producttaal is  en vermijdt buzzwords.
Feedback-uitnodiging is expliciet breed (tips, vragen, bugreports, kritiek, collaborate).
Geen responstijdbeloftes, geen fake social proof, geen affiliation-claims. **Score 8/10.**

## 6. Download- & contactvalidatie

- **Downloads:** `v1.0.0-beta.5` is de nieuwste GitHub-release (prerelease, 2026-12-03).
  Installer `.exe`, portable `.zip` en `SHA256SUMS.txt` → allen HTTP 200 na redirect.
  Checksums op de pagina Matches publicatie. **Geen nieuwe releasebestanden verzonnen.**
- **Contact:** `MarwanaOS@outlook.com` via mailto op community + footer; GitHub issues als
  secondary kanaal. Geen account nodig, geen form-processing (privacy-vriendelijk).

## 7. P0/P1/P2/P3-bevindingen

Zie `WP_WEBSITE_PREVIEW_01_FINDINGS.md`:
- **P0:** geen.
- **P1:** productdekking mist Connected/MARWANA CHAT/Desktop Shell; status-taxonomie te grof.
- **P2:** footer-duplicatie download.html; SEO-structured-data/OG-gaten; preview→productie-drift.
- **P3:** single-line HTML-bron, mobile visueel niet getest, kleine polish.

## 8. Algemene website-score

**~7.9/10** — adult, eerlijk, gratis-gehost,professional. Grootste winst: P1-productdekking
(WP-WEB-05) en SEO-voltasting (WP-WEB-06).

## 9. Aanbevolen volgende ontwikkelprompt

**WP-WEB-05 — Product Coverage & Status Communication.** Expanding product.html + index.html
with Desktop Shell / Connected / MARWANA CHAT entries using the Available/In-development/Planned
taxonomy, cross-checked against the desktop app's registry (read-only). Danach WP-WEB-06 (SEO),
WP-WEB-07 (visual QA), WP-WEB-08 (merge→productie gate).

## Deliverables

- `docs/website/WP_WEBSITE_PREVIEW_01_REPORT.md` (dit document)
- `docs/website/WP_WEBSITE_PREVIEW_01_SCORECARD.md`
- `docs/website/WP_WEBSITE_PREVIEW_01_FINDINGS.md`
- `docs/website/INTERNATIONAL_WEBSITE_ROADMAP.md`

**Gestopt na rapportage. Niets gepusht, niets gedeployed, desktop-repo onaangeroerd.
Wacht op de volgende ontwikkelopdracht.**
