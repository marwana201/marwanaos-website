# MS-22 visual audit probe — read-only measurements via Playwright.
# Usage: python ms22_visual_audit.py [light|dark] [tag]
import json, sys, os
sys.stdout.reconfigure(encoding="utf-8")
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8791"
HERE = os.path.dirname(os.path.abspath(__file__))

ROOT = ["index", "product", "educators", "community", "download",
        "getting-started", "privacy", "roadmap"]
LEARN = ["index", "start", "visualizations", "whiteboard-basics"]
LESSONS_EN = ["index", "angles-geometric-reasoning", "exploring-data",
              "functions-and-graphs", "linear-relationships",
              "pythagorean-theorem", "solving-linear-equations"]
LESSONS_NL = ["index", "data-ontdekken", "functies-en-grafieken",
              "hoeken-en-meetkundige-redeneren", "lineaire-verbanden",
              "lineaire-vergelijkingen-oplossen", "stelling-van-pythagoras"]

def pages():
    out = []
    for lang in ("en", "nl"):
        lessons = LESSONS_EN if lang == "en" else LESSONS_NL
        for name in ROOT:
            out.append(f"/{lang}/{name}.html")
        for name in LEARN:
            out.append(f"/{lang}/learn/{name}.html")
        for name in lessons:
            out.append(f"/{lang}/lessons/{name}.html")
    return out

PAGES = pages()
VIEWPORTS = [
    (1920, 1080), (1536, 864), (1366, 768), (1280, 800), (1200, 800),
    (1024, 768), (768, 1024), (390, 844), (360, 800),
]

JS = r"""
() => {
  const out = {overflow: null, navcta: null, clipped: [], buttons: []};
  const de = document.documentElement;
  out.overflow = {scrollW: de.scrollWidth, clientW: de.clientWidth,
                  innerW: window.innerWidth,
                  hOverflow: de.scrollWidth > de.clientWidth + 1};
  const cta = document.querySelector('.primary-nav .nav-cta, nav .nav-cta');
  if (cta) {
    const r = cta.getBoundingClientRect();
    const cs = getComputedStyle(cta);
    let lines = 1;
    try {
      const range = document.createRange();
      range.selectNodeContents(cta);
      const rects = [...range.getClientRects()].filter(x => x.width > 0);
      if (rects.length) {
        const tops = new Set(rects.map(x => Math.round(x.top)));
        lines = tops.size;
      }
    } catch(e) {}
    const nav = cta.closest('nav');
    const nr = nav ? nav.getBoundingClientRect() : null;
    out.navcta = {text: cta.textContent.trim(), w: Math.round(r.width),
                  h: Math.round(r.height), lines,
                  fontSize: cs.fontSize, whiteSpace: cs.whiteSpace,
                  navH: nr ? Math.round(nr.height) : null,
                  visible: r.width > 0 && r.height > 0};
  }
  document.querySelectorAll('h1,h2,h3,p,li,a,span,button,summary,figcaption,td,th').forEach(el => {
    if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      if (r.width > 0 && r.height > 0 && el.textContent.trim().length > 3
          && cs.overflow !== 'visible') {
        out.clipped.push({tag: el.tagName, cls: (el.className||'').toString().slice(0,60),
                          text: el.textContent.trim().slice(0,60),
                          sw: el.scrollWidth, cw: el.clientWidth});
      }
    }
  });
  out.clipped = out.clipped.slice(0, 12);
  document.querySelectorAll('.button, .nav-cta, .menu-toggle').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width > 0) out.buttons.push({cls: (el.className||'').toString().slice(0,50),
      text: el.textContent.trim().slice(0,40), w: Math.round(r.width), h: Math.round(r.height)});
  });
  return out;
}
"""

def main():
    theme = sys.argv[1] if len(sys.argv) > 1 else "light"
    tag = sys.argv[2] if len(sys.argv) > 2 else theme
    color_scheme = "dark" if theme == "dark" else "light"
    results = {}
    with sync_playwright() as p:
        b = p.chromium.launch()
        for vw, vh in VIEWPORTS:
            pg = b.new_page(viewport={"width": vw, "height": vh},
                            color_scheme=color_scheme)
            for path in PAGES:
                try:
                    pg.goto(BASE + path, wait_until="networkidle", timeout=20000)
                    pg.wait_for_timeout(200)
                    data = pg.evaluate(JS)
                    results[f"{vw}x{vh} {path}"] = data
                except Exception as e:
                    results[f"{vw}x{vh} {path}"] = {"error": str(e)[:120]}
            pg.close()
        b.close()
    outpath = os.path.join(HERE, f"ms22_audit_{tag}.json")
    with open(outpath, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=1)
    n_err = sum(1 for v in results.values() if "error" in v)
    print(f"pages={len(PAGES)} viewports={len(VIEWPORTS)} loads={len(results)} errors={n_err}")
    print(f"saved -> {outpath}")
    for k, v in results.items():
        if "error" in v:
            print("ERR", k, v["error"]); continue
        flags = []
        if v["overflow"]["hOverflow"]:
            flags.append(f"H-OVERFLOW sw={v['overflow']['scrollW']} cw={v['overflow']['clientW']}")
        nc = v.get("navcta")
        if nc and nc["visible"] and nc["lines"] > 1:
            flags.append(f"NAVCTA-WRAP lines={nc['lines']} h={nc['h']} '{nc['text']}'")
        if v["clipped"]:
            flags.append(f"CLIPPED x{len(v['clipped'])}: " + "; ".join(
                f"{c['tag']}.{c['cls'][:25]} '{c['text'][:30]}'" for c in v["clipped"][:3]))
        if flags:
            print(k, "->", " | ".join(flags))

if __name__ == "__main__":
    main()
