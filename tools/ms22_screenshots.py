# MS-22 screenshot capture — before/after visual evidence.
# Usage: python ms22_screenshots.py <tag>   (tag = before|after)
import os, sys
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8791"
HERE = os.path.dirname(os.path.abspath(__file__))
TAG = sys.argv[1] if len(sys.argv) > 1 else "shot"
OUT = os.path.join(HERE, "..", "docs", "website", "visual-qa", f"ms22-{TAG}")
os.makedirs(OUT, exist_ok=True)

PAGES = [
    "/en/index.html", "/en/download.html", "/en/product.html",
    "/en/roadmap.html", "/en/privacy.html",
    "/nl/index.html", "/nl/download.html",
]
VIEWPORTS = [
    ("d1920", 1920, 1080), ("l1366", 1366, 768), ("t1024", 1024, 768),
    ("t768", 768, 1024), ("m390", 390, 844), ("m360", 360, 800),
]
THEMES = ["light", "dark"]

def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        for theme in THEMES:
            for vw_name, vw, vh in VIEWPORTS:
                pg = b.new_page(viewport={"width": vw, "height": vh},
                                color_scheme=theme)
                for path in PAGES:
                    name = path.strip("/").replace("/", "_").replace(".html", "")
                    try:
                        pg.goto(BASE + path, wait_until="networkidle", timeout=20000)
                        pg.wait_for_timeout(250)
                        fn = os.path.join(OUT, f"{theme[0]}_{vw_name}_{name}.png")
                        pg.screenshot(path=fn)
                    except Exception as e:
                        print("ERR", theme, vw_name, path, str(e)[:100])
                pg.close()
        b.close()
    print("saved ->", OUT)

if __name__ == "__main__":
    main()
