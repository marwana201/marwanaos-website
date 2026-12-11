# WP-WEB-03 — GitHub Repository Creation & Controlled Publication

**Project:** `marwanaos-website`
**Datum:** 11 december 2026
**Status:** ✅ A+B voltooid, ⏸ C geblokkeerd op authenticatie — push geweigerd (403), CredentialsManager bevat account `marwana20`, repo toebehoort aan `marwana201`.

---

## 1. Broncontrole — voltooid

### Git-status
- Branch: `main` (verse repo, **0 commits**)
- Remotes: **geen**
- Staged: **31 bestanden** (status `A`), 0 unstaged, 0 untracked, 0 ignored
- `.gitignore`: aanwezig (OS/editor/log/tmp-patronen)

### Bestandsinventaris (31 bestanden — alles hoort bij de website)
| Categorie | Bestanden |
|---|---|
| Pagina's | `index.html`, `product.html`, `educators.html`, `community.html`, `privacy.html` |
| Code | `styles.css`, `script.js` |
| Config | `_headers`, `.gitignore`, `README.md` |
| Assets | `assets/favicon.svg`, `assets/fonts/` (18× woff2 self-hosted) |
| Documentatie | `docs/WEB_01_FINAL_QA_REPORT.md`, `docs/WEB_02_DEPLOYMENT_PREPARATION.md`, dit rapport |

Geen bestanden van de MarwanaOS-desktoprepository. Geen bestanden buiten het project.

### Securitycontrole
- **Secrets:** scan op staged content (`api_key|secret|password|token|bearer|private_key|ghp_|github_pat|AKIA|sk-`) → **0 echte hits** (enige matches zijn de woorden "secrets" in de QA-documentatie zelf)
- **Persoonsgegevens:** scan op e-mails/telefoonnummers → **0 hits** (matches waren SVG-padcoördinaten en git-diff headers)
- **Onbedoelde deps:** geen `node_modules`, geen package-bestanden, geen install-scripts

### Account & permissie
- Git-identiteit geconfigureerd: `marwana20 <marwana201@outlook.com>` (globaal) — commit zal werken
- `gh` CLI: **niet geïnstalleerd** → repository-aanmaak vereist GitHub-webinterface (of installatie van gh — owner's keuze)
- Repositorynaam `marwanaos-website`: **beschikbaar** (HTTP 404, geen bestaand repo)

## 2. Repositoryconfiguratie — voorstel

| Instelling | Waarde |
|---|---|
| Naam | `marwanaos-website` |
| Eigenaar | `marwana201` |
| Visibility | **Public** |
| Default branch | `main` |
| Templates/extra bestanden | **Geen** (leeg repo aanmaken — README/.gitignore komen uit onze staged content) |
| LICENSE | **Niet toevoegen** (proprietary statusproduct) |
| Deployment-configuratie | **Geen** (Cloudflare = WP-WEB-04) |

**Aanmaak-instructie (web-UI):** github.com/new → Repository name `marwanaos-website` → Public → **alle initialisatie-checkboxes UIT** (geen README, .gitignore, license) → Create.

## 3. Toestemmingsmomenten

| Moment | Inhoud | Status |
|---|---|---|
| **A** | Repository aanmaken | ✅ **VOLTOOID** — `marwana201/marwanaos-website` aangemaakt door eigenaar (github.com/new), verified via GitHub API: Public, default branch `main`, size 0 (leeg, geen conflicterende initialisatiebestanden), created 2026-12-11 |
| B | Eerste commit | ✅ **VOLTOOID** — commit `f66a3a4f6067e9c9aeb058ac665c260d439304aa` (root-commit), 32 files, +791 regels, auteur `marwana20 <marwana201@outlook.com>`, bericht "Initial MarwanaOS international website". Working tree na commit: schoon. |
| C | Push naar origin/main | ⏸ **GEPOOGD, GEFAALD** — `git push` → HTTP 403 "Permission to marwana201/marwanaos-website.git denied to marwana20". Oorzaak: Windows Credential Manager (`credential.helper=manager`) levert GitHub-credentials voor account **`marwana20`**, maar de repo is eigendom van **`marwana201`**. Remote `origin` is correct geconfigureerd. Oplossingen: (a) `marwana20` als collaborator toevoegen op de repo, (b) credentials updaten naar `marwana201` (PAT of browser-auth), (c) owner pusht handmatig. |

### Commit-details (moment B)
- **Hash:** `f66a3a4f6067e9c9aeb058ac665c260d439304aa`
- **Inhoud:** exact de 32 goedgekeurde websitebestanden — niets anders gecommit
- **Secrets her-scan voor commit:** 0 hits
- **Git-status na commit:** clean (0 wijzigingen)

## 4. Verder verloop (na elke toestemming afzonderlijk)

- **Na A:** repo verifiëren (bestaat, owner `marwana201`, Public, default `main`, leeg)
- **Na B:** staged diff + secrets her-scannen → `git commit -m "Initial MarwanaOS international website"` → rapport met hash
- **Na C:** `git remote add origin https://github.com/marwana201/marwanaos-website.git` + `git push -u origin main` → remote-verificatie

## Eindbeoordeling

**READY FOR OWNER AUTHORIZATION (moment A)**

Alle controles zijn groen. De enige ontbrekende schakel is een handeling die niet zonder expliciete goedkeuring mag: het aanmaken van de publieke GitHub-repository.
