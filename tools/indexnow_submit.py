#!/usr/bin/env python3
"""IndexNow submission tool for marwanaos-website.pages.dev.

Notifies IndexNow-participating engines (Bing, Yandex, Naver, Seznam —
DuckDuckGo/Ecosia/Yahoo benefit via the Bing index) when public canonical
URLs change.

Usage:
    python tools/indexnow_submit.py --urls https://marwanaos-website.pages.dev/en/product
    python tools/indexnow_submit.py --changed-since HEAD~1 --dry-run
    python tools/indexnow_submit.py --changed-since origin/main

URL policy (enforced, not optional):
  * Only URLs present in sitemap.xml are ever submitted — canonical,
    public, non-redirected pages. Root legacy files, preview URLs,
    duplicates and redirected URLs are filtered out automatically.
  * --changed-since maps changed *.html files to canonical URLs and
    intersects them with the sitemap set.

Key management:
  * The IndexNow key is PUBLIC BY DESIGN — the key file must be
    fetchable at https://<host>/<key>.txt. It is not a secret and is
    never logged. The key file lives at the repo root; this script
    auto-detects it (32-char hex .txt).

Exit codes: 0 ok / nothing to submit, 1 usage or API failure.
"""
import argparse
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
SITEMAP = ROOT / "sitemap.xml"
API = "https://api.indexnow.org/indexnow"
DEFAULT_HOST = "marwanaos-website.pages.dev"
TIMEOUT = 30


def die(msg, code=1):
    print(f"indexnow: ERROR {msg}", file=sys.stderr)
    sys.exit(code)


def find_key_file():
    matches = [p for p in ROOT.glob("*.txt")
               if re.fullmatch(r"[0-9a-f]{32}", p.stem)]
    if len(matches) != 1:
        die(f"expected exactly one 32-hex *.txt key file in repo root, "
            f"found {len(matches)}")
    key = matches[0].read_text(encoding="utf-8").strip()
    if not re.fullmatch(r"[0-9a-f]{32}", key):
        die(f"key file {matches[0].name} does not contain a valid 32-hex key")
    return matches[0].name, key


def sitemap_paths():
    """Return set of canonical URL paths from sitemap.xml."""
    text = SITEMAP.read_text(encoding="utf-8")
    locs = re.findall(r"<loc>([^<]+)</loc>", text)
    if not locs:
        die("sitemap.xml has no <loc> entries")
    paths = set()
    for loc in locs:
        p = urlparse(loc).path
        paths.add(p if p.endswith("/") else p)
    return paths


def file_to_path(rel):
    """Map a repo-relative file path to a canonical URL path, or None."""
    rel = rel.replace("\\", "/")
    if not rel.endswith(".html"):
        return None
    if rel.startswith(("en/", "nl/")):
        stem = rel[:-5]  # strip .html
        parts = stem.split("/")
        if parts[-1] == "index":
            return "/".join(["", *parts[:-1]]) + "/"
        return "/" + stem
    return None  # root legacy pages redirect; never submit them


def changed_files(ref):
    """Files changed vs ref: committed diff + uncommitted working tree."""
    out = subprocess.run(
        ["git", "diff", "--name-only", f"{ref}..HEAD"],
        cwd=ROOT, capture_output=True, text=True)
    if out.returncode != 0:
        die(f"git diff {ref}..HEAD failed: {out.stderr.strip()}")
    files = set(out.stdout.split())
    out = subprocess.run(["git", "status", "--porcelain"],
                         cwd=ROOT, capture_output=True, text=True)
    for line in out.stdout.splitlines():
        if line.strip():
            files.add(line[3:].strip().strip('"'))
    return files


def normalize_url(raw, host, allowed):
    """Return canonical https URL for raw input, or None if not allowed."""
    raw = raw.strip()
    if not raw:
        return None
    if raw.startswith("/"):
        raw = f"https://{host}{raw}"
    elif not raw.startswith("http"):
        raw = f"https://{host}/{raw}"
    p = urlparse(raw)
    if p.scheme != "https" or p.netloc != host:
        return None  # foreign host — never submit
    path = p.path if p.path.endswith("/") else p.path
    if path not in allowed:
        return None
    return f"https://{host}{path}"


def main():
    ap = argparse.ArgumentParser(description="Submit changed canonical URLs to IndexNow.")
    ap.add_argument("--urls", nargs="*", default=[],
                    help="Explicit URLs or paths to submit")
    ap.add_argument("--changed-since", metavar="REF",
                    help="Submit URLs for *.html files changed since git REF")
    ap.add_argument("--host", default=DEFAULT_HOST)
    ap.add_argument("--dry-run", action="store_true",
                    help="Print payload, do not call the API")
    args = ap.parse_args()

    if not args.urls and not args.changed_since:
        die("nothing to do: pass --urls or --changed-since")

    key_name, key = find_key_file()
    allowed = sitemap_paths()

    candidates = set(args.urls)
    skipped_files = []
    if args.changed_since:
        for f in changed_files(args.changed_since):
            path = file_to_path(f)
            if path is None:
                skipped_files.append(f)
            else:
                candidates.add(path)

    urls = sorted({u for u in
                   (normalize_url(c, args.host, allowed) for c in candidates)
                   if u})

    if skipped_files:
        print(f"indexnow: skipped {len(skipped_files)} non-page/redirected "
              f"changed file(s): {', '.join(sorted(skipped_files)[:8])}")

    if not urls:
        print("indexnow: no canonical public URLs to submit — nothing sent.")
        return

    key_location = f"https://{args.host}/{key_name}"
    payload = {
        "host": args.host,
        "key": key,
        "keyLocation": key_location,
        "urlList": urls,
    }

    if args.dry_run:
        shown = dict(payload)
        shown["key"] = key[:4] + "..." + key[-4:] + " (public-by-design, masked)"
        print(json.dumps(shown, indent=2, ensure_ascii=False))
        print(f"indexnow: dry-run — {len(urls)} URL(s) would be submitted.")
        return

    req = urllib.request.Request(
        API,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            status = resp.status
    except urllib.error.HTTPError as e:
        die(f"API returned HTTP {e.code}: {e.read()[:300]!r}")
    except Exception as e:
        die(f"API request failed: {e}")

    if status in (200, 202):
        print(f"indexnow: OK — submitted {len(urls)} URL(s) "
              f"(HTTP {status}).")
        for u in urls:
            print(f"  {u}")
    else:
        die(f"API returned unexpected HTTP {status}")


if __name__ == "__main__":
    main()
