/**
 * @returns {void}
 */
function init_villain_mode_toggle() {
  const villain_mode_button = document.querySelector("#villain_mode_button");
  const villain_terminal = document.querySelector("#villain_terminal");

  if (!villain_mode_button || !villain_terminal) {
    return;
  }

  villain_mode_button.addEventListener("click", function () {
    const is_villain_mode = document.body.classList.toggle("villain_mode");

    villain_mode_button.classList.toggle("is_active", is_villain_mode);
    villain_mode_button.setAttribute("aria-pressed", String(is_villain_mode));
    villain_terminal.setAttribute("aria-hidden", String(!is_villain_mode));

    if (is_villain_mode) {
      villain_terminal.scrollIntoView({ behavior: "smooth" });
      villain_mode_button.textContent = "Normal Mode";
      return;
    }

    document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" });
    villain_mode_button.textContent = "Villain Mode";
  });
}

init_villain_mode_toggle();