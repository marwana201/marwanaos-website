# COMMUNITY ARCHITECTURE — WP-WEB-11

**Datum:** 2026-12-12 · **Scope:** internationale community-toekomst van de
MarwanaOS-website. Dit document beschrijft de *bedoelde* architectuur;
alleen de gemarkeerde "Beschikbaar"-delen bestaan echt.

## 1. Huidige realiteit (verified 2026-12-12)

| Kanaal | Status | Bewijs |
|---|---|---|
| GitHub Issues (`marwana201/MarwanaOS`) | ✅ beschikbaar | API: `has_issues: true`, 0 open issues |
| GitHub Discussions | ❌ **uitgeschakeld** | API: `has_discussions: false` |
| GitHub Wiki | ❌ uitgeschakeld | API |
| Pull requests | ⚠️ repo staat Pull Requests toe (standaard), maar license = proprietary/"Other" → code-bijdragen case-by-case | API license + repo description |
| Email `MarwanaOS@outlook.com` | ✅ beschikbaar | mailto op community.html |
| Website-repo Issues | ✅ beschikbaar | `marwana201/marwanaos-website` |
| Community-forum / gallery / chats | ❌ bestaat niet | — |

## 2. Architectuur-laag

```
bezoeker
   │
   ├─ community.html  (deze pagina — router naar echte kanalen)
   │     ├─ Connect      → ICMI-networks + email (nu)
   │     ├─ Share&Learn  → GitHub issues / email (nu); gallery = PLANNED
   │     ├─ Feedback     → issues (bugs/features) of email (rest)
   │     └─ Contribute   → beta-test, docs, vertalingen, code(case-by-case)
   │
   ├─ GitHub Issues     (bugs, suggesties, feature requests)
   ├─ Email             (vragen, klachten, privacy/security, collaboration)
   └─ Toekomst (PLANNED, nog niet scrapeerd)
         ├─ GitHub Discussions aanzetten (1 checkbox in repo settings)
         ├─ Community gallery (lesideeën) — vereist backend of GitHub
         │   Discussions + curated repository
         └─ Meertalige community (NL/EN-site) — vereist content-WP
```

## 3. Regels voor toekomstige community-functies

1. **Nooit** ledentellers, activiteitsmeters of fake-profielen tonen.
2. Elke "community"-feature moet een echte backend hebben — geen
   frontend-only simulatie.
3. Statussen consistent met `WEBSITE_CONTENT_TRUTH_POLICY.md`.
4. Student data/persoonsgegevens nooit in publieke kanalen — de
   community-pagina waarschuwt hier expliciet voor.
5. Security/privacy-meldingen altijd via email, niet via publieke issues.

## 4. Opties voor een échte community (toekomstig, owner-besluit)

| Optie | Kost | Complexiteit | Eerlijkheid |
|---|---|---|---|
| GitHub Discussions aanzetten | €0 | 1 checkbox | ✅ echte discussions, active moderation |
| GitHub Discussions + labelstructuren | €0 | laag | ✅ beste free optie voor nu |
| Discourse self-hosted | €0 (VPS-kost apart) | hoog | ✅ krachtig maar overkill voor fase 1 |
| Matrix/Element room | €0 (matrix.org server) | gemiddeld | ⚠️ tech-niche, docentvriendelijkheid laag |
| In-app community (MarwanaOS) | dev-kost | hoog | ⚠️ afhankelijk van Connected-backend |

**Aanbeveling:** phase 1 = GitHub Discussions inschakelen (owner-actie,
1 minute) + community-pagina updaten met discussion-links. Gallery
pas als er genoeg inhoud is om het niet leeg te laten ogen.

## 5. Koppeling met andere pagina's

- `educators.html` → community voor feedback/netwerken.
- `download.html` → getting-started voor support; community voor feedback.
- `product.html` → community voor "help shape"-boodschap.
- Footer "Community" overal consistent.
