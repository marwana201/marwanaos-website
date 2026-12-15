#!/usr/bin/env python3
"""WP-WEB-12 i18n architecture checker.

Validates the bilingual site foundation WITHOUT requiring the locale
trees (en/, nl/) to exist yet — those arrive in WP-13. A locale
directory that is absent is reported PENDING, not FAIL; once present,
all its declared files and SEO metadata are checked strictly.

Usage:  python tools/check_i18n.py [--strict] [--json]
Exit 0 = PASS (pending items allowed), 1 = FAIL.
--strict additionally fails on missing nl translation keys and on
any PENDING locale (use as the WP-13 release gate).
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
I18N = ROOT / "assets" / "i18n"
STRICT = "--strict" in sys.argv
AS_JSON = "--json" in sys.argv

results = []  # (status, check, detail)


def check(status, name, detail=""):
    results.append((status, name, detail))


def load_json(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        check("FAIL", f"JSON parse {path.name}", str(e))
        return None


def flat_keys(obj, prefix=""):
    out = set()
    for k, v in obj.items():
        if k == "_meta":
            continue
        key = f"{prefix}{k}"
        if isinstance(v, dict):
            out |= flat_keys(v, key + ".")
        else:
            out.add(key)
    return out


# ---------- load ----------
routes = load_json(I18N / "routes.json")
en = load_json(I18N / "en.json")
nl = load_json(I18N / "nl.json")
if routes is None or en is None or nl is None:
    print("FATAL: catalog/route JSON invalid")
    sys.exit(1)

LOCALES = routes["_meta"]["locales"]
PAGES = routes["pages"]
BASE = "https://marwanaos-website.pages.dev"

# ---------- 1. route coverage: every existing root content page has an entry ----------
ROOT_PAGES = {
    "index.html": "home", "product.html": "product",
    "educators.html": "educators", "community.html": "community",
    "download.html": "download", "getting-started.html": "getting-started",
    "privacy.html": "privacy",
}
for fname, slug in ROOT_PAGES.items():
    if slug in PAGES:
        check("PASS", f"route coverage {slug}", f"{fname} -> {slug}")
    else:
        check("FAIL", f"route coverage {slug}", f"{fname} has no routes.json entry")

# ---------- 2. no duplicate URLs ----------
seen = {}
dupes = []
for slug, entry in PAGES.items():
    for loc, spec in entry.items():
        url = spec["url"]
        if url in seen:
            dupes.append((url, seen[url], f"{slug}:{loc}"))
        seen[url] = f"{slug}:{loc}"
check("PASS" if not dupes else "FAIL", "no duplicate URLs",
      "; ".join(f"{u} ({a} vs {b})" for u, a, b in dupes) or f"{len(seen)} unique URLs")

# URL hygiene: must start with /<locale>/ and match file
for slug, entry in PAGES.items():
    for loc, spec in entry.items():
        if loc not in LOCALES:
            check("FAIL", f"locale {loc} unknown", slug)
        if not spec["url"].startswith(f"/{loc}/"):
            check("FAIL", f"url/locale mismatch {slug}:{loc}", spec["url"])

# ---------- 3/4. catalogs: parity report + fallback completeness ----------
en_keys = flat_keys(en)
nl_keys = flat_keys(nl)
missing_nl = sorted(en_keys - nl_keys)
extra_nl = sorted(nl_keys - en_keys)
if missing_nl:
    check("FAIL" if STRICT else "WARN", "nl missing keys",
          f"{len(missing_nl)} keys fall back to en (first: {missing_nl[0]})")
else:
    check("PASS", "nl key parity", f"{len(en_keys)} keys")
if extra_nl:
    check("WARN", "nl keys absent in en", ", ".join(extra_nl[:5]))

# verify en catalog has no empty strings anywhere
bad_empty = []
def walk(obj, prefix=""):
    for k, v in obj.items():
        if k == "_meta":
            continue
        key = f"{prefix}{k}"
        if isinstance(v, dict):
            walk(v, key + ".")
        elif isinstance(v, str) and not v.strip():
            bad_empty.append(key)
walk(en)
check("PASS" if not bad_empty else "FAIL", "en catalog non-empty values",
      ", ".join(bad_empty) or "ok")

# ---------- 5/6/7. locale files + SEO metadata (strict once dir exists) ----------
def check_locale_page(loc, slug, spec):
    f = ROOT / spec["file"]
    if not f.exists():
        return "missing-file"
    html = f.read_text(encoding="utf-8")
    problems = []
    if not re.search(rf'<html lang="{loc}"', html):
        problems.append(f"lang!={loc}")
    canon = re.search(r'<link rel="canonical" href="([^"]+)"', html)
    expected = BASE + spec["url"]
    if not canon or canon.group(1) != expected:
        problems.append(f"canonical!={expected}")
    # hreflang set must include self + all existing siblings + x-default
    for other in LOCALES:
        sib = PAGES[slug].get(other)
        if sib and (ROOT / sib["file"]).exists():
            want = BASE + sib["url"]
            if f'hreflang="{other}"' not in html or want not in html:
                problems.append(f"hreflang {other} missing")
    if 'hreflang="x-default"' not in html:
        problems.append("x-default missing")
    return problems or "ok"


pending = []
for slug, entry in PAGES.items():
    per_loc = {}
    for loc, spec in entry.items():
        res = check_locale_page(loc, slug, spec)
        per_loc[loc] = res
    for loc, res in per_loc.items():
        if res == "missing-file":
            pending.append(f"{slug}:{loc}")
        elif res != "ok":
            check("FAIL", f"SEO metadata {slug}:{loc}", "; ".join(res) if isinstance(res, list) else res)
        else:
            check("PASS", f"SEO metadata {slug}:{loc}", "lang/canonical/hreflang ok")

if pending:
    check("WARN" if not STRICT else "FAIL", "locale pages pending (WP-13)",
          f"{len(pending)} declared routes have no file yet: {', '.join(pending[:6])}{'...' if len(pending)>6 else ''}")

# ---------- 8. sitemap: only valid routes ----------
sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
locs = re.findall(r"<loc>([^<]+)</loc>", sitemap)
valid_targets = set()
for f in ROOT.glob("*.html"):
    if f.name == "index.html":
        valid_targets.update({"/", "/index.html", "/index"})
    elif f.name == "404.html":
        valid_targets.add("/404.html")
    else:
        stem = f.name[:-5]
        valid_targets.update({f"/{f.name}", f"/{stem}"})
# locale trees: en/index.html -> /en/, en/product.html -> /en/product
for loc_dir in ("en", "nl"):
    d = ROOT / loc_dir
    if d.is_dir():
        for f in d.rglob("*.html"):
            parts = list(f.relative_to(d).with_suffix("").parts)
            if parts[-1] == "index":
                parts = parts[:-1]
                valid_targets.add("/".join(["", loc_dir] + parts) + "/")
            else:
                valid_targets.add("/".join(["", loc_dir] + parts))
bad_sitemap = []
for loc in locs:
    path = loc.replace(BASE, "") or "/"
    if path not in valid_targets:
        bad_sitemap.append(path)
check("PASS" if not bad_sitemap else "FAIL", "sitemap routes valid",
      ", ".join(bad_sitemap) or f"{len(locs)} URLs all resolve")

# ---------- summary ----------
fails = [r for r in results if r[0] == "FAIL"]
warns = [r for r in results if r[0] == "WARN"]
for status, name, detail in results:
    print(f"[{status:4}] {name}" + (f" — {detail}" if detail else ""))
print(f"\n{len(results)} checks: {sum(1 for r in results if r[0]=='PASS')} PASS, "
      f"{len(warns)} WARN, {len(fails)} FAIL")
if AS_JSON:
    print(json.dumps([{"status": s, "check": n, "detail": d} for s, n, d in results], indent=2))
sys.exit(1 if fails else 0)
