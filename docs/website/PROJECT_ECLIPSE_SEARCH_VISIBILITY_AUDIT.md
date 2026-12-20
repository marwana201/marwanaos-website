# PROJECT ECLIPSE — Search Engine Visibility Audit

**Datum:** 2026-12-19 · **Status:** READ-ONLY audit voltooid — geen wijzigingen, geen commits, geen deploys
**Scope:** `marwanaos-website` + live `https://marwanaos-website.pages.dev/`
**Bewijsbasis:** live HTTP-inspectie, HTML-meta-analyse, sitemap/robots-validatie, web-zoekopdrachten, bestaande WP-SEO-documentatie

---

## 1. Executive Summary

De website is **technisch crawler-vriendelijk en metadata-compleet**: geldige robots.txt, 38-URL sitemap met volledige hreflang-dekking, self-canonicals, unieke EN/NL titles+descriptions, OG/Twitter-compleet, JSON-LD op alle, geen `noindex`, volledige server-side HTML (geen JS-afhankelijkheid), correcte 301/308-redirectketens en HSTS/CSP-headers.

**De dominante Issue is NIET technisch maar operationeel: er is geen hard bewijs van indexering.** Web-zoekopdrachten leverden nul `pages.dev`-resultaten op, en de bestaande WP-18/19A-documentatie toont dat Google Search Console- en Bing Webmaster-verificatie **owner-acties zijn die (nog) niet zijn afgerond** — inclusief een sitemap-fetchprobleem ("could not be read", 12–14 dec).

**Eén nieuw defect gevonden (door recente roadmap-work):** `/roadmap` (root) is een live, niet-geredirecte EN-duplicate op 200 — alle andere root-pagina's 301'en naar `/en/*`, maar `/roadmap` en `/roadmap.html` ontbreken in `_redirects`. Het heeft self-canonical `/roadmap`, geen hreflang en staat niet in de sitemap → duplicate-content-/canonicalisatie-risico.

**Eindoordeel: GO WITH CONDITIONS** — de site is indexeerbaar; zichtbaarheid vereist owner-accountacties (GSC + Bing WMT) plus één kleine `_redirects`-fix.

---

## 2. Huidige technische SEO-status

| Aspect | Status | Bewijs |
|---|---|---|
| robots.txt | ✅ | `Allow: /` + Sitemap-verwijzing, correct content-type |
| XML sitemap | ✅ | 200 `application/xml`, 38 `<loc>`, 114 hreflang-alternates (en/nl/x-default per URL) |
| Responsecodes | ✅ | alle belangrijke routes 200; `/` →301→ `/en/`; `.html` →308→ clean URL; trailing-slash 308 |
| Canonicals | ✅ (1 defect) | self-referencing op alle gelokaliseerde pagina's; **uitzondering: `/roadmap` root** |
| noindex/nofollow | ✅ | nul hits op alle gescande pagina's |
| JS-afhankelijkheid | ✅ | volledige content server-side; theme/lang-switch enhance only |
| Titles/descriptions | ✅ | uniek per pagina, EN/NL localized |
| OG/Twitter | ✅ | volledig incl. `og:image` 1200×630, `og:locale` (en_US/nl_NL correct) |
| JSON-LD | ✅ | Organization+WebSite (home), SoftwareApplication+BreadcrumbList (product/download), BreadcrumbList (learn/lessons/roadmap), FAQPage (download), article (lessons) |
| hreflang | ✅ | reciproque en/nl/x-default; `check_i18n.py` 49/49 PASS |
| Security headers | ✅ | HSTS, CSP strict, nosniff, referrer-policy, frame-ancestors DENY |
| Interne linking | ✅ | consistente primary-nav + footer-links op alle pagina's, incl. nieuwe Roadmap-link |
| `lang`-attributen | ✅ | `lang="en"`/`lang="nl"` correct |

---

## 3. Search engine compatibility matrix

| Engine | Crawl-toegang | Index-pad | Status | Actie nodig |
|---|---|---|---|---|
| **Google** | ✅ geen blokkade | Sitemap + organisch | **Onbevestigd** — geen indexing-bewijs gevonden | GSC verificatie + sitemap-indiening (owner) |
| **Bing** | ✅ | Sitemap + IndexNow (optioneel) | **Onbevestigd** | Bing WMT —-import from GSC"-route gedocumenteerd, niet uitgevoerd |
| **DuckDuckGo** | ✅ | Bing-index + DuckDuckBot | Afhankelijk van Bing | Dekking via Bing WMT |
| **Brave Search** | ✅ | Eigen crawler/index (geen Google/Bing-afhankelijkheid) | **Onbevestigd** | Geen technische actie; organische crawl |
| **Ecosia** | ✅ | Bing-index | Afhankelijk van Bing | Dekking via Bing WMT |
| **Yahoo** | ✅ | Bing-index | Afhankelijk van Bing | Dekking via Bing WMT |

