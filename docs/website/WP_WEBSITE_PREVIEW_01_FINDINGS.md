# WP-WEBSITE-PREVIEW-01 — Findings

Classificatie: **P0** kritisch/veiligheid · **P1** ontbrekende functionaliteit · **P2** kwaliteit/UX · **P3** polish.

## P0 — kritisch defect of veiligheidsprobleem

**Geen.** Alle interne links valide, assetsserveren correct (HTTP 200), geen kapotte afbeeldingen,
geen sideways-overflow op desktop, `_headers` bevat sterke security-headers (CSP, HSTS, X-Frame-Options DENY).

## P1 — belangrijke functionaliteit ontbreekt of werkt niet

1. **Productdekking onvolledig.** De website presenteert alleen Math Studio, Whiteboard en MarwanAI.
   **Connected** (samengestelde samenwerkingsomgeving, auth-gated in de app) en **MARWANA CHAT**
   (in ontwikkeling) worden nergens genoemd. Ook de **Desktop Shell** zelf (het "besturingssysteem"-aspect:
   widgets, taskbar, command palette) verdient een eigen statusregel — de site verkoopt "een desktop
   omgeving" maar toont alleen drie tools. *Geen verzonnen claims nodig: status "In development" volstaat.*

2. **Status-taxonomie te grof.** Alle productkaarten dragen alleen "In development". Ondertussen is
   de download-pagina expliciet "public beta" en shippen Whiteboard/Math Studio in beta.5 als
   werkende componenten. WP vereist onderscheid **Available / In development / Planned** —
   een bezoeker kan nu niet zien dat er wél een installeerbare beta bestaat met werkende tools.
   *Suggestie: "Available in beta" voor shell+whiteboard+mathstudio, "In development" voor AI/chat/connected.*

## P2 — merkbare kwaliteits- of UX-verbetering

3. **Footer-linkduplicatie op download.html** — Product, Download en Getting started staan twee keer
   in `.footer-links` (visible inconsistentie t.o.v. andere pagina's).

4. **SEO onvolledig op social/structured level:**
   - Geen `og:image:width`/`og:image:height`/`og:image:alt`/`og:locale`.
   - Geen `twitter:image` (alleen `twitter:card=summary`).
   - Geen JSON-Ld `SoftwareApplication`/`WebSite` structured data — gemiste kans voor Google
     rich results (productnaam, platform, prijs=free).
   - `sitemap.xml` heeft identieke `lastmod` op alle URL's — bijwerken per echte wijzigingsdatum.

5. **Preview/productie-drift.** Productie (`marwanaos-website.pages.dev`) serveert een oudere
   versie: de navigatie daar mist de **Download**-link die op de preview wel staat. Verwacht
   (preview-branch niet gemerged), maar bij lancering moet de merge expliciet gepland worden.

## P3 — polish en kleine verbeteringen

6. **HTML-bron is(minified) single-line** voor alle pagina's behalve `index.html` — werkt prima,
   maar bemoeilijkt reviews en latere onderhouds-WPs. Geen defect; documenteer als conventie of
   formateer bij een volgende iteratie.

7. **Community-pagina** is goed (feedback-categorieën, mailto, GitHub issues, ICMI-link), maar
   noemt de contactmailto alleen in body — footer "Contact" linkt correct. Geen actie nodig;
   optioneel de mailto-previewtekst verrijken (`?subject=` bestaat al).

8. **Responsive visueel slechts code-geverifieerd** — breakpoints op 850/640/480px +
   `prefers-reduced-motion` aanwezig, maar multi-viewport screenshots niet gemaakt in deze WP
   (geen viewport-resize in teststack). Aanbevolen in WP-WEB-07.

## Accountafhankelijke / niet-getesteerd

- **Mobiele/tablet weergave:** CSSPresence PASS, visuele controle NOT RUN.
- **Cloudflare Pages builds:** alleen live preview + productie geverifieerd, geen deployment-test (verboden).
- **GitHub repo `marwanaos-website` op GitHub:** niet geverifieerd of de remote gesynchroniseerd is
  met lokale `preview/next-01` (`git status` schoon, remote niet gecheckt —geen push toegestaan).

## Bewijs

- Preview live: `https://1d7a26ab.marwanaos-website.pages.dev` — download-pagina volledig gerenderd.
- Productie live: `https://marwanaos-website.pages.dev/` — oudere content (geen Download-nav).
- GitHub Releases API: `v1.0.0-beta.5` is nieuwste prerelease (2026-12-03); installer+ZIP+SHA256SUMS
  alle HTTP 200 na redirect.
- Lokale DOM-checks: title correct, `overflowX=false`, 5/5 screenshots laden, 0 broken external links.
- Sitemap/robots/_headers: aanwezig en correct.
