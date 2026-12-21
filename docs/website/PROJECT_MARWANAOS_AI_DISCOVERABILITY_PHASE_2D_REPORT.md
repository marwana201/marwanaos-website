# PROJECT MARWANAOS — AI DISCOVERABILITY
## Fase 2D: Discovery & Indexing Preparation — Eindrapport

**Datum:** 2026-12-21
**Status:** Read-only audit + voorbereiding. Geen IndexNow-POST, geen GitHub-wijzigingen, geen deploys.
**Productie:** https://marwanaos-website.pages.dev/ (commit `28de5a2` live)

---

## 1. Executive summary

De website is technisch **volledig gereed** voor de eerste IndexNow-verzending: configuratie correct, sleutel live geverifieerd, tooling getest, en alle 38 sitemap-URL's live gecontroleerd (HTTP 200 + self-canonical). De GitHub About-sectie van `marwana201/MarwanaOS` is daarentegen **nog inadequaat**: de repository-description bevat licentietekst in plaats van een productbeschrijving, `homepage` is `null`, en `topics` is leeg — een concrete, enkel nog toe te passen verbetering.

De AI Discoverability is daarmee **inhoudelijk vrijwel afgerond**. Wat resteert is externe, grotendeels owner-afhankelijke actie (IndexNow-run, GitHub About, monitoring) plus P3-strategische items (custom domain, llms.txt, directories). Echte AI-aanbevelingszichtbaarheid is **niet aantoonbaar** en zal pas na indexering en tijd meetbaar worden.

---

## 2. IndexNow-configuratie en verificatie

### 2.1 Componenten

| Component | Locatie | Status |
|---|---|---|
| Verzendscript | `tools/indexnow_submit.py` (~200 regels) | ✅ aanwezig, code-reviewed in eerdere fases |
| API-endpoint | `https://api.indexnow.org/indexnow` (officiële IndexNow-API) | ✅ correct |
| Verificatiesleutel | `1502d00e836846a49aba06b35ebb77cc.txt` (repo-root) | ✅ bestandsnaam = 32-hex sleutel, bestandsinhoud identiek |
| Sleutel live | `GET /1502d00e836846a49aba06b35ebb77cc.txt` | ✅ HTTP 200 op productie |
| URL-beleid | Script serveert alleen sitemap-URL's; filtert redirects, root-legacy, foreign hosts | ✅ afgedwongen in code |

### 2.2 Eerdere verzendpogingen

**Geen enkele IndexNow-POST is aantoonbaar verstuurd.** Bewijs:
- `docs/website/PROJECT_ECLIPSE_COMBINED_RELEASE_READINESS.md`: "IndexNow has **not** been actually submitted" + condition "First real IndexNow run only after key-file 200 on production domain".
- `docs/website/PROJECT_ECLIPSE_BING_BRAND_VISIBILITY_AUDIT.md`: "IndexNow eerste run — …vereist aparte owner-autorisatie".
- Geen submitielogs, geen POST-artefacten in repo of docs.

### 2.3 Payload-structuur (uit script, correct volgens IndexNow-spec)

```json
{"host": "marwanaos-website.pages.dev",
 "key": "<32-hex>",
 "keyLocation": "https://marwanaos-website.pages.dev/1502d00e836846a49aba06b35ebb77cc.txt",
 "urlList": ["..."]}
```

HTTP 200/202 = succes. Script exit-code 0/1 correct.

---

## 3. Definitieve URL-selectie

### 3.1 Methode

Alle 38 `<loc>`-URL's uit `sitemap.xml` zijn live geverifieerd: HTTP-status, canonical-tag (self-referencing vereist), en Ausschluss van redirects/404's. **Resultaat: 38/38 OK, 0 uitgesloten.**

### 3.2 Overzicht (gegroepeerd)

| Groep | URL's | Aantal |
|---|---|---|
| Homepage's | `/en/`, `/nl/` | 2 |
| Productpagina's | `/en|nl/product`, `/educators`, `/community`, `/download`, `/getting-started`, `/privacy`, `/roadmap` | 14 |
| Learn-gidsen | `/en|nl/learn/` + `/start`, `/whiteboard-basics`, `/visualizations` | 8 |
| Lescategorieën | `/en|nl/lessons/` | 2 |
| Lesonderwerpen | 6 onderwerpen × EN+NL | 12 |
| **Totaal** | | **38** |

Volledige canonieke URL-lijst: identiek aan sitemap-volgorde (EN-pagina → NL-pendant voor elk內容stype). Geen root-legacy URL's (`/product.html` e.d. → 301, correct uitgesloten), geen preview-URL's, geen duplicaten.

### 3.3 Definitief voorstel

