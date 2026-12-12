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
