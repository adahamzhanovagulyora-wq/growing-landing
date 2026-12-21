import { loadJSON } from "./api.js";
import { setProjects } from "./projects.js";
import { setServices } from "./services.js";
import { setReviews } from "./reviews.js";

// Лаб. 15 — Задание 06
const sections = {
  projects: {
    content: document.querySelector("#projects-content"),
    status: document.querySelector("#projects-status"),
    retry: document.querySelector("#projects-retry"),
    empty: "Проекты пока не добавлены."
  },
  services: {
    content: document.querySelector("#services-list"),
    status: document.querySelector("#services-status"),
    retry: document.querySelector("#services-retry"),
    empty: "Услуги пока не добавлены."
  },
  reviews: {
    content: document.querySelector("#reviews-content"),
    status: document.querySelector("#reviews-status"),
    retry: document.querySelector("#reviews-retry"),
    empty: "Отзывов пока нет."
  }
};

function showState(name, state, message = "") {
  const section = sections[name];
  section.status.hidden = state === "success";
  section.status.textContent = message;
  section.retry.hidden = state !== "error";
  section.content.hidden = state !== "success";
}

// Лаб. 15 — Задание 04
function loadContent() {
  return Promise.all([
    loadJSON("projects.json"),
    loadJSON("services.json"),
    loadJSON("reviews.json")
  ]);
}

// Лаб. 15 — Задание 07
let loading = false;

export async function reload() {
  if (loading) return;
  loading = true;
  Object.values(sections).forEach(section => {
    section.retry.disabled = true;
  });
  try {
    Object.keys(sections).forEach(name => showState(name, "loading", "Загрузка..."));
    const [projects, services, reviews] = await loadContent();

    // Лаб. 15 — Задание 05
    setProjects(projects);
    setServices(services);
    setReviews(reviews);

    showState("projects", projects.length === 0 ? "empty" : "success", sections.projects.empty);
    showState("services", services.length === 0 ? "empty" : "success", sections.services.empty);
    showState("reviews", reviews.length === 0 ? "empty" : "success", sections.reviews.empty);
  } catch (err) {
    console.error(err);
    Object.keys(sections).forEach(name =>
      showState(name, "error", "Не удалось загрузить данные: " + err.message));
  } finally {
    loading = false;
    Object.values(sections).forEach(section => {
      section.retry.disabled = false;
    });
  }
}

Object.values(sections).forEach(section => {
  section.retry.addEventListener("click", reload);
});