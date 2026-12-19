/* MarwanaOS — theme toggle wiring (all pages with a .theme-toggle). */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const sync = () => {
    const dark = root.dataset.theme === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    const label = toggle.querySelector(".theme-label");
    if (label) label.textContent = toggle.dataset[dark ? "labelDark" : "labelLight"] || (dark ? "Dark" : "Light");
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
});
