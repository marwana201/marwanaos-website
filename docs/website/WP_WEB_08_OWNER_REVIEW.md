# WP-WEB-08 — Owner Visual Review

**Doel:** de huidige preview (`preview/next-01` + oncommitte WP-05/06/07-wijzigingen)
visueel beoordelen vóór publicatie. **Geen_publicatie zonder jouw goedkeuring.**

## Screenshot-overzicht

48 screenshots in `docs/website/visual-qa/` — benoemd `{viewport}_{pagina}.png`.

### Viewports

| Code | Formaat | Type |
|---|---|---|
| `m360` | 360×800 | mobiel |
| `m390` | 390×844 | mobiel |
| `m430` | 430×932 | mobiel |
| `t768` | 768×1024 | tablet |
| `l1366` | 1366×768 | laptop |
| `d1920` | 1920×1080 | desktop |

### Pagina's (8)

`index` · `product` · `educators` · `community` · `download` · `getting-started` · `privacy` · `404`

**Snelste route:** open de map `docs/website/visual-qa/` en sorteer op naam —
bijv. `d1920_index.png` = desktop-home, `m390_product.png` = mobile-platform.

## Wat is er sinds de vorige preview veranderd (visueel)?

- **Nieu** "THE FULL ECOSYSTEM"-grid op homepage + productpagina (9–11 kaarten
  met status-pills: Available in beta / preview / In development / Planned).
- Status-pills op Math Studio / Whiteboard (amber "Available in beta")
  en MarwanAI (blauw "In development").
- Download-pagina: FAQ-item "Is there a newer preview build?" + footer-dedup.
- Getting-started: status-tags op alle tool-cards + MARWANA CHAT-card.
- **Kleurverschuivingen (WP-07):** CTA-knop en een aantal grijstinten iets dieper
  voor contrasteerbetering — zelfde visuele karakter, iets minder "wasgrajs".

## Reviewchecklist (voor jou)

- [ ] **Algemene uitstraling** — Elegant Floating Glass / Scientific Minimalism?
- [ ] **Mobiele navigatie** — hamburger-menu opent/dicht, alle links bereikbaar?
- [ ] **Desktopnavigatie** — alle menu-items + CTA's zichtbaar?
- [ ] **Hero-secties** — homepage + pagina-heroescji Evenwichtig?
- [ ] **Ecosysteemkaarten** — leesbaar, niet te druk, statussen duidelijk?
- [ ] **Downloadpagina** — checksums/FAQ/specs netjes?
- [ ] **Communitypagina** — feedback-uitnodiging duidelijk?
- [ ] **Typografie/witruimte** — geen te kleine tekst, consistente ritmiek?
- [ ] **Knoppen/CTA's** — ausreichend contrast, duidelijke hover?
- [ ] **Consistentie** — navbar/footer identiek op alle 8 pagina's?

## Bekende beperkingen (eerlijk)

- **Geen handmatige visuele review door mij** — ik kan beelden niet interpreteren;
  deze screenshots + DOM-metingen zijn het bewijs. Jouw oog is de finale check.
- **Screenreader:** basale AX-tree-check gedaan (0 unnamed interactive, landmarks OK,
  nav aria-labels uniform gemaakt) — géén echte NVDA/Narrator-simulatie.
  Windows Narrator is gratis ingebouwd als je die wilt proberen (Win+Ctrl+Enter).
- Micro-tekst 7–10px op decoratieve labels — design-keuze, mogelijkDoe small-print- leesbaarheidsklacht.

## Jouw beslissing

Als de review goed is: zeg **"GO for merge"** — dan:
1. Ik commit de WP-05/06/07-wijzigingen op `preview/next-01` (met jouxtoestemming).
2. Push preview → merge naar `main` → push main.
3. Cloudflare Pages deployt automatisch producte tie URL.
4. Jij stelt Search Console in met de meegeleverde handleiding.

**STOP. Wacht op jouw review-oordeel.**
