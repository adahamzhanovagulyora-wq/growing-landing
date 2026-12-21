// Лаб. 14 — Задание 03
export function loadTheme() {
  return localStorage.getItem("theme") === "dark";
}

export function saveTheme(dark) {
  localStorage.setItem("theme", dark ? "dark" : "light");
}

// Лаб. 14 — Задание 04
export function loadFilters() {
  return JSON.parse(localStorage.getItem("filters") ?? "{}");
}

export function saveFilters(filters) {
  localStorage.setItem("filters", JSON.stringify(filters));
}

// Лаб. 14 — Задание 05
export function loadDraft() {
  return localStorage.getItem("draft") ?? "";
}

export function saveDraft(text) {
  localStorage.setItem("draft", text);
}

export function removeDraft() {
  localStorage.removeItem("draft");
}

// Лаб. 14 — Задание 06
export function countVisit() {
  const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
  sessionStorage.setItem("visits", String(visits));
  return visits;
}

// Лаб. 14 — Задание 07
export function loadFavorites() {
  return JSON.parse(localStorage.getItem("favorites") ?? "[]");
}

export function saveFavorites(favorites) {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}