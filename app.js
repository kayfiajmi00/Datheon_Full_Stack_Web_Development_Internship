const root = document.documentElement;

const themeToggle = document.getElementById("theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeColor.content = theme === "dark" ? "#1b2a22" : "#c9d9c5";
}

applyTheme(root.dataset.theme || "light");

themeToggle.addEventListener("click", () => {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage is blocked. The choice still applies to this visit.
  }
});

const menuToggle = document.getElementById("menu-toggle");
const navPanel = document.getElementById("nav-panel");

function setMenu(open) {
  navPanel.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "Close" : "Menu";
}

menuToggle.addEventListener("click", () => setMenu(!navPanel.classList.contains("is-open")));
navPanel.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navPanel.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

const scheduler = document.getElementById("scheduler");
const lanes = [...scheduler.querySelectorAll("[data-pid]")];
const axis = document.getElementById("axis");
const runOrder = document.getElementById("run-order");

function readField(lane, name) {
  const input = lane.querySelector(`[data-field="${name}"]`);
  const value = Math.round(Number(input.value));
  if (input.value === "" || Number.isNaN(value)) return Number(input.defaultValue);
  return Math.min(Number(input.max), Math.max(Number(input.min), value));
}

function renderSchedule() {
  const algorithm = scheduler.querySelector('[name="algorithm"]:checked').value;
  const processes = lanes.map((lane) => ({
    pid: Number(lane.dataset.pid),
    arrival: readField(lane, "arrival"),
    burst: readField(lane, "burst"),
  }));
  const { segments, averages } = schedule(algorithm, processes);
  const total = segments[segments.length - 1].end;
  const percent = (value) => `${(value / total) * 100}%`;

  for (const lane of lanes) {
    const pid = Number(lane.dataset.pid);
    const bars = segments
      .filter((segment) => segment.pid === pid)
      .map((segment) => {
        const bar = document.createElement("span");
        bar.className = "bar";
        bar.style.left = percent(segment.start);
        bar.style.width = percent(segment.end - segment.start);
        bar.style.animationDelay = `${(segment.start / total) * 500}ms`;
        return bar;
      });
    lane.querySelector(".track").replaceChildren(...bars);
  }

  const step = [1, 2, 5, 10].find((size) => total / size <= 10);
  const ticks = [];
  for (let time = 0; time <= total; time += step) {
    const tick = document.createElement("span");
    tick.textContent = time;
    tick.style.left = percent(time);
    ticks.push(tick);
  }
  axis.replaceChildren(...ticks);
  scheduler.style.setProperty("--step", percent(step));

  for (const [name, value] of Object.entries(averages)) {
    document.getElementById(`metric-${name}`).textContent = value.toFixed(2);
  }
  runOrder.textContent = `Run order: ${segments.map((s) => `P${s.pid} from ${s.start} to ${s.end}`).join(", ")}.`;
}

scheduler.addEventListener("input", renderSchedule);
scheduler.addEventListener("focusout", (event) => {
  const { field } = event.target.dataset;
  if (field) event.target.value = readField(event.target.closest("[data-pid]"), field);
});
renderSchedule();

const copyButton = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");
let copyTimer;

copyButton.addEventListener("click", async () => {
  let message = "Copied";
  try {
    await navigator.clipboard.writeText("kayfiajmi@gmail.com");
  } catch {
    message = "Couldn’t copy";
  }
  copyButton.textContent = message;
  copyStatus.textContent = message;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copyButton.textContent = "Copy email";
    copyStatus.textContent = "";
  }, 2000);
});

document.getElementById("year").textContent = new Date().getFullYear();
