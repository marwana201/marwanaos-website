# MARWANAOS — Canonical Product Factsheet

**Status:** Geverifieerd · **Datum:** 2026-12-21
**Bron van waarheid:** desktop-repo `MarwanaOS` → `core/app_status.py` (module docstring: "enige bron van waarheid"), bevestigd door `core/app_registry.py`, `core/dist_profile.py`, tests (`test_ms07c_store_isolation.py`, `test_release_inventory_gate.py`), `RELEASE_NOTES.md` en `version.json`.
**Audit-bewijs:** `MarwanaOS/docs/reports/MARWANAOS_STABLE_APPLICATION_INVENTORY_AUDIT.md`

> Gebruik dit document als enige bron voor SEO-, GEO-, directory-, launch- en marketingcontent. Verzin niets wat hier niet staat. Bij twijfel: desktop-repo wint van elke website- of marketingclaim.

---

## 1. Productidentiteit

| Fact | Waarde |
|---|---|
| Officiële productnaam | **MarwanaOS** |
| Interne codenaam | ECLIPSE — **nooit** als publieke productnaam gebruiken |
| Versie | **1.0.0 Stable** (eerste stable release) |
| Platform | **Windows 10 (1903+) en Windows 11**, x64 |
| ARM64 | Draait via emulatie; native ARM64 pas in een latere fase (Microsoft Store) |
| Architectuur | **Local-first desktop** — bestanden op eigen machine, offline-capable |
| Licentie | **Proprietary** |
| Distributie | **Microsoft Store (primair, gratis, MSIX, Windows x64)** — https://apps.microsoft.com/detail/9NSNFLC96L16 · GitHub Releases (alternatief): `MarwanaOS-1.0.0-win-x64.zip` + `MarwanaOS-Setup-1.0.0-win-x64.exe` + `SHA256SUMS.txt` |
| Store-status | Microsoft Store — **Live** (Store-editie 1.0.0.0, gratis; updates via Microsoft Store) |
| Website | https://marwanaos-website.pages.dev/ |
| GitHub | https://github.com/marwana201/MarwanaOS |
| Contact | MarwanaOS@outlook.com |
| Talen | Nederlands + Engels (app en website) |
| Doelgroep | Wiskundedocenten, docenten en leerlingen — bijzonder formatted voor wiskundeonderwijs |

## 2. Productbeschrijving

### Nederlands
> MarwanaOS is een local-first desktopomgeving voor wiskundeonderwijs op Windows. Het bundelt 16 stabiele applicaties — van een interactieve whiteboard en wiskundestudio tot lesplanning, teaching library en leslokalen-hulpmiddelen — in één samenhangende werkomgeving. Alles draait lokaal; geen account of cloud vereist.

### Engels
> MarwanaOS is a local-first desktop environment for mathematics education on Windows. It bundles 16 stable applications — from an interactive whiteboard and math studio to lesson planning, a teaching library and classroom tools — into one coherent workspace. Everything runs locally; no account or cloud required.

## 3. De 16 Stable-apps (canoniek)

1. Digital Whiteboard
2. Math Studio
3. Lesson Planner
4. Math Toolbox
5. Teaching Library
6. Teacher Workspace
7. Notes
8. Calendar
9. Calculator
10. File Manager
11. Terminal
12. Settings
13. System Monitor
14. Task Manager
15. Display Guard
16. Classroom Timer

*Telling geverifieerd: `core/app_status.py::STABLE_APPS` (frozenset, exact 16), tests assert `len == 16`, `RELEASE_NOTES.md` somt dezelfde 16 op.*

## 4. Statusverdeling

| Status | Aantal | Apps |
|---|---|---|
| **Stable** | **16** | Lijst in §3 |
| **Beta** (expliciet) | 1 | MarwanAI |
| **Beta** (fallback-status, zichtbaar) | 4 | Classroom Mode, GeoGebra Studio, Owner Console, Invitations |
| **Beta** (verborgen) | 2 | AHK Center, MarwanaCraft |
| **In development** | 6 | Connected, My Account, MarwanaOS Share, Notifications, Chat, Workspaces |

**Let op:** "zichtbaar in launcher" ≠ "stable". Classroom Mode en GeoGebra Studio zijn zichtbaar maar hebben beta-status en tonen een bèta-waarschuwing. MarwanaCraft is beta én verborgen (developer-tool, geen consumer-app). De website status-strip communiceert "3 Beta" — de precieze samenstelling daarvan is niet eenduidig gedocumenteerd; bij publicatie enkel apps benoemen die ook echt gelabeld zijn.

## 5. Productcategorieën — verplichte statuslabels

| App / categorie | Correcte status | Toegestane presentation |
|---|---|---|
| MarwanAI | **Beta** | Altijd "beta" labelen; nooit als stabiel presenteren |
| MarwanaCraft (incl. AI-animaties) | **Beta** (verborgen) | Beta; niet als hoofdpunt presenteren |
| Connected | In development | "In development" — accounts/workspaces/chat/sharing werken maar hosted backend is geen publiek product |
| My Account | In development | Idem |
| MarwanaOS Share | In development | Idem |
| Notifications | In development | Idem |
| Chat | In development | Idem |
| Workspaces | In development | Idem |
| Classroom Mode | Beta (fallback) | Geen "stable"-claim |
| GeoGebra Studio | Beta (fallback) | Geen "stable"-claim |
| Microsoft Store | Live | Microsoft Store is het primaire kanaal; GitHub is het alternatief |

## 6. Publicatieclaims — WEL en NIET

### ✅ WEL toegestaan (geverifieerd)
- "MarwanaOS 1.0.0 Stable"
- "16 stable applications"
- "Windows 10 (1903+) / Windows 11, x64; ARM64 via emulatie"
- "Local-first — files on your machine, offline-capable"
- "Proprietary license"
- "English + Dutch"
- "For mathematics teachers and students"
- MarwanAI / Connected / etc. met correcte Beta/In-development-labels
- Microsoft Store als primair distributiekanaal (gratis MSIX, Windows x64)
- GitHub Releases als alternatief distributiekanaal

### ❌ NIET toegestaan (onverifieerd of onjuist)
- "17 stable applications" — **feitelijk fout** (correctie 2026-12-21)
- "Free / gratis" voor de GitHub-build — licentie is Proprietary (de Store-editie is wél gratis)
- Gebruikersaantallen, testimonials, ratings, marktaandeel
- Prestatieclaims (snelheid, geheugen, benchmarkscijfers)
- "Marwana Store is coming soon" — de Microsoft Store is live; niet meer als "toekomstig" presenteren
- "Cloud"/"online"-claims voor core-functionaliteit (local-first is het punt)
- ECLIPSE als productnaam
- Claims dat Connected/Share/Chat "werkend product" is — in development
- Native ARM64-ondersteuning — alleen via emulatie (nu)

## 7. Wijzigingslog

| Datum | Wijziging |
|---|---|
| 2026-12-21 | Aangemaakt n.a.v. Fase 3C.1-audit: stable-count gecorrigeerd 17→16 (website + rapporten). |
| 2026-12-30 | Microsoft Store live: Store is nu primair kanaal (gratis MSIX, Win x64); GitHub = alternatief. "Marwana Store / in preparation"-claims verwijderd. |
