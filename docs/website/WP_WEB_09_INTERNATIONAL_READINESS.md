# WP-WEB-09 — INTERNATIONAL READINESS

**Datum:** 2026-12-12 · **Doelgroep:** internationale wiskundedocenten zonder
voorkennis van MarwanaOS.

## Beoordeling: **READY WITH MINOR GAPS**

Een first-time internationale bezoeker begrijpt binnen ~30 seconden:
wat MarwanaOS is (desktop-omgeving voor wiskundeducatie), wat nu werkt
(beta), wat komt (preview/development/planned) en hoe te downloaden.

## Taal & terminologie

| Aspect | Beoordeling |
|---|---|
| English language quality | Hoog — professionally, consistent, geen Njefouten gevonden |
| Terminologie-consistentie | Consistent: "Available in beta/preview", "In development", "Planned" overal uniform |
| Productnamen | Consistent (MARWANA CHAT caps, MarwanAI CamelCase — producteigen namen) |
| Navigatielabels | Kort, universeel (Platform, For educators, Community, Download) |
| Notatie | Unicode-wiskunde (∫, ∑, ƒ, ², √) — correct voor web, geen extra dependency |
| Datumnotatie | "December 2026", ISO-vormen in metadata — correct |
| Getalnotatie | Decimale notatie consistent Engels |

## Begrijpelijkheid voor niet-ingewijden

- Hero explains scope in één zin; "in public beta for Windows" direct duidelijk.
- Statusuitleg herhaald op product + getting-started (goed voor first-time).
- "Not affiliated with Microsoft or Google" — verwijdert verwarring met Google-.
- ICMI-link geeft academische context voor educators.

## Contact & feedback

- `MarwanaOS@outlook.com` consistent, mailto met subject-prefill.
- Community-pagina verwelkomt alle feedbacktypen (bugs, tips, collaboration).
- GitHub Issues als secundair kanaal — realistisch voor technisch publiek.

## Taalmetadata

- `lang="en"` op alle 8 pagina's ✅
- `og:locale=en_US` consistent ✅
- Geen `hreflang` — correct: er is geen alternatieve taalversie van de site
  (de app zelf is EN/NL, de website is EN-only).

## Gevonden punten

| ID | Bevinding | Ernst | Voorstel |
|---|---|---|---|
| I1 | 3 van 5 screenshots tonen Nederlandse UI-strings → eerste indruk voor niet-NL-bezoekers is "half Nederlands product" | P2 | Accepteren+noot (huidig), of screenshots verversen na app-i18n |
| I2 | "Display Guard" op getting-started maar niet in ecosystem-overzichten → onvolledige productmapping | P3 | Card toevoegen of weglaten |
| I3 | Geen "Who is this for"-zin met concrete docentstaak op homepage (subtiel — "mathematics educators" is breed) | P3 | Optioneel: concrete use-case-lijn in hero-of educators-pagina |
| I4 | Download-pagina noemt "Proprietary"-licentie — correct, maar geen link naar licentie-terms | P3 | Optioneel: link naar repo LICENSE/terms |

## Wat niet is gedaan

- Geen automatische vertaling of rewrite — alleen concrete problems
  geïdentificeerd (I1–I4).
- Geen hreflang toegevoegd (geen meertalige site-versies).
- GeenBELoftes over internationale adopcie of school-rollout.
