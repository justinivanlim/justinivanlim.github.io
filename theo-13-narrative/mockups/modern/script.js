document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeRadios = document.querySelectorAll('input[name="theme-mode"]');
  const checkboxes = document.querySelectorAll(".check-input");
  const progressBar = document.getElementById("checklist-progress");
  const countLabel = document.getElementById("checklist-count");
  const takeaway = document.getElementById("checklist-takeaway");
  const resetButton = document.getElementById("checklist-reset");

  const updateTheme = (mode) => {
    root.setAttribute("data-theme", mode);
  };

  themeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        updateTheme(radio.value);
      }
    });
  });

  const updateChecklist = () => {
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
      takeaway.textContent = "Select any statement above to preview how reflection feedback updates here.";
    } else if (checked < 3) {
      takeaway.textContent = "Early reflection checkpoint placeholder: a few habits are marked for closer attention.";
    } else if (checked < total) {
      takeaway.textContent = "Midpoint reflection checkpoint placeholder: several habits are active in your review.";
    } else {
      takeaway.textContent = "Full reflection checkpoint placeholder: all six discernment prompts are checked.";
    }
  };

  checkboxes.forEach((box) => {
    box.addEventListener("change", updateChecklist);
  });

  resetButton.addEventListener("click", () => {
    checkboxes.forEach((box) => {
      box.checked = false;
    });
    updateChecklist();
  });

  updateChecklist();
});