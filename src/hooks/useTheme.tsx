export function initializeTheme() {
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = localStorage.getItem("theme") || (dark ? "dark" : "light");
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function setTheme(theme: "light" | "dark") {
  localStorage.setItem("theme", theme);
  document.documentElement.classList.remove("dark");
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  }
}

export function currentTheme() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
