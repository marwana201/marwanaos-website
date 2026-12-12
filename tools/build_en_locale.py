#!/usr/bin/env python3
"""WP-WEB-13: generate en/ locale pages from the root English pages.

The root pages remain the English source of truth. This script produces
static mirrors under en/ with locale-correct head metadata (lang,
canonical, hreflang en+nl+x-default, og:locale, JSON-LD urls) and
rewritten links (clean locale URLs, absolute asset paths), plus the
language-switcher mount and the i18n runtime.

NL pages are hand-translated under nl/ and are NOT generated here.

Usage: python tools/build_en_locale.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://marwanaos-website.pages.dev"
OUT = ROOT / "en"

# slug -> (source file, page-key in routes.json)
PAGES = {
    "index.html": ("home", "/en/"),
    "product.html": ("product", "/en/product"),
    "educators.html": ("educators", "/en/educators"),
    "community.html": ("community", "/en/community"),
    "download.html": ("download", "/en/download"),
    "getting-started.html": ("getting-started", "/en/getting-started"),
    "privacy.html": ("privacy", "/en/privacy"),
}
# root file -> locale slug path segment (for link rewriting)
LINKMAP = {
    "index.html": "/en/",
    "product.html": "/en/product",
    "educators.html": "/en/educators",
    "community.html": "/en/community",
    "download.html": "/en/download",
    "getting-started.html": "/en/getting-started",
    "privacy.html": "/en/privacy",
}
NL_LINKMAP = {k: v.replace("/en/", "/nl/") for k, v in LINKMAP.items()}


def rewrite_links(html: str, linkmap: dict) -> str:
    def sub(m):
        href = m.group(1)
        if href in linkmap:
            return f'href="{linkmap[href]}"'
        # .html with hash, e.g. product.html#marwanai
        base, sep, frag = href.partition("#")
        if sep and base in linkmap:
            return f'href="{linkmap[base]}#{frag}"'
        if href.startswith(("assets/", "styles.css", "script.js")):
            return f'href="/{href}"'
        return m.group(0)

    html = re.sub(r'href="([^"]+)"', sub, html)
    # absolute-ize asset/script/img srcs
    html = re.sub(r'\bsrc="(assets/[^"]+)"', r'src="/\1"', html)
    html = re.sub(r'\bsrc="(script\.js)"', r'src="/\1"', html)
    return html


def fix_head(html: str, slug: str, loc_url: str, other_url: str) -> str:
    loc = "en"
    html = html.replace('<html lang="en">', f'<html lang="{loc}">')
    # canonical + og:url -> locale URL
    html = re.sub(
        r'<link rel="canonical" href="[^"]+">',
        f'<link rel="canonical" href="{BASE}{loc_url}">', html)
    html = re.sub(
        r'<meta property="og:url" content="[^"]+">',
        f'<meta property="og:url" content="{BASE}{loc_url}">', html)
    html = html.replace('property="og:locale" content="en_US"',
                        'property="og:locale" content="en_US"')
    # hreflang block before </head>
    hreflang = (
        f'<link rel="alternate" hreflang="en" href="{BASE}{loc_url}">\n'
        f'<link rel="alternate" hreflang="nl" href="{BASE}{other_url}">\n'
        f'<link rel="alternate" hreflang="x-default" href="{BASE}{loc_url}">\n'
    )
    html = html.replace("</head>", hreflang + "</head>", 1)
    # JSON-LD: SoftwareApplication.url -> locale page; Org/WebSite -> /en/
    html = re.sub(
        r'"url": "' + re.escape(BASE) + r'/",(\s*"downloadUrl")',
        f'"url": "{BASE}{loc_url}",\\1', html)
    html = html.replace(f'"url": "{BASE}/"', f'"url": "{BASE}/en/"')
    html = html.replace(f'"downloadUrl": "{BASE}/download"',
                        f'"downloadUrl": "{BASE}/en/download"')
    # i18n runtime (defer, after styles)
    html = html.replace(
        '<script src="/script.js" defer></script>',
        '<script src="/script.js" defer></script>\n'
        '  <script src="/assets/i18n/i18n.js" defer></script>')
    # language switcher mount inside nav-wrap, after </nav>
    mount = (f'<div class="lang-switch-mount" data-lang-switch '
             f'data-page="{slug}"></div>')
    html = html.replace("</nav>", f"</nav>\n        {mount}", 1)
    return html


def main() -> int:
    OUT.mkdir(exist_ok=True)
    made = []
    for fname, (slug, loc_url) in PAGES.items():
        src = (ROOT / fname).read_text(encoding="utf-8")
        nl_url = loc_url.replace("/en/", "/nl/")
        html = rewrite_links(src, LINKMAP)
        html = fix_head(html, slug, loc_url, nl_url)
        dest = OUT / ("index.html" if fname == "index.html" else fname)
        dest.write_text(html, encoding="utf-8")
        made.append(str(dest.relative_to(ROOT)))
    print("generated:", *made, sep="\n  ")
    return 0


if __name__ == "__main__":
    sys.exit(main())
