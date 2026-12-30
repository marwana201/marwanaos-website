/* MarwanaOS — theme toggle wiring (all pages with a .theme-toggle). */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const actionLabel = (dark) => {
    const i18n = window.MarwanaI18n;
    const key = dark ? "common.theme_switch_to_light" : "common.theme_switch_to_dark";
    const v = i18n && i18n.t ? i18n.t(key) : null;
    if (v && v !== key) return v;
    return dark ? "Switch to light theme" : "Switch to dark theme";
  };
  const sync = () => {
    const dark = root.dataset.theme === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    const label = toggle.querySelector(".theme-label");
    if (label) label.textContent = toggle.dataset[dark ? "labelDark" : "labelLight"] || (dark ? "Dark" : "Light");
    const action = actionLabel(dark);
    toggle.setAttribute("aria-label", action);
    toggle.setAttribute("title", action);
    if (meta) meta.setAttribute("content", dark ? "#0f1824" : "#f6f8fb");
  };
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    root.classList.add("theme-switching");
    setTimeout(() => root.classList.remove("theme-switching"), 550);
    try { localStorage.setItem("marwanaos-theme", next); } catch (e) {}
    sync();
  });
  sync();
  const i18n = window.MarwanaI18n;
  if (i18n && i18n.ready && typeof i18n.ready.then === "function") i18n.ready.then(sync);
});
