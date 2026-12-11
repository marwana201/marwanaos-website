# WP-WEB-02 — Deployment Preparation: GitHub & Cloudflare Pages Free

**Project:** `marwanaos-website`
**Datum:** 11 december 2026
**Status:** Voorbereiding — geen commits, pushes, repo- of projectcreatie uitgevoerd.
**Eindbeoordeling:** **READY FOR OWNER AUTHORIZATION**

---

## 1. Definitieve GitHub-configuratie

| Instelling | Waarde | Toelichting |
|---|---|---|
| Repository | `marwana201/marwanaos-website` | Bestaat nog niet (geverifieerd: HTTP 404 op 11-12-2026). Moet door eigenaar worden aangemaakt. |
| Zichtbaarheid | **Public** (aanbevolen) | De website verwijst visitors naar de reeds publieke productrepo `marwana201/MarwanaOS`. Public past bij het internationale, open-development-verhaal. Private is technisch óók gratis mogelijk via Cloudflare Git-integration, maar verdwijnt als obstakel niet op. |
| Default branch | `main` | Al aangezet via `git init -b main`; Cloudflare's "Production branch" wordt `main`. |
| README | `README.md` | Aanwezig, beschrijft purpose, lokale run, Cloudflare-stappen, launch-checklist. |
| `.gitignore` | Aanwezig | Dekt OS-bestanden, editorbestanden, logs, tmp. |
| Inhoud | 30 staged bestanden | 5 HTML-pagina's, `styles.css`, `script.js`, `_headers`, `assets/` (favicon + 18 self-hosted fonts), `README.md`, `.gitignore`, `docs/` (QA-rapporten). Alles hoort thuis in de repo. |
| Secrets | Afwezig | Geverifieerd in WP-WEB-01 (grep-scan: 0 hits). |
| LICENSE | **Niet toevoegen** | De productrepo is proprietary; de website erft die status impliciet. Geen LICENSE-bestand is correct. |

**Concrete voorstel repository-aanmaak (door eigenaar of met expliciete toestemming):**

Optie A — GitHub web-UI: github.com/new → naam `marwanaos-website` → Public → **geen** README/gitignore/license inicialiseren (de lokale repo levert die al).

Optie B — CLI (vereist `gh` auth):
```powershell
cd "C:\Users\marwa\OneDrive - HvA\Bureaublad\marwanaos-website"
gh repo create marwanaos-website --public --source=. --remote=origin
```