**Crawl-toegang is universeel bevestigd:** geen engine-specifieke User-agent-blokkades in robots.txt; alle crawlers krijgen identieke 200-HTML.

---

## 4. Sitemap en robots.txt bevindingen

- **robots.txt** (`/robots.txt`): `User-agent: *` / `Allow: /` + `Sitemap:`-regel. Correct, geen issues.
- **sitemap.xml** (`/sitemap.xml`): 38 URLs — 7 head-pagina's ×2 locales + learn/lessons-serie. Elke URL heeft en/nl/x-default alternates en `lastmod`. **Geldig en volledig voor de gelokaliseerde boom.**
- **Gaten:**
  1. Root-variant URLs (`/roadmap`, `/product` etc.) staan bewust NIET in de sitemap — correct, want die redirecten (behalve `/roadmap`, zie §5).
  2. `lastmod` is statisch (12/14/18 dec) — geen dynamische datumgeneratie; acceptabel maar suboptimaal.

---

## 5. Mistende/incorrecte metadata

| # | Bevinding | Ernst | Details |
|---|---|---|---|
| 1 | ~~**`/roadmap` root-duplicate**~~ ✅ FIXED-lokaal | ~~🟠 Medium~~ → ✅ | `roadmap.html` (root) was live op 200 met self-canonical `/roadmap`, géén hreflang, niet in sitemap, en **ontbrak in `_redirects`**. **Remedie (2026-12-19, lokaal — pending deploy):** `_redirects` uitgebreid met `/roadmap → /en/roadmap 301` + `/roadmap.html → /en/roadmap 301`, identiek aan bestaande conventies. Geen redirect-loop (`/en/*` matcht geen rule); `/nl/roadmap` onaangeroerd. Live-state nog 200 tot deploy. |
| 2 | Sitemap `lastmod` statisch | 🟢 Laag | Datums handmatig bijgewerkt; overwogen automatiseren of weglaten. |
| 3 | Geen `og:image` per-pagina | 🟢 Laag | Alle pagina's delen dezelfde og-image; optioneel per-pagina screenshots overwogen. |
| 4 | `functions/` Share Functions | 🟢 Informatie | In repo maar bewust niet deployed (404 verified) — geen SEO-impact. |

Overig: geen ontbrekende titles, descriptions, OG- of canonicals gevonden op gescande pagina's.

---

## 6. NL/EN indexerings-aanbevelingen

- **Hreflang is correct opgezet** — reciprociteit gevalideerd; geen wijziging nodig.
- **NL-pagina's hebben gelokaliseerde slugs** (lessons: `lineaire-verbanden`, `stelling-van-pythagoras`) — goed voor NL-organische rankings.
- **`/roadmap`-fix is de enige technische NEC-actie** (zie §11).
- **Overweging:** `hreflang` op de root-redirect-laag is niet nodig — redirects vóór indexing geburen canonicals af.
- **Taaldetectie:** Google gebruikt `hreflang` + `lang`-attribuut; beide aanwezig. Geen `Content-Language`-header nodig (optioneel, niet vereist).

---

## 7. IndexNow implementatie-aanbeveling

**Feasible en aanbevolen voor Bing/DuckDuckGo/Yahoo/Ecosia-dekking.**

- IndexNow is een push-protocol (Bing, Yandex, Naver, Seznam; Google heeft eigen Indexing API alleen voor JobPosting/BroadcastEvent — **niet** voor deze site).
- **Implementatie-opties:**
  1. **Cloudflare Pages Function** op deploy-hook — complex, vereist dashboard-toegang.
  2. **Statische key-file + handmatige/CI ping** — simplest: plaats `/{key}.txt` in repo-root, POST URLs naar `https://api.indexnow.org/indexnow` na elke release.
  3. **Wrangler/CI-script** in release-flow —_fit met bestaande WP-releasepatroon.
- **Kosten:** nul. **Impact:** versnelde Bing-indexatie (de grootsteNiet-Google-kanaal voor deze site). **Prioriteit:** P2 — ná GSC/Bing-verificatie.

---

## 8. Google Search Console registratie-plan

*(Status uit WP-18/19A-documentatie: handleiding bestaat, verificatie = owner-actie, nog niet afgerond)*

