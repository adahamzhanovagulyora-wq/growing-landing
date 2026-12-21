import { loadFilters, saveFilters, loadFavorites, saveFavorites } from "./storage.js";

const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countElement = document.querySelector("#count");
const projectsList = document.querySelector("#projects-list");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const searchInput = document.querySelector("#project-search");
const searchClear = document.querySelector("#search-clear");
const favoritesButton = document.querySelector("#favorites-toggle");
const favoritesCount = document.querySelector("#favorites-count");

let projects = [];
let limit = 4;
let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";
let favorites = loadFavorites();
let onlyFavorites = false;

// Лаб. 12 — Задание 05
function findProjectById(id) {
  return projects.find(project => project.id === id);
}

// Лаб. 12 — Задание 07
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const image = document.createElement("img");
  image.classList.add("project-image");
  image.src = project.image;
  image.alt = project.title;

  const body = document.createElement("div");
  body.classList.add("project-body");

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const tags = document.createElement("div");
  tags.classList.add("project-tags");
  project.technologies.forEach(technology => {
    const tag = document.createElement("span");
    tag.classList.add("tag");
    tag.textContent = technology;
    tags.appendChild(tag);
  });

  const info = document.createElement("div");
  info.classList.add("project-info");

  const rating = document.createElement("span");
  rating.classList.add("project-rating");
  rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);

  const year = document.createElement("span");
  year.classList.add("project-year");
  year.textContent = project.year;

  info.appendChild(rating);
  info.appendChild(year);

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(tags);
  body.appendChild(info);

  card.appendChild(image);
  card.appendChild(body);

  // Лаб. 14 — Задание 07
  const heart = document.createElement("button");
  heart.type = "button";
  heart.classList.add("favorite-btn");
  heart.textContent = favorites.includes(project.id) ? "♥" : "♡";
  heart.setAttribute("aria-pressed", String(favorites.includes(project.id)));
  heart.setAttribute("aria-label", "Избранное");
  heart.addEventListener("click", () => toggleFavorite(project.id));
  card.appendChild(heart);

  return card;
}

// Лаб. 12 — Задание 08
function renderProjects(projectsToShow, limit = 4) {
  projectsList.textContent = "";
  const visibleProjects = projectsToShow.slice(0, limit);
  visibleProjects.forEach(project => {
    projectsList.appendChild(createProjectCard(project));
  });
}

// Лаб. 12 — Задание 09
function filterProjects(projectsToFilter, category = "all") {
  if (category === "all") {
    return projectsToFilter;
  }
  return projectsToFilter.filter(project => project.category === category);
}

// Лаб. 12 — Задание 10
function filterByTechnology(projectsToFilter, technology = "all") {
  if (technology === "all") {
    return projectsToFilter;
  }
  return projectsToFilter.filter(project => project.technologies.includes(technology));
}

// Лаб. 12 — Задание 11
function sortProjects(projectsToSort, sortBy = "default") {
  const copy = [...projectsToSort];
  if (sortBy === "az") {
    copy.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "za") {
    copy.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortBy === "rating") {
    copy.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "year") {
    copy.sort((a, b) => b.year - a.year);
  }
  return copy;
}

// Лаб. 13 — Задание 03–04
function searchProjects(projects, query = "") {
  query = query.trim().toLowerCase();
  return projects.filter(project =>
    project.title.toLowerCase().includes(query) ||
    project.description.toLowerCase().includes(query) ||
    project.technologies.some(tech =>
      tech.toLowerCase().includes(query))
  );
}

// Лаб. 12 — Задание 12
function updateCounter(count) {
  const displayed = Math.min(count, limit);
  countElement.textContent =
    "Найдено: " + count + " из " + projects.length + " · Показано: " + displayed;
}

// Лаб. 12 — Задание 13
function showMore() {
  limit = limit + 4;
  updateProjects();
}

// Лаб. 12 — Задание 14
function updateEmptyState(projectsToCheck) {
  emptyState.classList.toggle("hidden", projectsToCheck.length !== 0);
  showMoreButton.classList.toggle("hidden", limit >= projectsToCheck.length);
}

// Лаб. 14 — Задание 07
function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }
  saveFavorites(favorites);
  updateProjects();
}

// Лаб. 14 — Задание 08
function filterFavorites(items) {
  return onlyFavorites
    ? items.filter(p => favorites.includes(p.id))
    : items;
}

// Лаб. 13 — Задание 05
function updateProjects() {
  const searched = searchProjects(projects, query);

  // Лаб. 14 — Задание 08
  favoritesCount.textContent = favorites.length;
  const byFavorites = filterFavorites(searched);

  const byCategory = filterProjects(byFavorites, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTechnology, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

// Лаб. 14 — Задание 11
function debounce(fn, delay = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

const delayedUpdate = debounce(updateProjects, 300);

// Лаб. 15 — Задание 05
export function setProjects(data) {
  projects = data;
  limit = 4;

  // Лаб. 12 — Задание 01
  console.log("Всего проектов:", projects.length);

  // Лаб. 12 — Задание 04
  const titles = projects.map(project => project.title);
  console.log(titles);

  // Лаб. 12 — Задание 05
  console.log(findProjectById(3));
  console.log(findProjectById(999));
  const foundProject = findProjectById(999);
  if (foundProject) {
    console.log(foundProject.title);
  }

  // Лаб. 12 — Задание 06
  const hasReact = projects.some(project => project.technologies.includes("React"));
  const hasAngular = projects.some(project => project.technologies.includes("Angular"));
  console.log(hasReact);
  console.log(hasAngular);

  // Лаб. 14 — Задание 01
  const jsonProjects = JSON.stringify(projects);
  const restored = JSON.parse(jsonProjects);
  console.log(typeof jsonProjects, restored.length);

  updateProjects();
}

export function initProjects() {
  // Лаб. 14 — Задание 04
  const saved = loadFilters();
  category = saved.category ?? category;
  technology = saved.technology ?? technology;
  sortBy = saved.sortBy ?? sortBy;

  categoryButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.category === category);
  });
  techSelect.value = technology;
  sortSelect.value = sortBy;

  // Лаб. 12 — Задание 13
  showMoreButton.addEventListener("click", showMore);

  // Лаб. 12 — Задание 15
  categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
      category = button.dataset.category;
      limit = 4;
      categoryButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      updateProjects();
    });
  });

  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
  });

  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
  });

  // Лаб. 14 — Задание 04
  const persistFilters = () => saveFilters({ category, technology, sortBy });
  categoryButtons.forEach(button => button.addEventListener("click", persistFilters));
  techSelect.addEventListener("change", persistFilters);
  sortSelect.addEventListener("change", persistFilters);

  // Лаб. 13 — Задание 02
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
  });

  // Лаб. 14 — Задание 11
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    delayedUpdate();
  });

  // Лаб. 14 — Задание 08
  favoritesButton.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    limit = 4;
    favoritesButton.classList.toggle("active", onlyFavorites);
    favoritesButton.setAttribute("aria-pressed", String(onlyFavorites));
    updateProjects();
  });
}