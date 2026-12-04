document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeRadios = document.querySelectorAll('input[name="theme-mode"]');

  const applyTheme = (mode, persist = true) => {
    const resolved = mode === "light" ? "light" : "dark";
    root.setAttribute("data-theme", resolved);
    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute("content", resolved);
    }
    themeRadios.forEach((radio) => {
      radio.checked = radio.value === resolved;
    });
    if (persist) {
      try {
        localStorage.setItem("theo13-theme", resolved);
      } catch (_) {}
    }
  };

  const initialTheme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
  applyTheme(initialTheme, false);

  themeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        applyTheme(radio.value, true);
      }
    });
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "theo13-theme" && (event.newValue === "light" || event.newValue === "dark")) {
      applyTheme(event.newValue, false);
    }
  });
});