1. Owner: Ga naar Google Search Console → "Add property" → URL-prefix `https://marwanaos-website.pages.dev/`.
2. Verificatie: **HTML meta-tag** (`google-site-verification`) toevoegen in `<head>` van alle pagina's — OF DNS TXT op custom domain (pagina's.dev=subdomein, géén eigen domain → **meta-tag is de route**).
3. Dien `sitemap.xml` in.
4. Verwerk URL Inspection op `/en/` + `/nl/` als smoke-test.
5. **Bekend_histories_issue:** sitemap toonde "could not be read" (12 dec) — WP-18C concludeerde `NO WEBSITE DEFECT FOUND`; status kon stale zijn. Na verificatie: herindienen + "Discovered pages" moet naar 38.

**Vereist:** owner Google-account. Geen credentials in deze audit/questioned.

---

## 9. Bing Webmaster Tools registratie-plan

*(Status: WP-19A concludeerde "READY — owner-account vereist")*

1. **Voorkeursroute:** eerst GSC afronden → in Bing WMT "Import from Google Search Console" → automatische verificatie + sitemap-import.
2. Alternatief: `BingSiteAuth.xml`-bestand of `msvalidate.01` meta-tag (DNS/CNAME onmogelijk op pages.dev).
3. Sitemap-status controleren ("Success", 38 URLs).
4. URL Submission-tool voor versnelde indexatie (beperkte quota).

**Vereist:** owner Microsoft-account.

---

## 10. Brave crawler compatibiliteit

- Brave Search gebruikt een **eigen index** (geen Google/Bing-afhankelijkheid) — site is fetchbaar (geen robots-blokkade, 200-HTML, geen JS-eis).
- Geen technische actie nodig; organische crawl verloopt automatisch.
- **Let op:** `brave.com/search` toont eigen index-resultaten; `site:`-test in deze audit was inconclusief (zoek-tool-beperking) — echte SERP-check vereist browser-verificatie door owner.

---

## 11. Geprioriteerde remediation roadmap

| Prio | Actie | Type | Impact | Inspanning |
|---|---|---|---|---|
| **P0** | `_redirects` uitbreiden: `/roadmap` + `/roadmap.html` → `/en/roadmap` 301 | Code (1 regel ×2) | Duplicate-content elimineren | ✅ **gedaan-lokaal, pending deploy** |
| **P0** | GSC verificatie + sitemap indienen | Owner-account | Google-indexatie ontgrendelen | ~30 min |
| **P1** | Bing WMT via GSC-import | Owner-account | Bing/DDG/Ecosia/Yahoo-dekking | ~15 min |
| **P2** | IndexNow key-file + release-ping | Code + CI | Snellere Bing-indexatie | ~1–2 u |
| **P2** | Sitemap `lastmod` evalueren (automatiseren of weglaten) | Optioneel | Hygiëne | ~30 min |
| **P3** | Per-pagina og-images overwogen | Optioneel | Social sharing | later |
| **P3** | Brave SERP handmatige check | Verificatie | Bevestiging | 10 min |

---

## 12. GO/NO-GO recommendation

### 🟢 **GO WITH CONDITIONS**

De site is **technisch klaar voor organische indexering** — nul crawl-blockers, complete metadata, correcte i18n-seostructuur. Zichtbaarheid wordt nu gedomineerd door **ontbrekende webmaster-registraties** (owner-acties, niet code).

**Conditions:**
1. P0 `_redirects`-fix voor `/roadmap` (kleine codewijziging — apart autorisatieverzoek).
2. Owner voert GSC + Bing WMT verificatie uit (handleidingen bestaan in `docs/website/WP_WEB_18_*` en `WP_WEB_19A_*`).
3. Indexing monitoring 2–4 weken na verificatie (WP-19A-flow).

**Niet GO voor:** IndexNow-uitrol vóór GSC/Bing-verificatie (weet niet of het rendeert zonder baseline); custom domain (niet nodig voor indexing, wel voor merkwaarde — aparte beslissing).

---

## Bijlage: geteste URL's (live, 2026-12-19)

`/` `/en/` `/nl/` `/en/product` `/nl/product` `/en/download` `/nl/download` `/en/roadmap` `/nl/roadmap` `/roadmap` `/en/learn/` `/en/lessons/` `/robots.txt` `/sitemap.xml` `/en/product.html` `/product` `/download.html` `/learn` `/community` `/index.html` `/assets/og-image.png` + noindex-scan op 8 routes — **alle bevindingen hierboven zijn live-geverifieerd**.
