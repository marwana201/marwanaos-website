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