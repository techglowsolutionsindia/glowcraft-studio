/* ==========================================
   GLOWCRAFT STUDIO — GLOBAL JAVASCRIPT
   ========================================== */

(() => {
  "use strict";

  function initNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector("#primary-navigation");

    // Safely skip when navigation markup is absent.
    if (!toggle || !menu) return;

    // Prevent duplicate event listeners.
    if (toggle.dataset.initialized === "true") return;
    toggle.dataset.initialized = "true";

    const mobileQuery = window.matchMedia("(max-width: 768px)");

    toggle.setAttribute("aria-controls", menu.id);
    toggle.setAttribute("aria-expanded", "false");

    function setMenuOpen(open) {
      const shouldOpen = mobileQuery.matches && open;

      menu.classList.toggle("is-open", shouldOpen);
      toggle.setAttribute("aria-expanded", String(shouldOpen));
      toggle.setAttribute(
        "aria-label",
        shouldOpen ? "Close navigation menu" : "Open navigation menu",
      );
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    // Close after selecting a navigation destination.
    menu.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (link) setMenuOpen(false);
    });

    // Escape closes the menu and restores keyboard focus.
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;

      if (toggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    // Close when clicking outside the navigation.
    document.addEventListener("click", (event) => {
      if (!menu.contains(event.target) && !toggle.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    // Restore desktop navigation state.
    function handleViewportChange() {
      setMenuOpen(false);
    }

    mobileQuery.addEventListener("change", handleViewportChange);
  }

  function initCopyrightYear() {
    const yearElements = document.querySelectorAll("[data-current-year]");
    const year = String(new Date().getFullYear());

    yearElements.forEach((element) => {
      element.textContent = year;
    });
  }


/* ==========================================
   BACK-TO-TOP BUTTON STARTED
========================================== */

function initBackToTop() {
  const button = document.createElement("button");

  button.type = "button";
  button.className = "back-to-top";
  button.setAttribute("aria-label", "Back to top");
  button.setAttribute("title", "Back to top");
  button.innerHTML = "&#8593;";

  document.body.appendChild(button);

  const visibilityThreshold = 400;

  function updateButtonVisibility() {
    button.classList.toggle(
      "is-visible",
      window.scrollY > visibilityThreshold
    );
  }

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  window.addEventListener("scroll", updateButtonVisibility, {
    passive: true
  });

  updateButtonVisibility();
}

/* ==========================================
   BACK-TO-TOP BUTTON ENDED
========================================== */

/* ==========================================
   GLOBAL WEBSITE INITIALIZATION STARTED
========================================== */

function initGlobal() {
  initNavigation();
  initCopyrightYear();
  initBackToTop();
}

/* ==========================================
   GLOBAL WEBSITE INITIALIZATION ENDED
========================================== */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGlobal, {
      once: true,
    });
  } else {
    initGlobal();
  }
})();
