const STORAGE_KEY = "theme";

const html = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

function systemTheme() {
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function updateButton(theme) {
  const other = theme === "dark" ? "light" : "dark";

  themeToggle.textContent = other;
  themeToggle.setAttribute("aria-label", `Switch to ${other} theme`);
}

function applyTheme(theme) {
  html.dataset.theme = theme;
  updateButton(theme);
}

let theme = null;
try {
  theme = localStorage.getItem(STORAGE_KEY);
} catch {
  // storage blocked; nothing saved, follow the system
}

if (theme) {
  applyTheme(theme);
} else {
  theme = systemTheme();
  updateButton(theme);
}

themeToggle.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // storage blocked: the switch still works, it just won't remember
  }
});
