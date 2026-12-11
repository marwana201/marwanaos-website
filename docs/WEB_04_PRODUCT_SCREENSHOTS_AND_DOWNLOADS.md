# WP-WEB-04 — Product Screenshots, Downloads & Documentatie

**Datum:** 11 december 2026
**Live URL:** https://marwanaos-website.pages.dev/ (bestaande deployment; nieuwe pagina's nog niet gedeployd)
**GitHub:** https://github.com/marwana201/MarwanaOS · https://github.com/marwana201/marwanaos-website
**Eindbeoordeling:** **READY WITH LIMITATIONS** — echte screenshots en downloadfunctionaliteit zijn gereed;/native app-i18n-dekking is onvolledig (zie §3, WARNING).

---

## 1. Screenshots — wat is daadwerkelijk gedemonstreerd

Alle screenshots zijn **echte captures** van de draaiende applicatie (native Windows-vensters via screen capture, web-UIs via headless Edge). Geen mockups, geen AI-gegenereerde interfaces, geen lokale build gepositioneerd als release.

| Bestand | Onderdeel | Resolutie | Taalstatus | Opmerking |
|---|---|---|---|---|
| `assets/screenshots/desktop.jpg` | MarwanaOS Desktop (shell) | 1600×900 | **EN** | Widgets, taskbar, greeting — volledig Engels |
| `assets/screenshots/marwanai.png` | MarwanAI | 1600×1000 | **EN** | Volledig Engels; composer met voorbeeldvraag |
| `assets/screenshots/whiteboard.png` | Whiteboard (web UI) | 1600×1000 | **GEMENGD** | Toolbar Engels, sidebar Pools hardcoded Nederlands |
| `assets/screenshots/math-studio.png` | Math Studio | 1700×1005 | **GEMENGD** | Framework Engels, diverse labels Nederlands |
| `assets/screenshots/teacher-workspace.png` | Teacher Workspace | 1400×900 | **GEMENGD** | Hoofdstructuur Engels, descriptions Nederlands |

**Niet opgenomen** (overwegend Nederlands, nietBruikbaar voor een Engelstalige site): Marwana Chat, Lesson Planner, Display Guard, Math Toolbox — wel echt gefotografeerd, maar ~60–80% van de Zichtbare strings is hardcoded Nederlands.

### 1.1 Belangrijke bevinding: app-i18n-dekking onvolledig — WARNING

De instelling `language: "en"` in `marwanaos.json` werkt **gedeeltelijk**:

- Catalogus-strings (`core.i18n.tr()` ↔ `locales/en.json`, 2155 sleutels) renderen correct Engels — VERIFIED.
- Grote delen van de native apps bevatten **hardcoded Nederlandse strings** in de broncode (bijv. `apps/lesson_planner.py` regels 56–122, `apps/marwana_chat.py` regel 204, `apps/math_toolbox.py`, whiteboard `src/sidebar.js` regel 33). Deze vertalen niet mee.

**Gevolg:** de_APP is niet consequent Engelstalig, ook niet na correct instellen van de taal. Voor publicatie op een internationale site is dit een productbeslissing:
- Optie A: screenshots met gemengde taalkleur accepteren (huidige staat, met transparante noot op de pagina).
- Optie B: eerst app-i18n-voltooiing in de desktoprepository — vereist wijziging buiten het websiteproject (eigenaarbeslissing).

Op de productpagina staat bij de galerij een eerlijke noot: *"parts of the current beta interface are still Dutch-only — English localization coverage is being expanded."*

### 1.2 Productonderdelen die NIET gedemonstreerd konden worden

- **Connected** — `open_connected_window` crasht met `AttributeError: 'CTkToplevel' object has no attribute 'minscale'` (bestaande desktopbug).Connected is bovendien preview: de backend is **niet publiek hosted** (officiële release notes beta.5).
- **Math Animations** — `apps/math_animation_preview.py` is een backend-host zonder eigen UI-venster; previews draaien binnen andere tools. Geen apart demonstreerbaar venster.
- **Installerscreenshots** — de beta.5-installer is niet conductief gedraaid voor captures (would system changes vergen); installatiestappen in de handleiding zijn_algemeen houdbaar described.

---

## 2. Downloadfunctionaliteit

### 2.1 Officiële bron (geverifieerd 11-12-2026)

