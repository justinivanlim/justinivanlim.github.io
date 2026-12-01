(() => {
  const checkboxes = Array.from(
    document.querySelectorAll('.checklist-fieldset input[type="checkbox"]')
  );
  const progressBar = document.getElementById('checklist-progress');
  const countEl = document.getElementById('checklist-count');
  const takeawayEl = document.getElementById('checklist-takeaway');
  const resetBtn = document.getElementById('checklist-reset');

  if (!checkboxes.length || !progressBar || !countEl || !takeawayEl || !resetBtn) {
    return;
  }

  const total = checkboxes.length;

  function updateChecklist() {
    const checked = checkboxes.filter((box) => box.checked).length;
    progressBar.value = checked;
    progressBar.textContent = `${checked} of ${total}`;
    countEl.textContent = `${checked} of ${total} checked`;

    if (checked === 0) {
      takeawayEl.textContent =
        'Placeholder reflection note: Check any items above to preview how a calm takeaway summary updates.';
    } else if (checked <= 2) {
      takeawayEl.textContent =
        'Placeholder reflection note (early stage): Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
    } else if (checked <= 4) {
      takeawayEl.textContent =
        'Placeholder reflection note (midpoint): Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';
    } else {
      takeawayEl.textContent =
        'Placeholder reflection note (full reflection): Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.';
    }
  }

  checkboxes.forEach((box) => {
    box.addEventListener('change', updateChecklist);
  });

  resetBtn.addEventListener('click', () => {
    checkboxes.forEach((box) => {
      box.checked = false;
    });
    updateChecklist();
  });

  updateChecklist();
})();