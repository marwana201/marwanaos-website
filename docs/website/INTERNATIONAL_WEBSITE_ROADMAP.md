# INTERNATIONAL WEBSITE ROADMAP — MarwanaOS (v2, 2026-12-12)

Afgeleid van WP-WEBSITE-PREVIEW-01 v2. Huidige state: `preview/next-01` @
`bc256c8`; productie @ `bef2d98` (WP-WEB-11 live). Alle WPs blijven in de
website-repo, free-tier (Cloudflare Pages + GitHub Releases), geen
betaalde diensten.

## Statusoverzicht

| WP | Status | Resultaat |
|---|---|---|
| WP-WEB-05 Productdekking | ✅ Done | Status-taxonomie Available/In-development/Planned op site |
| WP-WEB-06 SEO | ✅ Done | titles/descriptions/canonical/OG/twitter/JSON-LD/sitemap/robots |
| WP-WEB-07 Visuele QA | ✅ Done | breakpoints + touch targets + lightbox keyboard |
| WP-WEB-08 Release-check | ✅ Done (deels) | merge gates permis; Search Console nog owner-actie |
| WP-WEB-09 Polish | ✅ Done | community-navbar, CLS, minor fixes |
| WP-WEB-10 SEO discoverability | ✅ Done | JSON-LD @graph, og:locale, twitter:image, lastmod |
| WP-WEB-11 Community-hub | ✅ Done + LIVE | 19 kaarten, honest status, productie `bef2d98` |
| WP-WEB-12 i18n-architectuur | ✅ Done (uncommitted) | `assets/i18n/` + `tools/check_i18n.py`; 11 PASS/1 WARN |
| WP-WEB-12A Screenshot-inventaris | ✅ Done | 84 PNG's; shortlist 16 EN + 10 NL |
| WP-WEB-12B Architecture closure | ⏳ Bijna | architecture-doc geschreven; FINAL_REPORT + RETAKE_REQUEST open |
| WP-WEB-13 Locale trees | ⬜ Volgende | EN+NL HTML, `_redirects`, hreflang, strict-gate |
| WP-WEB-14 Screenshot-integratie | ⬜ | shortlisted assets naar `assets/images/products/` |

---

## WP-WEB-13 — Locale trees & content (volgende)

**Doel:** echte tweetalige site EN+NL.

- `en/` + `nl/` directories met de 7 pagina's (start: kopieën van
  root-pagina's, daarna content-vertaling).
- `pages.*`-secties in `en.json`/`nl.json` vullen (titles, meta,
  secties) — grootste workstream.
- `_redirects`: `GET / /en/ 301` (backwards compat overwogen).
- Per-pagina: `<html lang>`, self-canonical, hreflang en+nl+x-default,
  eigen OG/JSON-LD, `data-i18n` chrome-attrs.
- Sitemap met hreflang-alternates; robots ongewijzigd.
- Screenshots: WP-12A-shortlist integreren
  (`assets/images/products/{app}/{en,nl}/`), WebP/JPEG ≤200KB,
  tweetalige alt-teksten in catalogs.
- `check_i18n.py --strict` als release gate.
- Retake-handoff: `WP_WEB_12B_DESKTOP_RETAKE_REQUEST.md` nog op te
  leveren — calendar-EN, post-fix titelbalken, gevulde Connected.

**Acceptatie:** `--strict` 0 FAIL; elke route heeft EN+NL;
geen dode switcher-links; visuele QC op beide talen.

## WP-WEB-14 — Owner-acties &/community-groei

- Search Console-verificatie + sitemap-submit (free, owner).
- GitHub Discussions inschakelen (1 checkbox).
- Optioneel Cloudflare Web Analytics (free, privacy-vriendelijk) —
  alleen met owner-akkoord + privacy-pagina-update.
- Eventueel Nederlandstalige outreach via.teacher communities (organisch).

## Niet-doen (grenzen)

- Geen betaalde SEO/domeinen/API's/hosting.
- Geen fabricated testimonials, user counts of partnerships.
- Geen desktop-repo-wijzigingen vanuit website-WPs.
- Geen productie-deploy zonder owner-toestemming per WP.
- `functions/` volledig buiten scope.