**Push-voorbereiding (commando's voor latere, goedgekeurde stap):**
```powershell
git commit -m "Initial commit: MarwanaOS international website (WP-WEB-01 verified)"
git push -u origin main
```

## 2. Cloudflare Pages Free-configuratie

Geverifieerd tegen officiële documentatie (developers.cloudflare.com, 11-12-2026).

| Instelling | Waarde | Status |
|---|---|---|
| Product | Cloudflare Pages (Workers & Pages → Import existing Git repository) | ✅ Correct — Pages Git-integration ondersteunt private én public repos, free plan inbegrepen |
| Framework preset | **None** | ✅ Correct — pure HTML/CSS/JS, geen build nodig |
| Build command | **Leeg** | ✅ Correct — docs: "If you do not need a build step, leave the Build command field blank" |
| Build output directory | **`/`** (root) | ✅ Correct — statische bestanden staan in projectroot |
| Root directory (advanced) | **leeg** (=root van repo) | ✅ Correct |
| Production branch | `main` | ✅ Correct |
| Domein | `<project>.pages.dev` automatisch | ✅ Gratis, automatisch HTTPS |
| Auto-deployments | Aan op `main` + preview-deploys op andere branches | ✅ Gratis |
| Workers / Functions | **Niet gebruiken** | ✅ Niet nodig; Workers Builds wordt door Cloudflare als "nieuwe" route gepusht, maar Pages Git-integration blijft beschikbaar en gratis. Geen reden om te migreren. |

**Let op (officiële docs):** Cloudflare beveelt voor *nieuwe* git-connected apps "Workers Builds" aan, maar de klassieke Pages-flow (Import existing Git repository → Set up builds and deployments) is gedocumenteerd en fonctioneel. De voorgenomen configuratie is exact wat de docs voorschrijven voor framework-loze statische sites.

## 3. Actuele gratis limieten (officiële bron: developers.cloudflare.com/pages/platform/limits/)

| Limiet | Free plan | Site-verbruik |
|---|---|---|
| Builds per maand | 500 | ~1 per push — ruim voldoende |
| Gelijktijdige builds | 1 | irrelevant |
| Files per site | 20.000 | 30 |
| Max file size | 25 MiB | ~45 KB (grootste font) |
| Deployments retention | 30 dagen / 100 kept | irrelevant |
| Custom domains | 100 per project | 0 nodig (`.pages.dev` volstaat) |
| `_headers` regels | 100 | 7 regels |
| Projecten per account | 100 | 1 |
| Nieuw-projecten-blokkade | eerste 48u na accountaanmaak | Hou er rekening mee: als het Cloudflare-account vers is, kan projectcreatie initieel geblokkeerd zijn |

Bron: <https://developers.cloudflare.com/pages/platform/limits/>

## 4. Publicatiestappen voor de eigenaar

1. **GitHub-repo aanmaken** (zie §1, Optie A of B).
2. **Toestemming geven voor commit** → Devin executed `git commit` (exact commando in §1).
3. **Toestemming geven voor push** → `git push -u origin main`.
4. **Cloudflare-account** aanmaken/loggen in (gratis; e-mail volstaat — géén workers-abonnement activeren).
5. **Workers & Pages → Create application → Import an existing Git repository** → GitHub autoriseren → `marwanaos-website` selecteren.
6. **Build settings:** Framework preset *None*, Build command *leeg*, Build output directory `/`, Production branch `main` → **Save and Deploy**.
7. **Eerste deployment** voltooien → `https://<project>.pages.dev` visiting.
8. **Domeinnaam hernoemen** optioneel in project settings (bijv. `marwanaos` → `marwanaos.pages.dev`).

## 5. Security- en privacycontroleplan (ná deployment)

| # | Controle | Verwacht |
|---|---|---|
| 1 | `curl -sI https://<project>.pages.dev/` | `strict-transport-security`, `content-security-policy`, `x-content-type-options`, `referrer-policy`, `permissions-policy`, `x-frame-options` aanwezig |
| 2 | Browser DevTools → Network | Enige requests: HTML/CSS/JS/fonts uit `pages.dev`-domein; **0** externe hosts |
| 3 | `document.cookie` / Application-tab | Geen cookies gezet door de site |
| 4 | Alle 5 pagina's + anchors | 200 OK, menu werkt op mobiel |
| 5 | `fonts` laden | `document.fonts.check('16px "DM Sans"')` = true, origin = pages.dev |
| 6 | Privacyverklaring | Bevestigt „geen analytics/advertenties" — accuraat |
| 7 | Directory listing | Pages serveert geen directory-listing (static asset hosting) |
| 8 | CSP-realtime | Geen CSP-violations in console |

## 6. SEO-nabewerkingsplan (ná bekend worden van `<project>.pages.dev`)

1. Voeg toe aan élke pagina `<head>`:
   - `<link rel="canonical" href="https://<project>.pages.dev/<page>.html">`
   - `<meta property="og:url" content="https://<project>.pages.dev/<page>.html">`
   - `<meta property="og:image" content="https://<project>.pages.dev/assets/og-image.png">` (vereist nieuwe asset — optioneel,_FREE)
2. Maak `robots.txt` aan: `User-agent: *` / `Allow: /` (+ optioneel `Sitemap:`)
3. Maak `sitemap.xml` met de 5 pagina's.
4. Optioneel: `og-image.png` (1200×630) genereren uit existing design — géén stock/screenshot van het product.
5. Social preview verifiëren via een validator (bv. opendevtools-metadata of metatags.io — externe validator is géén tracking op de site zelf).
6. **Niet** van tevoren verzinnen — pastoevoegen met het échte adres.

## 7. Risico's en beperkingen

| Risico | Impact | Mitigatie |
|---|---|---|
| `marwanaos-website` naam al bezet op GitHub | Repo-naam moetvariant | Check bij aanmaak; naam is bij 404-check vrij |
| Cloudflare-account < 48u oud | Tijdelijke projectcreatie-blokkade | Account vooraf aanmaken of wachten |
| GitHub-repo per ongeluk private gemaakt | Visitors kunnen source niet inzien; site zelf werkt gewoon | Public kiezen (of bewust private — site hosting unaffected) |
| Toekomstige "Workers Builds"-default | Cloudflare pusht nieuwe UI; Pages-flow blijft werken | Bij setup expliciet "Import existing Git repository"/Pages kiezen |
| Preview deployments op niet-main branches | Geen (er is één branch) | n.v.t. |
| `_headers` CSP te strikt voor toekomstige toevoeging | Site-element breekt stil | Documentatie in README bijwerken bij nieuwe externe resources |
| Subdomeinnaam bezet (`marwanaos.pages.dev`) | Moetvariant kiezen | Projectnaam bij aanmaak Determines subdomein |

## 8. Definitieve checklist

### A. Voorbereid door Devin ✅
- [x] Technische configuratie (statisch, geen build, root-output)
- [x] Git-controle (30 staged, `main`, geen secrets, `.gitignore`)
- [x] Cloudflare-configuratie gevalideerd tegen officiële docs
- [x] Publicatiehandleiding (dit document + README)
- [x] Validatieplan (WP-WEB-01 QA + §5 controleplan)
- [x] Exacte commando's voor latere goedkeuring (§1)

### B. Acties eigenaar (vereisen expliciete handeling/toestemming)
- [ ] GitHub-repo `marwana201/marwanaos-website` aanmaken (Public)
- [ ] Toestemming: `git commit`
- [ ] Toestemming: `git push -u origin main`
- [ ] Cloudflare-account aanmaken (gratis)
- [ ] Pages-project aanmaken + Git-koppeling + Save and Deploy
- [ ] Toestemming: eventual deployment bevestigen

### C. Na deployment
- [ ] HTTPS + security-headers live controleren (§5)
- [ ] Alle 5 pagina's + links + mobiel menu op pages.dev
- [ ] Privacyverklaring vs. werkelijke requests
- [ ] `og:url`/canonical/`og:image` + robots.txt + sitemap (§6)
- [ ] Definitieve social preview

## 9. Exacte commando's voor latere publicatie (NIET nu uitvoeren)

```powershell
# --- stap 1: commit (na toestemming) ---
cd "C:\Users\marwa\OneDrive - HvA\Bureaublad\marwanaos-website"
git commit -m "Initial commit: MarwanaOS international website (WP-WEB-01 verified)"

# --- stap 2: remote + push (na repo-aanmaak en toestemming) ---
git remote add origin https://github.com/marwana201/marwanaos-website.git
git push -u origin main
```

Daarna volledig via Cloudflare-dashboard (geen CLI nodig): Workers & Pages → Import existing Git repository → `marwanaos-website` → None / leeg / `/` / `main` → Save and Deploy.

---

## Eindrapportage

**Beoordeling: READY FOR OWNER AUTHORIZATION**

Alles is technisch voorbereid en geverifieerd tegen officiële documentatie. De route is 100% gratis (GitHub Free + Cloudflare Pages Free + pages.dev + HTTPS). De enige resterende stappen zijn onomkeerbare/externe handelingen die expliciete goedkeuring vereisen: repo-aanmaak, commit, push, Cloudflare-koppeling en deployment.