**Alle 38 URL's in één IndexNow-POST indienen** (IndexNow limiet: 10.000 URL's/POST — ruimsufficient). Dit is een eerste run; alle canonieke pagina's zijn "changed" in de zin van首次 indexeringsnotificatie. Volledige dekking in één keer is.effectiever dan gefaseerd, omdat Bing/YYandex/etc. per POST de urlList verwerken.

Voorgestelde commando's (eerst dry-run ter controle):

```bash
python tools/indexnow_submit.py --urls \
  "https://marwanaos-website.pages.dev/en/" \
  "https://marwanaos-website.pages.dev/nl/" \
  ... (alle 38) ... --dry-run

python tools/indexnow_submit.py --urls \
  "https://marwanaos-website.pages.dev/en/" \
  "https://marwanaos-website.pages.dev/nl/" \
  ... (alle 38) ...
```

Alternatief voor toekomstige releases: `--changed-since origin/main~1` (script mapt gewijzigde `.html` automatisch naar canonieke sitemap-URL's).

**Status:** GO-clair voor indiening, mits owner de POST autoriseert.

---

## 4. Voorstel GitHub About — `marwana201/MarwanaOS`

### 4.1 Huidige staat (live geverifieerd via GitHub API, read-only)

| Veld | Huidig | Beoordeling |
|---|---|---|
| `description` | "MarwanaOS is proprietary software. The software may be used only by authorized users…" (licentietekst) | ❌ Onbruikbaar voor discovery — beschrijft licentie, niet product |
| `homepage` | `null` | ❌ Mist link naar officiële website |
| `topics` | `[]` | ❌ Leeg |
| `visibility` | public | ✅ |
| `default_branch` | `main` | ✅ |

### 4.2 Voorgestelde configuratie

**Description** (GitHub-veld, max ~350 tekens):

```
MarwanaOS is Windows software for mathematics education: interactive whiteboard, math studio, lesson planner and classroom tools for teachers and students. Local-first. Stable release: v1.0.0.
```

**Homepage:** `https://marwanaos-website.pages.dev/`

**Topics** (relevant, geen irrelevante zoekwoorden):

```
mathematics, education, mathematics-education, teaching, whiteboard,
lesson-planner, stem, windows, desktop-application
```

### 4.3 Onderbouwing

- "Windows software for mathematics education" — identiek aan README-intro (Phase 2A, live geverifieerd).
- Feature-lijst (whiteboard, math studio, lesson planner, classroom tools) — alle bestaand in release 1.0.0, geen verzonnen claims.
- "Local-first" — bevestigd in RELEASE_NOTES.
- "Stable release: v1.0.0" — consistent met README/website; geen Beta-claim op repo-niveau (MarwanAI-Beta blijft pagespecifiek).
- Topics concentreren op productcategorie + platform; geen generieke buzzwords.

**Status:** Voorbereid, niet toegepast. Vereist owner-dashboard of expliciete API-autorisatie.

---

## 5. Integrale AI Discoverability-audit (eindcontrole)

### 5.1 Technische toegankelijkheid — PASS

| Controle | Resultaat |
|---|---|
| `robots.txt` | `User-agent: * / Allow: /` + sitemap-verwijzing; geen AI-crawler-blokkades |
| AI/search crawlers (live, 2026-12-21) | OAI-SearchBot, GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Googlebot, bingbot → **allemaal HTTP 200, identieke 22.896-byte content** — geen botfilter/challenge |
| Sitemap | 38 URL's, **38/38 live: HTTP 200 + self-canonical** |
| Canonicals | correct per pagina (NL↔EN gescheiden, geen cross-language duplicaten) |
| Redirects | root-legacy `.html` → 301 naar canonieke routes; `/` → `/en/` |
| HTTP-statussen | alle sitemap-URL's 200; geen 404 in sitemap |

### 5.2 Structured data — PASS

| Type | Verspreiding | Status |
|---|---|---|
| Organization | homepage EN+NL+root | ✅ sameAs→GitHub (2 repos), logo, description per taal, 1 entity/pagina |
| WebSite | homepage EN+NL | ✅ inLanguage correct |
| SoftwareApplication | product/download-pagina's | ✅ Windows 10/11, EducationalApplication |
| BreadcrumbList | alle content-pagina's | ✅ EN leaf-items gecorrigeerd naar `/en/*` (Fase 2C) |
| FAQPage | download-pagina's | ✅ |
| LearningResource | 18 pagina's (12 lessen + 6 learn-gidsen) | ✅ Fase 2C; educationalLevel alleen waar pagina's het expliciet dragend maken |

Totaal: 64 JSON-LD-blokken, 64/64 syntactisch valide (live geparsed).

### 5.3 Identiteit — PASS (met 1 open extern punt)

- Website↔GitHub nu **bidirectioneel**: README/INSTALL → website (live), website `sameAs` → repo's.
- Productnaam consistent: "MarwanaOS" overal; geen "PROJECT ECLIPSE" als public branding.
- Versieconsistent: "1.0.0 (Stable)" op README + website + About-voorstel.
- **Open:** GitHub About_description/homepage/topics (zie §4) — owner-actie.
- **Open:** entity-collision met ongerelateerde "MarwanaOS"-projecten (Linux gaming-OS, SourceForge 2014) blijft extern orgaanisch probleem; sameAs helpt,Lost op termijn alleen via autoriteit.

### 5.4 Inhoud — PASS

- NL/EN-pariteit: consistent (i18n-check 49/49 PASS, herbevestigd).
- Statuslabels: MarwanaOS = Stable; **MarwanAI = Beta/Bèta** correct op product+roadmap.
- Geen verzonnen features; "local-first", "portable", "Windows 10/11 x64" alle onderbouwd.
- Lescontent: echte lesstructuur (recognize-explain-calculate e.d.), geen placeholder.

### 5.5 AI Discoverability — EERLIJK BEELD

| Laag | Status |
|---|---|
| Crawlbaarheid | ✅ volledig open voor alle relevante crawlers |
| Indexering | ⚠️ owner-gerapporteerd verbed.Volidated (GSC/Bing dashboards niet toegankelijk); brand-SERP-zichtbaarheid nog afwezig |
| Entity-begrip | ✅ structureel verbeterd (sameAs, consistente naming, LR-schema) — effect op AI-antwoorden **niet meetbaar** zonder index + tijd |
| Aanbevelingszichtbaarheid | ❌ **geen bewijs** dat AI-assistenten MarwanaOS aanbevelen;.claim niet 做出 |

**Belangrijke nuance:** AI-antwoorden komen almost uitsluitend uit zoekindexen. Zolang Google/Bing de pagina's niet (bevestigbaar) indexeer en rangschikken, is elke structured-data-verbetering een *noodzakelijke maar niet voldoende* voorwaarde. De bottleneck is nu **externe autoriteit en tijd**, niet technique.

---

## 6. Resterende aandachtspunten

### Opgelost (afgerond)
- Crawl-toegang, robots/sitemap, canonicals, redirects
- Organization+WebSite+SoftwareApplication+FAQPage+BreadcrumbList schema
- LearningResource op 18 educatieve pagina's
- EN breadcrumb-canonicalisatie
- GitHub README/INSTALL identiteitscorrectie (`eda1606`, live)
- i18n-consistentie, Beta-labels, content-pariteit

### Open — owner-afhankelijk (P1)
1. **IndexNow eerste run** — alles klaar; alleen POST-autorisatie nodig.
2. **GitHub About** — description/homepage/topics voorstel in §4.
3. **GSC/Bing monitoring** — index-statusPeriodiek controleren (dashboard-only).

### Open — strategisch (P2/P3)
4. **Custom domain** — `pages.dev` is functioneel maar suboptimaal voor merkautoriteit (P3, kostendoor).
5. **llms.txt** — ge unconventional但 wordt door sommige AI-crawlers gecheckt; laag effort, lage prioridad.
6. **Externe directories/listings** — organic büyüme, geen Nepverwijzingen.
7. **Entity-collision monitoring** — „MarwanaOS"-zoekopdrachten periodiek checken of managed expectations.

### Niet verifieerbaar (eerlijk)
- Google/Bing dashboard-indexstatussen (owner-only).
- Of AI-assistenten MarwanaOS daadwerkelijk citeren (alleen observeerbaar na indexering + tijd).

---

## 7. Exacte vervolgstappen

| # | Actie | Actor | Status |
|---|---|---|---|
| 1 | IndexNow POST met 38 URL's (eerst `--dry-run`) | Devin, op GO | ⏳ wacht op autorisatie |
| 2 | GitHub About: description + homepage + topics invullen | Owner (dashboard) of Devin met API-GO | ⏳ voorstel klaar |
| 3 | 48u na IndexNow: Bing WMT URL-inspection + GSC coverage check | Owner | ⏳ na stap 1 |
| 4 | Periodieke brand-query monitoring (maandelijks) | Owner/Devin | 🔄 doorlopend |
| 5 | (Optioneel) custom domain, llms.txt, directories | Owner-beslissing | 📋 P3 |

---

## 8. Eindoordeel

**MarwanaOS is technisch 100% klaar voor de eerste IndexNow-verzending.** Configuratie, sleutel, tooling en URL-selectie zijn geverifieerd; er is geen technische belemmering.

**AI Discoverability kan als "technisch afgerond" worden beschouwd**, met de expliciete kanttekening dat:
- de workelijke impact afhangt van indexering (externe dashboards, owner-te verifiëren),
- AI-citatie nooit kan worden beloofd of afgedwongen — alleen gestimuleerd via autoriteit, consistentie en tijd,
- twee owner-acties (IndexNow-POST, GitHub About) de resterende "quick wins" zijn.

Na stap 1+2 is het project binnen de huidige scope **compleet**; verdere winst vereist organische autoriteitsopbouw (P3, lange termijn).

---

## 9. IndexNow eerste verzending — UITGEVOERD (2026-12-21)

Op expliciete owner-autorisatie is de eerste IndexNow-POST uitgevoerd via `tools/indexnow_submit.py` naar `https://api.indexnow.org/indexnow`.

| Item | Waarde |
|---|---|
| Datum/tijd | 2026-12-21 (na GitHub About-update) |
| Endpoint | `https://api.indexnow.org/indexnow` |
| Aantal URL's | **26** (uitsluitend door Fase 2C gewijzigde canonieke pagina's) |
| HTTP-status | **202 Accepted** |
| Response | Verzoek ontvangen; IndexNow-verificatie kan nog plaatsvinden |
| Pogingen | exact één POST, geen retry |

