import { resolveTheme, type Theme } from "../utils/theme";

const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
const preference = window.matchMedia("(prefers-color-scheme: light)");
let saved: string | null = null;
try { saved = localStorage.getItem("portfolio-theme"); } catch { /* Storage is optional. */ }

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", theme);
  button?.setAttribute("aria-checked", String(theme === "light"));
}

apply(resolveTheme(saved, preference.matches));
button?.addEventListener("click", () => {
  saved = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  apply(saved);
  try { localStorage.setItem("portfolio-theme", saved); } catch { /* Keep the in-memory choice. */ }
});
preference.addEventListener("change", () => {
  if (saved !== "light" && saved !== "dark") apply(resolveTheme(null, preference.matches));
});
