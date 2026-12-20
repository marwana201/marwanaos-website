# PROJECT ECLIPSE — IndexNow Implementation

**Datum:** 2026-12-19 · **Status:** LOKAAL GEÏMPLEMENTEERD — pending owner approval
(geen commit/push/deploy). Doel:(search engines via Bing-index) direct na content-wijzigingen op de hoogte stellen.

---

## 1. Architectuur

```
Release/content-wijziging (git commit op main)
        │
        ▼
python tools/indexnow_submit.py --changed-since <vorige-release-ref>
        │
        ├─ git diff + porcelain  →  veranderde *.html-bestanden
        ├─ file → canonieke URL mapping (alleen en/ + nl/)
        ├─ ∩ sitemap.xml <loc>-set  →  ALLEEN canonieke publieke URLs
        ▼
POST https://api.indexnow.org/indexnow
{host, key, keyLocation, urlList}
        │
        ▼
Bing IndexNow →doorstroomt naar DDG/Ecosia/Yahoo;
Google neutron (heeft eigen Indexing API, niet bruikbaar hier)
```

**Geen build-koppeling nodig:** de site is statisch; deploys lopen via
Cloudflare Pages Git-integratie. De submitter is een **los registratiescript**
dat na een release handmatig of CI-matig gedraaid wordt — geen
deploy-blocking, geen wijziging aan de website zelf.

## 2. Key management

- **Key:** `1502d00e836846a49aba06b35ebb77cc` (32 hex, `secrets.token_hex(16)`)
- **Key file:** `1502d00e836846a49aba06b35ebb77cc.txt` in repo-root —
  moet público fetchable zijn (IndexNow verifieert `keyLocation`).
- **Belangrijk:** een IndexNow-key is **public-by-design** — het is géén
  geheim en mag in source commits. Desalniettemin:
  - wordt in logs **gemaskeerd** (`1502...77cc`),
  - wordt nooit als "secret" in dashboards bewaard,
  - rotatie = nieuwe key genereren + bestand hernoemen + commit (simpel,
    overwogen alleen bij misbruik).
- Script auto-detecteert exact één `????????????????????????????????.txt`
  (32-hex) in root — bij ambiguity: luide fout, geen gok.

## 3. Trigger conditions

| Scenario | Command |
|---|---|
| Na release-merge naar main | `python tools/indexnow_submit.py --changed-since origin/main~1` (of vorige release-tag) |
| Specifieke URLs | `python tools/indexnow_submit.py --urls en/product nl/roadmap` |
| Preview/dry-run | `--dry-run` voegt niets uit |

**Anti-storm:** deduplicatie via `set()`; submissions zijn handmatig
(getriggerd per release) — geen automatische per-build-ping, dus geen
spam-risico. IndexNow adviseert alleen *changed* URLs — de sitemap-filter
dwingt dat af.

## 4. Submitted URL policy (afgedwongen in code)

Wordt **nooit** ingediend:
- ❌ root-legacy pagina's (`/product`, `/download.html` etc.) — redirecten
- ❌ `/roadmap` root-duplicate — redirect (zojuist gefixt)
- ❌ preview-domeinen, foreign hosts, niet-https
- ❌ URLs niet in sitemap.xml (404's, niet-openbare pagina's)
- ❌ niet-`.html` assets (css/js/fonts/images)

Wordt **wel** ingediend:
- ✅ alle `en/*` + `nl/*` canonieke pagina's uit sitemap.xml
- ✅ geen sitemap-bulk-submissie — alleen daadwerkelijk gewijzigde URLs

## 5. Validatie evidence (lokaal, 2026-12-19)

| Test | Resultaat |
|---|---|
| Key file | `1502d00e...77cc.txt` = exact 32 hex chars, 32 bytes |
| `--urls` mixed input | alleen canonieke sitemap-URLs overleven; `/roadmap`, `evil.com`, non-existent → gefilterd |
| `--changed-since HEAD~1` (redirect-fix commit) | correct: **0 URLs** (alleen _redirects+docs) |
| `--changed-since HEAD~2` (roadmap-rail commit) | exact `/en/roadmap` + `/nl/roadmap`; root `roadmap.html` + styles.css + docs overgeslagen |
| Git Bash `/path`-args | MSYS-verbuiging → documenteer: gebruik `en/product`-vorm of volledige https-URL's |
| Ongeldige `--changed-since` ref | exit 1, duidelijke foutmelding |
| Secret in output | key gemaskeerd in dry-run; key wordt in geen enkel logregel volledig getoond |
| API-formaat | JSON `{host,key,keyLocation,urlList}` per IndexNow-spec; POST `api.indexnow.org/indexnow` |

**Bewust NIET getest:** echte POST — de key-file is nog niet
deployed, dus een live call zou falen op key-verificatie. Eerste echte
run hoort ná merge+deploy van deze commit.

## 6. Operationele beperkingen

- **Google:** IndexNow dekt Google **niet** — Google heeft een aparte
  Indexing API (alleen JobPosting/BroadcastEvent). Google-indexatie loopt
  via sitemap + GSC (zie registration guide).
- **Sitemap-grootte:** 38 URLs — ruim onder de 10.000-URL limiet per call.
- **Key-file moet live zijn** vóór de eerste echte submissie, anders
  wijst IndexNow-verificatie mislukt (HTTP 422/403).
- **Geen automatische trigger:** er is geen CI/CD-hook in deze repo;
  aanroeper is mens/CI die `--changed-since` draait. Optionele
  Optionele follow-up: GitHub Action of handmatige stap in release-checklist.
- **Windows/Git Bash:** arguments op `/`-vorm worden door MSYS
  geherinterpreteerd — gebruik `en/product` of volledige URL's.
- **Idempotentie:** IndexNow is accept-at-least-once; herhaalde
  submissies van dezelfde URL zijn onschuldig maar onnodig.

## 7. Bestandsoverzicht

| Bestand | Rol |
|---|---|
| `1502d00e836846a49aba06b35ebb77cc.txt` | publieke key-verification file (repo-root) |
| `tools/indexnow_submit.py` | submitter CLI (urls / changed-since / dry-run) |
| `sitemap.xml` | canonieke URL-bron (read-only) |

## 8. Owner-goedkeuring vereist voor

1. Commit + push van key-file + script + doc.
2. Deploy → key-file live op `/{key}.txt` (verifieerbaar met curl 200).
3. Eerste echte run: `--changed-since <vorige-ref>` of expliciete URLs.
