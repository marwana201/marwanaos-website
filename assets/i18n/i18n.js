/* MarwanaOS i18n runtime — WP-WEB-12.
 * Loads the catalog matching <html lang> (fallback: en), exposes
 * window.MarwanaI18n.t(key), fills [data-i18n] nodes, reports missing
 * keys, and powers the language switcher via routes.json.
 * No cookies, no tracking, no external requests. */
(function () {
  "use strict";

  var BASE = "/assets/i18n/";
  var LANG = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
  var catalogs = {};
  var missing = {};

  function lookup(cat, key) {
    var node = cat;
    var parts = key.split(".");
    for (var i = 0; i < parts.length; i++) {
      if (node == null || typeof node !== "object") return undefined;
      node = node[parts[i]];
    }
    return typeof node === "string" ? node : undefined;
  }

  function loadJson(url) {
    return fetch(url, { credentials: "same-origin" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  function t(key) {
    var v = lookup(catalogs[LANG], key);
    if (v === undefined && LANG !== "en") v = lookup(catalogs.en, key);
    if (v === undefined) {
      if (!missing[key]) {
        missing[key] = true;
        if (window.console && console.warn) {
          console.warn("[i18n] missing key: " + key + " (lang " + LANG + ")");
        }
      }
      return key;
    }
    return v;
  }

  function fillStatic() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
  }

  /* Language switcher: renders into every [data-lang-switch] mount.
   * Links only to locales that actually have a route for the current
   * page (routes.json + data-page attribute or path inference). */
  var routes = null;
  function currentPageKey() {
    var mount = document.querySelector("[data-lang-switch]");
    if (mount && mount.getAttribute("data-page")) return mount.getAttribute("data-page");
    var path = location.pathname.replace(/\/+$/, "") || "/";
    if (!routes) return null;
    for (var slug in routes.pages) {
      var p = routes.pages[slug];
      for (var loc in p) {
        var u = p[loc] && p[loc].url;
        if (u && (u === path || u === path + "/" || u.replace(/\/+$/, "") === path)) return slug;
      }
    }
    return null;
  }

  /* Language-switch transition: fade + directional slide out on click,
   * matching slide-in on the next page. Flag lives in sessionStorage so
   * a plain refresh or normal navigation never animates. */
  var reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function langDir(targetLoc) {
    var locales = (routes && routes._meta && routes._meta.locales) || [];
    var from = locales.indexOf(LANG), to = locales.indexOf(targetLoc);
    if (from === -1 || to === -1 || from === to) return "fwd";
    return to > from ? "fwd" : "back";
  }

  function onLangNavigate(e, a) {
    if (reducedMotion || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
        e.button !== 0) return; /* let the browser handle it natively */
    e.preventDefault();
    var dir = langDir(a.getAttribute("hreflang") || "");
    try { sessionStorage.setItem("mw-lang-nav", dir); } catch (err) { /* private mode */ }
    document.documentElement.classList.add("lang-exit", "dir-" + dir);
    setTimeout(function () { location.href = a.href; }, 190);
  }

  (function enterTransition() {
    var dir = null;
    try {
      dir = sessionStorage.getItem("mw-lang-nav");
      if (dir) sessionStorage.removeItem("mw-lang-nav");
    } catch (err) { /* private mode */ }
    if (!dir || reducedMotion) return;
    document.documentElement.classList.add("lang-enter", "dir-" + dir);
    setTimeout(function () {
      document.documentElement.classList.remove("lang-enter", "dir-" + dir);
    }, 480);
  })();

  function renderSwitcher() {
    var mounts = document.querySelectorAll("[data-lang-switch]");
    if (!mounts.length || !routes) return;
    var slug = currentPageKey();
    mounts.forEach(function (mount) {
      mount.textContent = "";
      var nav = document.createElement("nav");
      nav.className = "lang-switch";
      nav.setAttribute("aria-label", t("common.language_label"));
      var added = 0;
      routes._meta.locales.forEach(function (loc) {
        var entry = slug && routes.pages[slug] ? routes.pages[slug][loc] : null;
        if (!entry) return; /* only link locales that exist for this page */
        var a = document.createElement("a");
        a.className = "lang-switch-link" + (loc === LANG ? " is-current" : "");
        a.href = entry.url;
        a.setAttribute("hreflang", loc);
        a.setAttribute("lang", loc);
        if (loc === LANG) a.setAttribute("aria-current", "true");
        a.textContent = loc === "en" ? "EN" : "NL";
        a.setAttribute("title", t("common.switch_to." + loc));
        if (loc !== LANG) {
          a.addEventListener("click", function (e) { onLangNavigate(e, a); });
        }
        nav.appendChild(a);
        added++;
      });
      if (added > 1) mount.appendChild(nav);
    });
  }

  window.MarwanaI18n = {
    lang: LANG,
    t: t,
    missing: function () { return Object.keys(missing); },
    ready: Promise.all([
      loadJson(BASE + "routes.json").then(function (r) { routes = r; }),
      loadJson(BASE + LANG + ".json").then(function (c) { catalogs[LANG] = c || {}; }),
      LANG !== "en"
        ? loadJson(BASE + "en.json").then(function (c) { catalogs.en = c || {}; })
        : Promise.resolve()
    ]).then(function () {
      if (!catalogs.en && catalogs[LANG]) catalogs.en = catalogs[LANG];
      fillStatic();
      renderSwitcher();
    })
  };
})();
