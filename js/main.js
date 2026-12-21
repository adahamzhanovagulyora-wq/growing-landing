import { initDeveloper } from "./developer.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initProjects } from "./projects.js";
import { initReviews } from "./reviews.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";
import { countVisit } from "./storage.js";

// Лаб. 15 — Задание 12
async function init() {
  // Лаб. 11 — Задание 1
  console.log(document.querySelector(".theme-toggle"));
  console.log(document.querySelector(".faq-list"));
  console.log(document.querySelector("#review-card"));

  // Лаб. 14 — Задание 06
  const visits = countVisit();
  console.log(visits);
  document.querySelector("#visits").textContent = "Загрузок: " + visits;

  initDeveloper();
  initTheme();
  initFAQ();
  initForm();
  initProjects();
  initReviews();
  await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);