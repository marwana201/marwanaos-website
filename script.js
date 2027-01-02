document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    const closeNav = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    };
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNav));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        closeNav();
        toggle.focus();
      }
    });
  }
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    const syncHeader = () => siteHeader.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();
  }
  document.querySelectorAll("[data-year]").forEach(node => {
    node.textContent = new Date().getFullYear();
  });

  // Screenshot lightbox
  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const img = lightbox.querySelector("img");
    const caption = lightbox.querySelector(".lightbox-caption");
    const open = (trigger) => {
      const src = trigger.dataset.full || trigger.querySelector("img")?.currentSrc || trigger.querySelector("img")?.src;
      const label = trigger.dataset.caption || trigger.querySelector("figcaption")?.textContent || "";
      if (!src) return;
      img.src = src;
      img.alt = label;
      caption.textContent = label;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      lightbox.querySelector("button").focus();
    };
    const close = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      img.removeAttribute("src");
      document.body.classList.remove("no-scroll");
    };
    document.querySelectorAll("[data-lightbox]").forEach(el => {
      el.addEventListener("click", () => open(el));
    });
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target === img) close(); });
    lightbox.querySelector("button").addEventListener("click", close);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lightbox.classList.contains("open")) close(); });
  }
});
/* ---------------------------------------------------------------------------
 * Page-transition module — subtle fade+rise on internal navigations.
 * Complements the directional EN/NL switch (i18n.js): language switches keep
 * their horizontal motion, regular page navs get a calm vertical drift.
 * Deferred script => DOM is parsed; delegation catches dynamically added links.
 * ------------------------------------------------------------------------- */
(function () {
  var reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EXIT_MS = 180;

  /* Enter: only when the previous page flagged a real navigation. */
  var entered = false;
  try {
    entered = sessionStorage.getItem("mw-page-nav") === "1";
    if (entered) sessionStorage.removeItem("mw-page-nav");
  } catch (err) { /* private mode */ }
  if (entered && !reducedMotion) {
    document.documentElement.classList.add("page-enter");
    setTimeout(function () {
      document.documentElement.classList.remove("page-enter");
    }, 520);
  }

  function animatable(a, e) {
    if (reducedMotion) return false;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return false;
    if (a.target && a.target !== "_self") return false;
    if (a.hasAttribute("download") || a.hasAttribute("data-lightbox")) return false;
    if (a.classList.contains("lang-switch-link")) return false; /* i18n.js owns it */
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#" || /^javascript:/i.test(href)) return false;
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return false; }
    if (url.origin !== location.origin) return false;
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    var last = url.pathname.split("/").pop() || "";
    if (/\.[a-z0-9]{2,5}$/i.test(last) && !/\.html?$/i.test(last)) return false; /* assets/downloads */
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return false; /* same-page anchor */
    return true;
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a || !animatable(a, e)) return;
    if (document.documentElement.classList.contains("page-exit")) {
      e.preventDefault();
      return; /* first navigation already in flight */
    }
    e.preventDefault();
    try { sessionStorage.setItem("mw-page-nav", "1"); } catch (err) { /* private mode */ }
    document.documentElement.classList.add("page-exit");
    var href = a.href;
    setTimeout(function () { location.href = href; }, EXIT_MS);
  }, true);
})();
