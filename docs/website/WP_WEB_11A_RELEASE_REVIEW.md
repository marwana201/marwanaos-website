# WP-WEB-11A — RELEASE READINESS REVIEW

**Datum:** 2026-12-12 · **Reviewer:** independent re-check (geen aannames
op basis van WP_WEB_11_FINAL_REPORT) · **Branch:** `preview/next-01`
**Scope:** uitsluitend review — geen commit/push/merge/deploy, niets gestaged.

## 1. Git-scope verificatie

`git status` komt exact overeen met de verwachte scope:

| Bestand | Status | +/- | Oordeel |
|---|---|---|---|
| `community.html` | Modified | ~35 regels (main herschreven + meta) | ✅ in scope |
| `styles.css` | Modified | +6 regels, append-only | ✅ in scope |
| `docs/website/COMMUNITY_ARCHITECTURE.md` | Untracked (new) | — | ✅ in scope |
| `docs/website/WP_WEB_11_FINAL_REPORT.md` | Untracked (new) | — | ✅ in scope |
| `functions/les/[token].js` | Untracked | — | ⛔ UITGESLOTEN, onaangeroerd |

Geen andere wijzigingen. Branch ongewijzigd (`preview/next-01`).

## 2. Inhoudelijke review — claims herverifieerd

| Claim op pagina | Verificatie | Resultaat |
|---|---|---|
| GitHub Issues beschikbaar | API: `has_issues: true`, 0 open | ✅ |
| GitHub Discussions "Planned" | API: `has_discussions: false` | ✅ correct als Planned |
| Wiki niet genoemd als kanaal | API: `has_wiki: false` | ✅ |
| "proprietary software" | license = `NOASSERTION` ("Other") | ✅ |
| Bug-report pad `%LOCALAPPDATA%\MarwanaOS\logs` | `core/config.py`: `APP_DATA_DIR = ~/AppData/Local/MarwanaOS`, `core/logger.py`: `LOG_DIR = APP_DATA_DIR/"logs"` | ✅ (default-pad; env-override `MARWANAOS_DATA_DIR` bestaat — acceptabel als hint) |
| "v1.0.0-beta.5" | `download.html` bevat beta.5 | ✅ |
| "English and Dutch; other languages planned" | `core/i18n.py`: `SUPPORTED_LANGUAGES = ("nl","en")` | ✅ |
| Connected backend "not public yet" | product.html: "Connect backend is not publicly hosted yet" | ✅ consistent |
| MARWANA CHAT / MarwanAI "In development" | product.html: beide `status-dev` | ✅ consistent |
| ICMI-link | `mathunion.org/icmi` → HTTP 200 | ✅ |
| `github.com/marwana201/MarwanaOS/issues` | → HTTP 200 | ✅ |
| `MarwanaOS@outlook.com` | mailto consistent met footer/historie | ✅ |
| Privacy-waarschuwing studentdata |aanwezig in bug-kaart + callout | ✅ |

**Kaarttelling:** 4 (ways) + 6 (feedback) + 6 (contribute) + 3 (status) =
**19 kaarten** ✅. Zes content-secties + hero + 2 callouts = **7 `<section>`**
(zie bevinding M1).

## 3. Technische review

| Controle | Resultaat |
|---|---|
| HTML-validiteit (alle 8 pagina's) | PASS — 0 unclosed/stray tags, 1×h1 per pagina |
| JSON-LD (BreadcrumbList) | PASS — valide, ongewijzigd |
| Canonical/OG/Twitter-meta | PASS — consistent, ongewijzigd |
| CSS-diff | PASS — 6 regels append-only; selectors `.plain-list`, `.community-card h3`, `.community-card h3 .status-pill`, `.community-card .status-pill`, `code` — **additief**, geen bestaand element hergebruikt anderszins |
| Status-pill-klassen | PASS — `status-beta/dev/preview/planned` allemaal gedefinieerd |
| Interne links + ankers | PASS — alle `.html`-bestemmingen bestaan; `#feedback-routes`, `#contribute` resolven |
| Externe links | PASS — ICMI 200, GitHub issues 200 |
| CSP | PASS — 0 inline `style=`, 0 inline scripts |
| JS-afhankelijkheid | N.v.t. — pagina werkt zonder JS; menu-script ongewijzigd |
| Navigatie/footer | PASS — byte-identiek aan vorige versie |
| Overflow 1366/768/390 | PASS — 0px alle viewports |
| Console errors | PASS — 0 |
| Anchor-scroll | PASS — `#feedback-routes` scrollt correct |
| Keyboard tab-order | PASS — logisch (skip-link → nav → kaarten → callouts) |
| Sitemap | PASS — `community` lastmod `2026-12-12` = wijzigingsdatum, truthvol; geen sitemap-wijziging nodig |
| Regressie andere pagina's | PASS — alleen community.html + additieve CSS |
| Screenreader-spreektest | **NOT RUN** — geen NVDA/geschikte omgeving |

## 4. Documentatiereview

- `COMMUNITY_ARCHITECTURE.md`: consistent met API-bevindingen; "Planned"-
  claims kloppen; precedent-tabel (€0-opties) is geen productclaim.
- `WP_WEB_11_FINAL_REPORT.md`: consistent, behalve bevinding M1.

## 5. Bevindingen (minor)

- **M1 — Doc-imprecisie:** rapport zegt "6 secties"; pagina heeft 7
  `<section>`-elementen (hero + 4 grids + 2 callouts). Cosmetisch,
  maar het review-document zou dit correct moetenurmelden.
- **M2 — Heading-niveau inconsistent:** "Ways to take part"-kaarten
  gebruiken `<h2>` (net als oud), feedback/contribute/status-kaarten
  `<h3>`. Functioneel OK, maar h3 zou consistenter zijn.
- **M3 —-selector-bijkomigheid:** `.community-card .status-pill
  {margin-top:14px}` matcht ook de pill ín de h3 van de statuskaarten
  (`margin-left:6px` + `margin-top:14px` in een inline-flex) — cosmetisch,
  potentieel minieme verschuiving in "What exists"-kaarten.
- **M4 — Wording-spanning:** docs/vertalingen-kaart nodigt uit tot
  "pull request" terwijl code-kaart "case by case via email" zegt en de
  license proprietary is. Eerlijk (PRs zijn technisch mogelijk), maar
  lichtelijk inconsistent.

Geen bevinding is bloquearend of onwaar.

## 6. Release-inventaris

| Bestand | Regels | Reden | Veilig? |
|---|---|---|---|
| community.html | ~35 | Community-herstructurering | ✅ |
| styles.css | +6 | Styling nieuwe componenten | ✅ |
| COMMUNITY_ARCHITECTURE.md | 68 | Toekomst-architectuur | ✅ |
| WP_WEB_11_FINAL_REPORT.md | 106 | Rapport | ✅ (M1-correctie optioneel) |
| functions/ | — | **Uitgesloten** | ⛔ niet meenemen |

## 7. Eindoordeel

## **READY WITH MINOR FIXES**

Release-inhoud is inhoudelijk correct, volledig geverifieerd en
technisch schoon. De vier minor-bevindingen (M1–M4) zijn triviale
correcties — aanbevolen vóór commit, niet blockerend als owner ze
accepteert zoals ze zijn.

**Resterende risico's:**
- Screenreader-gedrag niet getest (NOT RUN) — zelfde status als R2 in WP-09.
- "Available in preview" voor vertalingen is de zwakste claim — owner
  kan M4-bewording aanscherpen.
- Release moet `functions/` expliciet uitsluiten via pad-specifieke staging.

**REVIEW COMPLETE — OWNER DECISION REQUIRED.**
