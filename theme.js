const STORAGE_KEY = "theme"; // must match the key in the inline script in index.html

const html = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const themeStatus = document.querySelector(".theme-status");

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

let theme = html.dataset.theme || systemTheme();
updateButton(theme);

themeToggle.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  themeStatus.textContent = `${theme} theme on`;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // storage blocked: the switch still works, it just won't remember
  }
});

themeToggle.hidden = false;
