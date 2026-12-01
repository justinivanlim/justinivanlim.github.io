document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeRadios = document.querySelectorAll('input[name="theme-mode"]');
  const checkboxes = document.querySelectorAll(".check-input");
  const progressBar = document.getElementById("checklist-progress");
  const countLabel = document.getElementById("checklist-count");
  const takeaway = document.getElementById("checklist-takeaway");
  const resetButton = document.getElementById("checklist-reset");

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

  /* Return focus to the mention trigger when closing a native popover via its Close button */
  let lastTrigger = null;
  document.querySelectorAll(".mention-trigger[popovertarget]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      lastTrigger = trigger;
    });
  });

  document.querySelectorAll(".popover-close[popovertarget]").forEach((closeBtn) => {
    closeBtn.addEventListener("click", () => {
      const targetId = closeBtn.getAttribute("popovertarget");
      const matchingTrigger =
        lastTrigger && lastTrigger.getAttribute("popovertarget") === targetId
          ? lastTrigger
          : document.querySelector(`.mention-trigger[popovertarget="${targetId}"]`);
      if (matchingTrigger) {
        requestAnimationFrame(() => matchingTrigger.focus());
      }
    });
  });

  /* Fallback for browsers lacking CSS :has() */
  if (!CSS.supports("selector(:has(*))")) {
    const reframeSwitcher = document.querySelector(".reframe-switcher");
    const frameRadios = document.querySelectorAll('input[name="narrative-frame"]');
    const syncFrame = () => {
      if (!reframeSwitcher) return;
      const checked = document.querySelector('input[name="narrative-frame"]:checked');
      reframeSwitcher.classList.toggle("is-old", !checked || checked.value === "old");
      reframeSwitcher.classList.toggle("is-new", checked && checked.value === "new");
    };
    frameRadios.forEach((r) => r.addEventListener("change", syncFrame));
    syncFrame();

    const flagsModule = document.querySelector(".flags-module");
    const lensRadios = document.querySelectorAll('input[name="flag-lens"]');
    const syncLens = () => {
      if (!flagsModule) return;
      const checked = document.querySelector('input[name="flag-lens"]:checked');
      const val = checked ? checked.value : "all";
      flagsModule.classList.remove("lens-dignity", "lens-conscience", "lens-friendship");
      if (val !== "all") {
        flagsModule.classList.add(`lens-${val}`);
      }
    };
    lensRadios.forEach((r) => r.addEventListener("change", syncLens));
    syncLens();
  }

  /* 6-item practical discernment checklist progress and live reflection takeaway */
  const TAKEAWAYS = {
    empty: "Start your reflection: Select any discernment standard above to check where an online-born relationship stands.",
    early: "Early reflection (1 to 2 checked): A healthy relationship cannot stay hidden behind avatars or run on escapism and dependency, which M. Scott Peck warns is a form of \"anti-love\" that traps people instead of freeing them.",
    mid: "Growing clarity (3 to 5 checked): Never knowing everything about another person is simply part of the human condition, regardless of whether two people meet in a game or in person.",
    full: "Grounded commitment (6 of 6 checked): Because every human partner remains a mystery who can never be fully known in advance, trust comes from choosing faithful, unmasked commitment to another person's true self, rather than demanding risk-free certainty or rejecting online beginnings."
  };

  const updateChecklist = () => {
    if (!progressBar || !countLabel || !takeaway) return;
    const total = checkboxes.length;
    let checked = 0;
    checkboxes.forEach((box) => {
      if (box.checked) {
        checked += 1;
      }
    });

    progressBar.value = checked;
    countLabel.textContent = `${checked} of ${total} checked`;

    if (checked === 0) {
      takeaway.textContent = TAKEAWAYS.empty;
    } else if (checked < 3) {
      takeaway.textContent = TAKEAWAYS.early;
    } else if (checked < total) {
      takeaway.textContent = TAKEAWAYS.mid;
    } else {
      takeaway.textContent = TAKEAWAYS.full;
    }
  };

  checkboxes.forEach((box) => {
    box.addEventListener("change", updateChecklist);
  });

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      checkboxes.forEach((box) => {
        box.checked = false;
      });
      updateChecklist();
    });
  }

  updateChecklist();
});
