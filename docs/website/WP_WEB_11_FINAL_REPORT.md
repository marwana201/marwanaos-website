# WP-WEB-11 — FINAL REPORT: INTERNATIONAL TEACHER COMMUNITY

**Datum:** 2026-12-12 · **Branch:** `preview/next-01` · **Status:** LOCAL COMPLETE — OWNER REVIEW REQUIRED
**Scope:** website-repo only; geen commit/push/merge/deploy; `functions/` onaangeroerd.

## 1. Beginsituatie

`community.html` was een compacte pagina: hero + 3 kaarten (Explore code,
Share feedback, ICMI) + 2 callouts (constructive feedback, contact).
Correct maar dun — geen structurele-routing, geen "contribute"-pad,
geen eerlijke "wat bestaat er echt"-overzicht.

## 2. Architectuuraudit (Fase A)

- GitHub `marwana201/MarwanaOS`: **Issues ✅**, **Discussions ❌ uit**,
  Wiki ❌ uit, license = proprietary ("Other"), 0 stars / 0 open issues.
- Website-repo: Issues ✅, Discussions ❌.
- Geen `contribute.html`/`contact.html`; community.html is de enige
  community-entry. Geen formulieren (mailto-basis). Geen backend.
- CSS-componenten hergebruikt: `community-grid/card/icon`, `callout`,
  `status-pill`, `section(-alt)`.

## 3. Geïmplementeerde communitystructuur (Fase B–D)

Nieuwe `community.html` — 7 `<section>`-elementen (hero + 4
content-grids + 2 callouts), 19 kaarten, alle kanalen echt:

| Sectie | Inhoud | Kanalen |
|---|---|---|
| Hero | Internationale communityvisie + "channels that exist today" | — |
| Ways to take part | 4 kaarten: Connect / Share&Learn / Feedback / Contribute | ICMI, issues, email, anchors |
| Feedback & Support (`#feedback-routes`) | 6 routes: bugs, vragen, suggesties, klachten, collaboration, security/privacy | Issues + email (mailto met subject) |
| Contribute (`#contribute`) | 6 routes: beta-test, bugs, ideeën, docs/vertalingen, code (case-by-case), spread word | download.html, issues, repo, email |
| What exists today | 3 statuskolommen: Available now / In development / Planned | status-pills |
| Callouts | "Keep it constructive" + contact (behouden, aangescherpt) | issues, email |

**Eerlijkheid:** geen nep-members, geen tellers, geen fake-galleries.
GitHub Discussions staat als **Planned** (repo-feit: uitgeschakeld).
Code-bijdragen framed als proprietary/case-by-case — conform license.

## 4. Design (Fase C)

Elegant Floating Glass + Scientific Minimalism behouden; accent #568DD1;
`community-card`-grid hergebruikt; 3→1 kolommen responsive (bestaande CSS);
2 nieuwe CSS-regels (`.plain-list`, code-styling) — additief, geen regressie.

## 5. Toegankelijkheid (Fase E)

- 1×h1, logische h2/h3-hiërarchie, semantische `article`/`section`/`nav`.
- Skip-link, focus-visible outlines, anchor-navigatie werkt (`#feedback-routes`, `#contribute`).
- Mobiel menu + Escape (ongewijzigd script.js).
- Screenreader-spreektest: **NOT RUN** (geen NVDA; Narrator niet geautomatiseerd).
- Contrast: hergebruik van bestaande tokens —-statuspills ≥4.5:1 (WP-07).

## 6. Contentintegriteit (Fase F)

- Alle claims geverifieerd tegen GitHub API + truth policy.
- Geen "community platform"-claim; "Planned" correct gelabeld.
- `MarwanaOS@outlook.com` consistent; privacy-waarschuwing (geen
  studentdata) toegevoegd in bug-route én callout.

## 7. Gewijzigde / nieuwe bestanden

| Bestand | Wijziging |
|---|---|
| `community.html` | Volledige rewrite van `<main>` (head/footer/meta descriptions） |
| `styles.css` | +6 regels: `.plain-list`, `code`-stijl, card-typografie |
| `docs/website/COMMUNITY_ARCHITECTURE.md` | **NIEUW** — architectuur + toekomstopties |
| `docs/website/WP_WEB_11_FINAL_REPORT.md` | dit document |

`functions/` onaangeroerd. Geen andere pagina's gewijzigd.

## 8. Testresultaten (Fase G)

| Test | Resultaat |
|---|---|
| HTML-validiteit | ✅ community.html OK |
| JSON-LD | ✅ BreadcrumbList intact |
| Interne links | ✅ 0 broken refs (alle pagina's) |
| Ankers | ✅ #feedback-routes, #contribute resolven |
| Console errors | ✅ 0 (3 viewports) |
| Overflow | ✅ 0px @1366/768/390 |
| Mobiel menu | ✅ open/close |
| Keyboard tab-order | ✅ logisch (alle links) |
| Assets/CSS | ✅ 200 |
| Overige pagina's | ✅ ongewijzigd (alleen community+css-addities) |
| CSP | ✅ geen inline styles/scripts toegevoegd |

## 9. Openstaande punten / owner-beslissingen

1. **Release-besluit** voor community.html + styles.css + 2 docs.
2. **GitHub Discussions** — owner kan in repo-settings inschakelen
   (1 checkbox); dan community-pagina's "Planned" → "Available" updaten.
3. **Search Console** — nog steeds OWNER ACTION (WP-10-gids).
4. **`functions/`** — WP-SHARE-bestemming apart.

## 10. Git-status (eind)

```
 M community.html
 M styles.css
?? docs/website/COMMUNITY_ARCHITECTURE.md
?? docs/website/WP_WEB_11_FINAL_REPORT.md
?? functions/          (ongewijzigd, uitgesloten)
```

**Eindstatus: LOCAL COMPLETE — OWNER REVIEW REQUIRED.**