### Selectie-motivatie

Van de 38 gevalideerde sitemap-URL's zijn er 26 aangemerkt als "aantoonbaar gewijzigd" door commit `28de5a2` (Fase 2C): 2 homepages (Organization-schema), 6 EN-pagina's (breadcrumb-correcties), 6 learn-gidsen + 12 lessen (LearningResource-schema). De 12 onaangeroerde sitemap-URL's (o.a. `/en|nl/learn/`, `/en|nl/lessons/` index-pagina's, NL-pendanten van de breadcrumb-gecorrigeerde pagina's, `/en|nl/roadmap`, `/en|nl/privacy` NL, `/en|nl/educators`, `/en|nl/community`, `/en|nl/download`, `/en|nl/getting-started` NL) bleven ongewijzigd en zijn uitgesloten.

### Verstuurbde URL-lijst (26)

```
https://marwanaos-website.pages.dev/en/
https://marwanaos-website.pages.dev/en/community
https://marwanaos-website.pages.dev/en/download
https://marwanaos-website.pages.dev/en/educators
https://marwanaos-website.pages.dev/en/getting-started
https://marwanaos-website.pages.dev/en/learn/start
https://marwanaos-website.pages.dev/en/learn/visualizations
https://marwanaos-website.pages.dev/en/learn/whiteboard-basics
https://marwanaos-website.pages.dev/en/lessons/angles-geometric-reasoning
https://marwanaos-website.pages.dev/en/lessons/exploring-data
https://marwanaos-website.pages.dev/en/lessons/functions-and-graphs
https://marwanaos-website.pages.dev/en/lessons/linear-relationships
https://marwanaos-website.pages.dev/en/lessons/pythagorean-theorem
https://marwanaos-website.pages.dev/en/lessons/solving-linear-equations
https://marwanaos-website.pages.dev/en/privacy
https://marwanaos-website.pages.dev/en/product
https://marwanaos-website.pages.dev/nl/
https://marwanaos-website.pages.dev/nl/learn/start
https://marwanaos-website.pages.dev/nl/learn/visualizations
https://marwanaos-website.pages.dev/nl/learn/whiteboard-basics
https://marwanaos-website.pages.dev/nl/lessons/data-ontdekken
https://marwanaos-website.pages.dev/nl/lessons/functies-en-grafieken
https://marwanaos-website.pages.dev/nl/lessons/hoeken-en-meetkundige-redeneren
https://marwanaos-website.pages.dev/nl/lessons/lineaire-verbanden
https://marwanaos-website.pages.dev/nl/lessons/lineaire-vergelijkingen-oplossen
https://marwanaos-website.pages.dev/nl/lessons/stelling-van-pythagoras
```

### Resultaat

HTTP 202 = IndexNow heeft de batch **geaccepteerd**. Dit is **geen** indexeringsgarantie — engines beslissen zelf of/wanneer ze crawlen en indexeren. Verificatie van opname kan later via Bing WMT URL Inspection of Google's index-status.

### GitHub About — aangevuld (2026-12-21, zelfde dag)

Op owner-opdracht is de About-metadata van `marwana201/MarwanaOS` bijgewerkt en publiek geverifieerd:

- **description:** "MarwanaOS is Windows software for mathematics education: interactive whiteboard, math studio, lesson planner and classroom tools for teachers and students. Local-first. Stable release: v1.0.0."
- **homepage:** `https://marwanaos-website.pages.dev/`
- **topics (9):** mathematics, education, mathematics-education, teaching, whiteboard, lesson-planner, stem, windows, desktop-application

---

*Einde rapport — Fase 2D + IndexNow first run + GitHub About. Geen commits, pushes, deploys of desktoprepo-wijzigingen.*
