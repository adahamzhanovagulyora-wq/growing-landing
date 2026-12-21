import { loadTheme, saveTheme } from "./storage.js";

export function initTheme() {
  // Лаб. 11 — Задание 2
  const themeBtn = document.querySelector(".theme-toggle");
  console.log(themeBtn);

  // Лаб. 11 — Задание 3
  themeBtn.addEventListener("click", (event) => {
    console.log(event.type, event.target);
  });

  // Лаб. 14 — Задание 03
  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute(
      "aria-label",
      dark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
    );
  }
  applyTheme(loadTheme());
  themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    saveTheme(dark);
  });
}