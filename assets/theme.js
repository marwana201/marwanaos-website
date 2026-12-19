/* MarwanaOS homepage theme bootstrap — runs synchronously in <head> to
   avoid flash-of-wrong-theme. External file keeps CSP strict (no inline JS). */
(function () {
  try {
    var stored = localStorage.getItem("marwanaos-theme");
    var theme = stored === "light" || stored === "dark"
      ? stored
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = "light";
  }
})();
