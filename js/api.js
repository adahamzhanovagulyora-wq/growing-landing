// Лаб. 15 — Задание 03
export async function requestJSON(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error("HTTP " + response.status);
  }
  return response.json();
}

export function loadJSON(file) {
  return requestJSON("./data/" + file);
}