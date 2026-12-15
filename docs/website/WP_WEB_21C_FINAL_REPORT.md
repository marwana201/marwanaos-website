# WP-WEB-21C — Final Report (updated: GitHub Community Finalization)

**Verdict: GO WITH LIMITATIONS**

## GitHub-wijzigingen — uitgevoerd

| Actie | Status |
|---|---|
| Discussions geverifieerd actief op `marwanaos-website` | ✅ (200, public) |
| 7 discussies gepubliceerd via GraphQL | ✅ #1–#7 live |
| Categorieën hernoemen/aanmaken/verwijderen | ❌ **niet mogelijk** — geen API-mutaties; browser niet beschikbaar; vereist owner-UI (~3 min) |
| Discussion #1 pinnen | ❌ `pinDiscussion` bestaat niet in GraphQL; owner moet handmatig pinnen |
| Discussies #3–#6 verplaatsen naar "Teaching & Mathematics" | ⏳ geblokkeerd tot categorie bestaat (wel mogelijk via `updateDiscussion`) |

**Reden:** GitHubs publieke GraphQL API exposet wel `createDiscussion`/`updateDiscussion`, maar geen category-CRUD of pin. Browser-tabs waren tweemaal niet beschikbaar ("workspace not on screen") en github.com vereist session-cookie-authenticatie die de API-token niet kan vervangen.

## Status van alle zeven discussies

| # | Titel | Huidige categorie | Doelcategorie |
|---|---|---|---|
| 1 | Welcome to the MarwanaOS community | Announcements | Announcements (pinnen!) |
| 2 | Welkom bij de MarwanaOS-community (NL) | General | General |
| 3 | What makes a mathematics lesson genuinely engaging? | General | → Teaching & Mathematics |
| 4 | How do you teach linear relationships in real-world contexts? | General | → Teaching & Mathematics |
| 5 | How do you use visualizations to explain abstract mathematics? | General | → Teaching & Mathematics |
| 6 | Which mathematical misconceptions do your students encounter most often? | General | → Teaching & Mathematics |
| 7 | What would make a digital whiteboard genuinely useful in your classroom? | Ideas | → Ideas & Feedback |

Alle titels/inhoud/reacties behouden; verplaatsen is niet-destructief (`updateDiscussion` met `categoryId`).

## Website — gecontroleerd & STAGED

- `check_i18n.py --strict`: **47 PASS / 0 FAIL**
- HTML gestructureerd gevalideerd (EN/NL/legacy): geen unbalanced tags
- Playwright @390/1440px: forum-sectie present, 2 Discussions-links/pagina, **0 overflow**, 0 relevante console errors (alleen verwachte localhost-CORS van beacon)
- Git-diff reviewed: exact 4 bestanden, +7/−3 rules, geen inline styles, CSP-safe

**Staged (niet gecommit):**
```
community.html      | +forum-sectie, Share&Learn→live forum
 en/community.html  | idem
 nl/community.html  | idem (NL)
 styles.css         | +.hero-actions.centered{justify-content:center}
```

## Nog benodigde eigenaarshandelingen

1. **GitHub Settings → Discussions → Categories** (~3 min):
   - Rename `Ideas` → `Ideas & Feedback`
   - Add `Teaching & Mathematics` (Open-ended discussion)
   - Delete `Polls`, `Q&A`, `Show and tell`
   - Pin discussion #1 (⋯ menu → Pin discussion)
2．Daarna kan ik discussies #3–#6 verplaatsen via API, of owner sleept ze in de UI.
3. Autoriseer commit → preview → productie voor de 4 staged bestanden.

## Beperkingen

- Community-pagina describes "Teaching & Mathematics"/"Ideas & Feedback" voordat die exact bestaan — kleine tijdelijke mismatch;%bsp;verdwijnt na stap 1.
- Geen commits/pushes/merges/deploys gedaan; `functions/` en desktoprepo onaangeroerd.

**Gestopt — wacht op expliciete toestemming.**
