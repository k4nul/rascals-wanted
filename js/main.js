const hacking_lines = [
  {
    text: "connect rascals-wanted://office-system",
    type: "normal",
    progress: 8,
  },
  {
    text: "handshake accepted from anonymous_rascal",
    type: "success",
    progress: 14,
  },
  {
    text: "bypass boring_meeting_firewall...",
    type: "warning",
    progress: 22,
  },
  {
    text: "scan stress_level --target=new_employee",
    type: "normal",
    progress: 31,
  },
  {
    text: "detected: 업무압박 / 상사눈치 / 반복되는회사생활",
    type: "danger",
    progress: 43,
  },
  {
    text: "extract hidden desire: harmless_rebellion",
    type: "normal",
    progress: 52,
  },
  {
    text: "inject mission_core: prank_strategy",
    type: "success",
    progress: 61,
  },
  {
    text: "load departments: 장난전략부, 암호해독부, 도주훈련부",
    type: "normal",
    progress: 72,
  },
  {
    text: "decrypt codename seed...",
    type: "warning",
    progress: 80,
  },
  {
    text: "render ascii signature: RASCALS",
    type: "success",
    progress: 88,
  },
  {
    text: "grant permission: villain_mode",
    type: "success",
    progress: 96,
  },
  {
    text: "ACCESS GRANTED. welcome to Rascals Wanted.",
    type: "success",
    progress: 100,
  },
];

/**
 * @param {number} milliseconds
 * @returns {Promise<void>}
 */
function wait(milliseconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, milliseconds);
  });
}

/**
 * @param {HTMLElement} log_element
 * @param {string} text
 * @param {string} type
 * @returns {void}
 */
function append_hack_line(log_element, text, type) {
  const line = document.createElement("p");

  line.className = `hack_log_line is_typing is_${type}`;
  line.textContent = text;

  log_element.appendChild(line);
  log_element.scrollTop = log_element.scrollHeight;

  setTimeout(function () {
    line.classList.remove("is_typing");
  }, 240);
}

/**
 * @param {number} progress
 * @returns {void}
 */
function update_access_meter(progress) {
  const access_meter_bar = document.querySelector("#access_meter_bar");
  const access_meter_text = document.querySelector("#access_meter_text");

  if (!access_meter_bar || !access_meter_text) {
    return;
  }

  access_meter_bar.style.width = `${progress}%`;
  access_meter_text.textContent = `${progress}%`;
}

/**
 * @returns {void}
 */
function reset_hacking_overlay() {
  const hack_log = document.querySelector("#hack_log");
  const hack_command = document.querySelector("#hack_command");
  const hack_panel_status = document.querySelector("#hack_panel_status");
  const rascals_ascii = document.querySelector("#rascals_ascii");

  if (hack_log) {
    hack_log.innerHTML = "";
  }

  if (hack_command) {
    hack_command.textContent = "executing villain_mode_boot.sequence";
  }

  if (hack_panel_status) {
    hack_panel_status.textContent = "BOOTING";
  }

  if (rascals_ascii) {
    rascals_ascii.classList.remove("is_visible");
  }

  update_access_meter(0);
}

/**
 * @returns {Promise<void>}
 */
async function play_hacking_sequence() {
  const villain_overlay = document.querySelector("#villain_overlay");
  const hack_log = document.querySelector("#hack_log");
  const hack_command = document.querySelector("#hack_command");
  const hack_panel_status = document.querySelector("#hack_panel_status");
  const rascals_ascii = document.querySelector("#rascals_ascii");

  if (
    !villain_overlay ||
    !hack_log ||
    !hack_command ||
    !hack_panel_status ||
    !rascals_ascii
  ) {
    return;
  }

  reset_hacking_overlay();

  villain_overlay.classList.remove("is_closing");
  villain_overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("villain_booting");

  await wait(350);

  for (const line of hacking_lines) {
    append_hack_line(hack_log, line.text, line.type);
    update_access_meter(line.progress);

    if (line.text.includes("render ascii")) {
      rascals_ascii.classList.add("is_visible");
      hack_command.textContent = "rendering ./rascals_ascii --glitch=true";
    }

    await wait(line.progress > 85 ? 320 : 230);
  }

  hack_panel_status.textContent = "ACCESS GRANTED";
  hack_command.textContent = "villain mode successfully applied";

  await wait(900);

  villain_overlay.classList.add("is_closing");

  await wait(520);

  document.body.classList.remove("villain_booting");
  document.body.classList.add("villain_mode");

  villain_overlay.classList.remove("is_closing");
  villain_overlay.setAttribute("aria-hidden", "true");

  document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" });
}

/**
 * @returns {void}
 */
function disable_villain_mode() {
  document.body.classList.remove("villain_mode");
  document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" });
}

/**
 * @returns {void}
 */
function init_villain_mode_toggle() {
  const villain_mode_button = document.querySelector("#villain_mode_button");

  if (!villain_mode_button) {
    return;
  }

  villain_mode_button.addEventListener("click", async function () {
    const is_villain_mode = document.body.classList.contains("villain_mode");
    const is_booting = document.body.classList.contains("villain_booting");

    if (is_booting) {
      return;
    }

    if (is_villain_mode) {
      disable_villain_mode();
      villain_mode_button.classList.remove("is_active");
      villain_mode_button.setAttribute("aria-pressed", "false");
      villain_mode_button.textContent = "Villain Mode";
      return;
    }

    villain_mode_button.classList.add("is_active");
    villain_mode_button.setAttribute("aria-pressed", "true");
    villain_mode_button.textContent = "Normal Mode";

    await play_hacking_sequence();
  });
}

init_villain_mode_toggle();