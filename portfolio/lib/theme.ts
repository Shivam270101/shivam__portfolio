import type { ThemeMode } from "@/types/portfolio";

export const THEME_STORAGE_KEY = "portfolio-theme";

/** Inline script string executed in <head> before paint to prevent theme flash. */
export const THEME_INIT_SCRIPT = `document.documentElement.dataset.theme = localStorage.getItem('${THEME_STORAGE_KEY}') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')`;

export function toggleDocumentTheme(): ThemeMode {
  const current = document.documentElement.dataset.theme;
  const nextTheme: ThemeMode = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  return nextTheme;
}