| Item | Waarde |
|---|---|
| Repository | `marwana201/MarwanaOS` (public) |
| Release | **v1.0.0-beta.5** — `prerelease: true` (GEEN stable release beschikbaar) |
| Installer | `MarwanaOS-Setup-1.0.0-beta.5-win-x64.exe` — 73.219.292 bytes (69,8 MB) |
| Portable | `MarwanaOS-1.0.0-beta.5-win-x64.zip` — 109.346.078 bytes (104,3 MB) |
| Platform | Windows x64 |
| Licentie | Proprietary |
| SHA-256 (.exe) | `61544b3a23c0212bc0689c700a45e8d2cb0b9ee07ee23f526bc900ebda39e171` |
| SHA-256 (.zip) | `5eadacd1148d30644c3c0a3b982783e541ce435fd92ca65c69807e8685fcdd7b` |
| Checksums-bron | `…/releases/download/v1.0.0-beta.5/SHA256SUMS.txt` (bevat ook RELEASE_NOTES.md, RELEASE_NOTES_NL.md, updater_manifest.json) |

Beide assets geverifieerd via HTTP HEAD → **200** (redirect naar release-assets.githubusercontent.com). `releases/latest` wijst NIET naar beta.5 (prerelease) → **directe asset-URL's met vastgepinde versie** is de gekozen strategie: altijd een echte, geverifieerde download; bij een nieuwe release handmatig de versie bijwerken (bewust, geen stale `/latest`-verwijzing die bij prereleases toch niet werkt).

### 2.2 Geïmplementeerd

- `download.html` — releasekaart met versie, **Beta/prerelease-label** (geen fake stable), bestandsformaten, verificatieerde groottes, platform, licentie, SHA-256-checksums (uitklapbaar), installatiestappen, FAQ, links naar release notes/bronc ode/checksum-bestand.
- `getting-started.html` — download → install → eerste start → producttour (alle gereedschappen, inclusief eerlijke Connected-preview-noot) → updates (signed updater, Ed25519+SHA-256, backup/rollback) → troubleshooting.
- Downloadknoppen: **homepage hero** (primair), **productpagina callout**, navigatie + footer op alle 7 pagina's.
- Sitemapextended met `/download` en `/getting-started`.

---

## 3. QA-resultaten (lokaal)

| Controle | Resultaat |
|---|---|
| HTTP-statussen, 7 pagina's + 5 screenshot-assets + sitemap/robots | **PASS** (alle 200) |
| Interne links (alle hrefs op nieuwe/gewijzigde pagina's) | **PASS** (0 dode links) |
| Responsive Playwright: 7 pagina's × 5 viewports (1920/1366/768/390/360) | **PASS 35/35** — 0 overflow, 0 console-fouten, 0 mislukte requests |
| Lightbox (openen/sluiten via klik + Escape) | **PASS** |
| Mobiel menu + Download-link in navigatie | **PASS** |
| GitHub download-URLs (exe + zip + SHA256SUMS) | **PASS** (HTTP 200) |
| Privacy | **PASS** — geen trackers/externe requests toegevoegd |
| Securityheaders/CSP | ongewijzigd, `_headers` onaangeroerd |

**Live QA van de nieuwe pagina's: BLOCKED** — vereist commit + push (Cloudflare Pages deploy automatisch op `main`). Geen push uitgevoerd (eigenaarstoestemming vereist).

---

## 4. Openstaande punten / eigenaaracties

1. **Publicatie-besluit**: screenshots bevatten zichtbare Nederlandse UI-strings (gemengde taal). Beslis: accepteren, of eerst app-i18n voltooien (desktoprepository — buiten websiteproject).
2. **Connected** crasht (`minscale`-bug) en is preview zonder publieke backend — correct als "preview" gecommuniceerd; geen screenshot mogelijk.
3. **Versie-pinonderhoud**: bij elke nieuwe release `download.html` bijwerken (versie, bestandsnamen, groottes, SHA-256). Overweeg een kleine release-check routine.
4. **Commit + push** van alle websitewijzigingen om live te deployen (met expliciete toestemming).
5. MarwanaOS-systeemtalen staan teruggezet op `nl` (oorspronkelijke waarde); screenshotwerk is afgerond.

## 5. Git-status (niet gecommit)

Nieuw: `download.html`, `getting-started.html`, `assets/screenshots/` (5 bestanden), `docs/WEB_04_PRODUCT_SCREENSHOTS_AND_DOWNLOADS.md`.
Gewijzigd: `index.html`, `product.html`, `educators.html`, `community.html`, `privacy.html`, `styles.css`, `script.js`, `sitemap.xml`, `docs/WEB_04_LIVE_QA_REPORT.md`.
