# INTERNATIONAL WEBSITE ROADMAP — MarwanaOS

Afgeleid van WP-WEBSITE-PREVIEW-01. Alle werkpakketten blijven binnen de website-repository,
free-tier hosting (Cloudflare Pages + GitHub Releases), geen betaalde diensten.

## Huidige staat (preview/next-01 @ 302cfbb)

Volwaardige statische site: 8 pagina's, responsive CSS, lightbox, mobile-nav,
SEO-basis (sitemap/robots/canonical/OG), geverifieerde beta.5-downloads,
community/feedback via mailto + GitHub issues. Productie loopt achter preview.

---

## WP-WEB-05 — Productdekking & statuscommunicatie (P1)

**Doel:** eerlijke, complete productpresentatie voor internationale docenten.

- Productpagina uitbreiden met **Desktop Shell** (widgets, taskbar, command palette,
  local-first philosophy) als eigen sectie — "Available in beta".
- **Connected** toevoegen met status "In development — authentication required".
- **MARWANA CHAT** toevoegen met status "In development" (geen lanceringsclaims).
- Status-taxonomie invoeren: `Available in beta` / `In development` / `Planned`.
  Toepassen op index-kaarten én product-pagina.
- Getting-started bijwerken met Connected/chat-vermelding waar relevant.
- Consistentie-check: elke "beschikbare functionaliteit"-claim moet matchen met
  wat beta.5  shippt (cross-check desktop-repo app_registry — read-only).

**Acceptatie:** elke app in de registry is op de site terug te vinden met correcte status;
geen "beschikbaar"-claim zonder bewijs in de build.

## WP-WEB-06 — SEO & vindbaarheid (P2)

**Doel:** beter vindbaar voor "mathematics teaching software", "math teacher tools",
"interactive whiteboard math lessons" etc.

- JSON-LD `SoftwareApplication` + `WebSite` structured data (naam, OS=Windows, price=0,
  applicationCategory=EducationalApplication).
- OG-compleetheid: `og:image:width/height/alt`, `og:locale`, `twitter:image`, `twitter:title/description`.
- `sitemap.xml`: `lastmod` per pagina bijwerken op echte wijzigingsdata; `<changefreq>` optioneel.
- `robots.txt`: optioneel `Host`/sitemap-verwijzing behouden; controlled crawl OK.
- Title/description-review per pagina op zoekintentie (educator, international, English).
- Eventueel `humans.txt` of `security.txt` (klein, gratis).

**Acceptatie:** Google Rich Results Test(valid JSON-LD), sitemap schoon,
alle pagina's unieke title+description.

## WP-WEB-07 — Visuele QA & mobile (P2/P3)

**Doel:** responsive bewijzen, kleine defecten fixen.

- Multi-viewport screenshots: 1920×1080, 1366×768, tablet (768px), mobile (375px) —
  per kernpagina (index, product, download).
- Footer-linkduplicatie op download.html fixen.
- Touch-targets ≥44px op mobile nav controleren.
- `prefers-reduced-motion` visueel verifiëren.
- Lightbox keyboard-toegankelijkheid (Esc werkt al — verifiëren).

**Acceptatie:** geen clipping/overflow op 375px; screenshots als bewijs in docs/website/shots/.

## WP-WEB-08 — Preview→Productie & lanceringschecklist (gate)

**Doel:** bewuste, gecontroleerde publicatie van de volwassene site.

- Owner-besluit: merge `preview/next-01` → `main` (of nieuwe release-branch).
- Cloudflare Pages production deploy alleen met expliciete toestemming.
- Launch-checklist: SSL, sitemap submissie via Google Search Console (free),
  OG-image social test (Twitter/LinkedIn card validator), 404-test, downloads her-tested
  ná eventuele versie-bump.
- Bekend issue loggen: character set van accenten in URLs (niet van toepassing —alles ASCII).

**Acceptatie:** owner sign-off + productiesite identiek aan preview + Search Console
ingediend + OG-preview correct in socials.

## WP-WEB-09+ — Internationale groei (toekomst, free-tier)

- **i18n-readiness:** content hoje Engels; als NL-versie gewenst → `nl/` subdirectory +
  `hreflang` (NL is immers een van de app-talen). Pas als traffic dat rechtvaardigt.
- **Contentmarketing:** educator-testimonials (alleen echte), lesideeën-blog of
  " classroom-ready math activities"-pagina — organisch SEO.
- **Community:** GitHub Discussions activeren (free) i.p.v. alleen issues;
  optioneel newsletter viaButtondown/Beehiiv free-tier (alleen met owner-akkoord).
- **Analytics:** cloudflare Web Analytics (free, privacy-vriendelijk, geen cookies) —
  Privacy-pagina dan bijwerken. Pas na owner-akkoord.
- **Downloaden:** GitHub Releases blijft canonical; optioneel later eigen
  downloads-pagina met checksum-verificatie-tool (client-side JS, free).

## Niet-doen (grenzen)

- Geen betaalde SEO-tools, domeinen, API's of hosting-upgrades.
- Geen fabricated testimonials, user counts of partnerships.
- Geen changes in desktop-repo vanuit website-WPs.
- Geen productie-deploy zonder owner-toestemming per WP.
