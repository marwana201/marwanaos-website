# WP-WEB-14 — DESKTOP RETAKE REQUEST

**Aan:** desktopworkstream (MarwanaOS repo)
**Van:** website-repo, WP-WEB-14
**Datum:** 2026-12-12 · **Status:** OPEN — blokkeert volledige
 screenshotpublicatie niet, maar wel de volledige EN/NL-pariteit.

Vervangt/vereenvoudigt `WP_WEB_12B_DESKTOP_RETAKE_REQUEST.md` (zelfde
verzoeken, nu formeel voor WP-14). Desktop-workstreams autoriseren hun
eigen captures; deze repo wijzigt geen desktopbestanden.

## Verzoek 1 — Calendar in EN

**Ontbreekt:** `en_calendar_*` — de EN-run crashte pre-fix
(trailing-comma-tuple-bug in `apps/calendar.py`, sindsdien gefixt).

**Gevraagd:** app-venster-capture van Calendar in EN-modus, analoog
aan `nl_calendar_win00_MarwanaOS __ Agenda.png` (1100×800).

## Verzoek 2 — Teaching Library in EN (post-fix titelbalk)

**Probleem:** `en_teaching_library_win00_...LESMATERIAAL.png` is een
pre-fix capture — de titelbalk toont de oude hardcoded NL-titel;
de app-inhoud is wel EN. De post-fix EN-titel
(`MarwanaOS // Teaching Library`) is runtime-geverifieerd maar er is
geen screenshot van.

**Gevraagd:** verse app-venster-capture van Teaching Library in
EN-modus.

## Verzoek 3 — Calculator in EN (post-fix titelbalk)

**Probleem:** `en_calculator_win00_...REKENMACHINE.png` — zelfde
pre-fix-anomalie als Teaching Library.

**Gevraagd:** verse app-venster-capture van Calculator in EN-modus.

## Verzoek 4 — Connected met representatieve inhoud (EN én NL)

**Probleem:** `en_connected_win00_Connected.png` /
`nl_connected_win00_Connected.png` zijn 19KB nagenoeg lege vensters.

**Gevraagd:** captures van Connected met echte, representatieve
inhoud in EN én NL — bijv. chat-pane met les-gerelateerde thread,
teams/workspaces-lijst, activity/notifications-pad. **Zonder
persoonsgegevens** (geen echte namen, e-mails of privé-inhoud;
desno gepseudonimiseerd of met demo-data). Alleen functionele
panes; geen claims over features die niet af zijn.

## Niet gevraagd

- Geen Math Animations-screenshots (excluded scope).
- Geen system_monitor/task_manager/notes/classroom-* vereist.
- Geen whiteboard-met-inhoud vereist (huidige shots volstaan;
  optioneel les-voorbeeld is "nice to have").

## Privacy-richtlijn voor alle captures

- Geen echte namen, e-mailadressen, schoolnamen of lesinhoud van
  derden.
- File Manager/Terminal Shots: alleen neutrale demo-mappen
  (-indien deze apps ooit nodig zijn).
- Desktop-shell shots: bij voorkeur een lege/neutrale desktop of
 /widgets zonder persoongegevens.

## Opvolging

Nieuwe captures → desktopworkstream documenteert in
`screenshots_i18n06/` (of opvolger-map); website take-over in
WP-WEB-15/16 na opnieuw QC.

## TOEVOEGING (owner-QC 2026-12-12): MarwanAI

`en_marwanai_win04`/`nl_marwanai_win04` bleken **Whiteboard**-
vensters (fout gelabeld in I18N-06). MarwanAI heeft zodoende
GEEN publiceerbare capture. Verzoek: échte MarwanAI-capture met
interactieve conversatie-inhoud, EN+NL, ná WP-DESKTOP-I18N-07/08.
