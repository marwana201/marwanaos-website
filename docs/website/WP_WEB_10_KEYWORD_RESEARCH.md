# WP-WEB-10 — KEYWORD & SEARCH-INTENT RESEARCH

**Datum:** 2026-12-12 · **Methode:** gratis websearch-concurrentieanalyse.
**Eerlijke disclaimer:** er zijn **geen** zoekvolumes, CPC's of keyword-difficulty
scores beschikbaar zonder betaalde tools (Ahrefs/Semrush e.d.). Alles hieronder
is intentie- en content-gebaseerd, niet op verzonnen metrics.

## Concurrentie-context (wat we online aantroffen)

De SERP voor "math teaching software / digital math whiteboard" wordt gedomineerd
door:

- **Browser-first tools:** GeoGebra, Desmos, FluidMath, Math Whiteboard,
  Mathvera, PhiBoard, LessonScreen — gratis/freemium, nothing-to-install.
- **Worksheet generators:** Edigo, Monsha, Examiniser, MathForge — online,
  prints/auto-grading, vaak AI-gedreven.
- **Geen dominant "desktop local-first"-speler** — dit is MarwanaOS's
  Differentiator: offline, privacy, Windows-native, geen abonnement.

**Strategische consequentie:** concurreer niet head-on met "free online
math whiteboard" (verloor je van GeoGebra/Desmos opInstall-gemak). Wel
relevant: **"math teaching software for Windows"**, **"offline math
tools for teachers"**, **"local-first education software"** — niches
waar-browser-tools zwak zijn (vereisen internet, cloud-account,
subscription voor features).

## Keyword-thema's → pagina-mapping

| Thema/intent | Voorbeeld-query's | Doelgroep | Pagina | Huidige dekking | Gap | Aanbeveling |
|---|---|---|---|---|---|---|
| **Math teaching software (Windows)** | "mathematics teaching software windows", "math education software desktop" | Docenten die Windows gebruiken | `/`, `/product` | ✅ titles + desc dekken dit | Klein: "Windows"explicit op product-pagina title | Optioneel: "for Windows" in product title — **klein effect, overwogen** |
| **Interactive whiteboard for math** | "interactive math whiteboard", "digital whiteboard mathematics teacher" | Docenten met projector/bord | `/product`, `/getting-started` | ✅ Whiteboard-card + dedicated sectie | — | Behoud; whiteboard is het sterkste Einzel-argument |
| **Math worksheet / lesson prep** | "math worksheet creator teacher", "math lesson planning tool" | Docenten die lesgeven | `/product`, `/getting-started` | ✅ Math Studio + Lesson Planner benoemd | — | Behoud |
| **Interactive math animations** | "interactive math animations for teaching", "math visualization sliders" | Docenten die functiesfamilies willen verkennen | `/` (preview-card), `/product` | ⚠️ alleen als "preview"-card — **bewust geen hoofdclaim** | Content is er, maar status is preview | Eerlijk: niet pushen als beta-feature |
| **Local-first / privacy / offline** | "offline math teaching tools", "local-first education software", "teacher software privacy no cloud" | Privacy-bewuste docenten, school-IT | `/`, `/download` (privacy-sectie), `/privacy` | ✅ "local-first" prominent in hero + desc | — | Behoud; versterken in educators-pagina (gedaan via nieuwe desc) |
| **AI for math teachers** | "AI math tutor teacher", "AI lesson planning mathematics" | Docenten nieuwsgierig naar AI | `/product`, `/getting-started` | ⚠️ MarwanAI = "in development" | **Content gap is bewust** — product is niet GA | Geen(keyword)-targeting op "AI math tutor" — zou imply-ready claim zijn. Behoud "in development" |
| **Teacher productivity** | "teacher productivity software mathematics", "classroom tools for math teachers" | Docenten met tijdsdruk | `/educators`, `/product` | ✅ implicit | Klein | Optioneel maar niet nodig |
| **Free / open-source discovery** | "free math teaching software", "open source math education" | Budget-bewuste docenten | `/download`, `/community` | ⚠️ "free" niet explicit — license is proprietary | Eerlijk: MarwanaOS is **proprietary beta**, niet OSS | **Niet claimen als free/open-source** — zou incorrect zijn |

## Beslissingen uit research

1. **Niet doen:** head-on concurreren op "free online whiteboard" of
   "AI math tutor" — onjuist product of ongelijkwaardig.
2. **Wel doen:** Math Studio/Whiteboard/Teacher Workspace als concrete
   desktop-tools positioneren; "local-first" + "Windows" als differentiators.
3. **Bewust niet targeten:** "AI math tutor" (product niet GA),
   "open source" (license proprietary), "free" (beta, proprietary).
4. **Toekomstig (WP-WEB-11+):** als/wanneer MarwanAI of Connected GA
   worden, her-evalueren voor AI-keywords.

## Metadata-wijzigingen als gevolg (deze WP)

- `product.html` description: verouderd (noemde alleen 3 componenten) →
  ecosysteem-breed + "honest availability status".
- `educators.html` description: verrijkt met "local-first desktop
  workspace for lesson preparation, interactive whiteboards".
- `community.html` description: concreter (GitHub, bug reports, feedback).
- `index.html` JSON-LD WebSite: `+ inLanguage: "en"`.
- `sitemap.xml` lastmod: truthvol bijgewerkt voor gewijzigde pagina's.

## Niet-beschikbare metrics

- Zoekvolume, CPC, keyword-difficulty, SERP-posities: **NIET beschikbaar**
  zonder betaalde tools — niet gesimuleerd.
- Google-indexstatus: **NIET beschikbaar** tot Search Console geverifieerd is.
