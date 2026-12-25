(function () {
  "use strict";

  var storageKey = "portfolio-theme";
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function setTheme(theme, save) {
    var next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);

    if (toggle) {
      var isDark = next === "dark";
      toggle.textContent = isDark ? "Light" : "Dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }

    if (save) {
      try {
        localStorage.setItem(storageKey, next);
      } catch (e) {}
    }
  }

  setTheme(root.getAttribute("data-theme") || "light", false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      setTheme(current === "dark" ? "light" : "dark", true);
    });
  }

  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
