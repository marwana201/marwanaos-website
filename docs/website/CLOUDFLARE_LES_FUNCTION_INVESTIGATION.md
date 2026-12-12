# CLOUDFLARE PAGES FUNCTION `/les/<token>` — INVESTIGATION

**Datum:** 2026-12-12 · **Bestand:** `functions/les/[token].js` (untracked, 137 regels)
**Status:** ONDERZOCHT — niet gewijzigd, niet gestaged, niet gedepLOYED.

## 1. Provenance

| Signaal | Bevinding |
|---|---|
| Bestands-tijdstip | 2026-12-11 20:29 — 6 minuten ná WP-WEB-09B-commit (`55b8cfb`, 20:23) |
| Code-comment | Refereert expliciet "WP-SHARE-02, architectuurapproved" |
| Backend-bewijs | Desktop-repo bevat volledige WP-SHARE-implementatie: `backend/api/v1/public_share.py` (`GET /api/v1/public/share/{token}`), `backend/app/static/shareapp/` (read-only viewer), routes `/s/{token}` + `/les/{token}` in `backend/app/main.py`, docs `docs/connected/PHASE_E_MARWANAOS_SHARE.md` |
| Git-historie | Geen commit, geen branch, geen doc in website-repo die het explain — **auteur: UNKNOWN** (waarschijnlijk eigenaar of parallelle agent-sessie die WP-SHARE-02 aan het afronden was) |

**Conclusie:** file hoort **niet** bij WP-WEB-10; consistent met een
gelijktijdig lopend WP-SHARE-project. Provenance van de auteur is niet
hard te bewijzen → `UNKNOWN (likely WP-SHARE-02 continuation)`.

## 2. Technische werking

`GET /les/<token>` op `marwanaos-website.pages.dev`:

1. **Token-validatie:** regex `^[A-Za-z0-9_-]{16,128}$` → ongeldige vorm
   krijgt direct een Nederlands foutpagina (404), geen backend-call.
2. **Backend-metadata-check:** `fetch ${SHARE_BACKEND_URL}/api/v1/public/share/<token>`
   met `cf:{cacheTtl:0}` (no-cache → intrekking werkt direct).
3. **Bij valide metadata:** `307` → `${SHARE_BACKEND_URL}/s/<token>` →
   backend redirect → `/shareapp/viewer.html?token=` (read-only viewer).
4. **Alle andere methoden:** `405` — alleen lezen.
5. **Env-afhankelijkheid:** `SHARE_BACKEND_URL` (Pages env var) —
   **vereist**; zonder die var geeft élke `/les/*`-request een nette
   503-pagina (geen crash, geen redirect).

**Contract-match:** backend `public_share.py` exposeert exact
`GET /api/v1/public/share/{token}` met `PublicMetaOut` — Function-call
is correct. Backend heeft eigen rate-limit (`shareview`, per-minute).

## 3. Security-beoordeling

| Aspect | Beoordeling |
|---|---|
| Token-injectie | ✅ regex + `encodeURIComponent` — geen path/query-injectie |
| XSS | ✅ `esc()` op alle geïnterpoleerde waarden; geen `innerHTML` met user-data |
| Secrets | ✅ geen secrets in code; env-var server-side only |
| Info-disclosure | ✅ generieke foutpagina's (geen "user bestaat niet"-details) |
| Cache/intrekking | ✅ `no-store` + `cacheTtl:0` — intrekking direct actief |
| Indexering | ✅ `X-Robots-Tag: noindex,nofollow` + `<meta robots>` —share-links nooit geïndexeerd |
| Rate-limiting | ⚠️ edge heeft géén eigen limiter; leunt op backend `shareview`-limiter — acceptabel, maar documenteer |
| Fetch-timeout | ⚠️ geen expliciete timeout op backend-fetch — hangende backend kan tot CF-timeout (~30s) leiden; cosmetic-fout, geen security |
| **CSP-conflict** | ⚠️ **echte bevinding:** error-pagina's bevatten inline `<style>` — de site-`_headers` CSP (`style-src 'self'`) blokkeert die → foutpagina's renderen **unstyled**. Geen security-issue, wel cosmetisch |
| Taal | ℹ️ foutpagina's `lang="nl"` — inconsistent met EN-site;/share-context is NL-docent — owner's call |
| Afhankelijkheid | ⚠️ als `SHARE_BACKEND_URL` unset is: 503-pagina (safe fail) — maar de route bestaat dan al wél live |

## 4. Cloudflare-deployment implications

- **`functions/` directory wordt automatisch mee-gedeployd** door Cloudflare
  Pages bij elke deploy van de branch — GEEN build-config nodig.
- Files zijn direct "van-live" zodra ze gecommit+gepusht worden naar
  `main` (of preview-branch → preview-deploy).
- **Risico nu:** file is untracked → **niet** live. Maar élke toekomstige
  deploy die `functions/` per ongeluk meestuurt (bijv. `git add .`)
  activeert `/les/*` — met ongewijzigde 503-pagina's als env-var mist.
- Route-conflict: `/les/*` collideert met **geen** bestaande pagina
  (er is geen `les.html`) — veilig.

## 5. Integratie-status

| Component | Status |
|---|---|
| Backend API (`public_share`) | ✅ aanwezig in desktop-repo |
| Viewer (`/shareapp/viewer.html`) | ✅ aanwezig |
| Backend redirect `/s/{token}` | ✅ aanwezig |
| Website front-door Function | ⚠️ aanwezig maar **onafgeschermd**: env var niet gezet, niet gedocumenteerd in website-repo, geen owner-goedkeuring voor release |
| `SHARE_BACKEND_URL` env var | ❌ onbekend of gezet op Pages-project |

## 6. Aanbeveling

**KEEP FOR SEPARATE WP-SHARE RELEASE**

Redenen:
- Function is coherent, klein en past bij bestaand backend-contract.
- Behoort bij WP-SHARE-02 (desktop/backend-side), niet bij website-content.
- Voor release vereist: (a) owner-bevestiging dat WP-SHARE live mag,
  (b) `SHARE_BACKEND_URL` env var op Pages, (c) CSP-inline-style fix
  voor de foutpagina's (of `_headers`-uitzondering —_niet_
  `unsafe-inline` toevoegen!), (d) backend public Bereikbaarheid
  verifiëren.
- **Niet uitsluiten** — het is potentiëel waardevolle functionaliteit
  (deelbare leslinks met revoke).

## 7. Resterende unknowns

- Wie heeft het bestand geschreven (owner vs agent)?
- Is `SHARE_BACKEND_URL` al op Cloudflare Pages geconfigureerd?
- Is de backend zelf publiek hosted (share-backend is "not publicly
  hosted" per website-claims — wait, Connected-backend; share-backend
  is een aparte FastAPI-service)? → te verifiëren in WP-SHARE.
- Moet de foutpagina Engels of Nederlands zijn?
