const developer = {
  name: "Гулёра",
  position: "JavaScript Developer",
  age: 18,
  projectCount: 7,
  monthsLearning: 10,
  isAvailable: true,
  status: "Учусь и работаю",
  contacts: {
    email: "gulyora@example.com",
    phone: "+996 555 123 456",
    city: "Бишкек",
    telegram: "@student_demo"
  },
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  services: [
    { value: "landing", icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { value: "responsive", icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { value: "interactive", icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." },
    { value: "webapp", icon: "⚙", title: "Веб-приложения", description: "Разработка интерактивных веб-приложений." }
  ]
};

document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;
document.querySelector("#skills-count").textContent = developer.skills.length;

if (developer.isAvailable === true) {
  document.querySelector("#developer-availability").textContent = "Открыт к новым проектам";
} else {
  document.querySelector("#developer-availability").textContent = "Сейчас не принимаю проекты";
}

function createSkillTag(skill) {
  const tag = document.createElement("span");
  tag.classList.add("skill-tag");
  tag.textContent = skill;
  return tag;
}

function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  container.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    container.appendChild(createSkillTag(skills[i]));
  }
}

function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const desc = document.createElement("p");
  desc.textContent = service.description;

  const orderButton = document.createElement("button");
  orderButton.type = "button";
  orderButton.classList.add("order-btn");
  orderButton.dataset.service = service.value;
  orderButton.textContent = "Заказать";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(orderButton);

  return card;
}

function renderServices(services) {
  const container = document.querySelector("#services-list");
  container.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    container.appendChild(createServiceCard(services[i], i));
  }
}

renderSkills(developer.skills);
renderServices(developer.services);

// Лаб. 11 — Задание 1
console.log(document.querySelector(".theme-toggle"));
console.log(document.querySelector(".faq-list"));
console.log(document.querySelector("#review-card"));

// Лаб. 11 — Задание 2
const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

// Лаб. 11 — Задание 3
themeBtn.addEventListener("click", (event) => {
  console.log(event.type, event.target);
});

// Лаб. 11 — Задание 4
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Лаб. 11 — Задание 5
function updateThemeButton() {
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
  );
  themeBtn.setAttribute("aria-pressed", String(isDark));
}
themeBtn.addEventListener("click", updateThemeButton);

// Лаб. 11 — Задание 6
const questions = document.querySelectorAll(".faq-question");
console.log(questions.length);
for (const button of questions) {
  console.log(button.textContent.trim());
}

// Лаб. 11 — Задание 8
for (const button of questions) {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    item.classList.toggle("active");
  });
}

// Лаб. 11 — Задание 9
for (const button of questions) {
  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    for (const otherButton of questions) {
      const otherItem = otherButton.closest(".faq-item");
      if (otherItem !== currentItem) {
        otherItem.classList.remove("active");
      }
    }
  });
}

// Лаб. 11 — Задание 10
for (const button of questions) {
  button.addEventListener("click", () => {
    for (const otherButton of questions) {
      const isOpen = otherButton.closest(".faq-item").classList.contains("active");
      otherButton.setAttribute("aria-expanded", String(isOpen));
      otherButton.querySelector(".icon").textContent = isOpen ? "−" : "+";
    }
  });
}

// Лаб. 11 — Задание 11
const reviews = [
  {
    text: "Отличный ресурс для обучения веб-разработке. Всё понятно и по шагам!",
    author: "Азамат И.",
    rating: 5
  },
  {
    text: "Нравится практический подход. Сразу применяю знания на проекте Growing Landing.",
    author: "Айгерим Т.",
    rating: 5
  },
  {
    text: "Удобные уроки и реальные примеры. Рекомендую всем начинающим!",
    author: "Эмир Д.",
    rating: 4
  }
];
let currentIndex = 0;
console.log(reviews[currentIndex]);

// Лаб. 11 — Задание 12
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[currentIndex];
  reviewText.textContent = "«" + review.text + "»";
  reviewAuthor.textContent = review.author;
  reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewCounter.textContent =
    String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

// Лаб. 11 — Задание 13
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// Лаб. 11 — Задание 14
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// Лаб. 11 — Задание 15
const prevBtn = document.querySelector("#prev-review");
const nextBtn = document.querySelector("#next-review");
prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);
renderSlide();

// Лаб. 12 — Задание 01
const projects = [
  { id: 1, title: "Creative Studio", description: "Лендинг для творческой студии с яркой главной страницей.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2024, image: "images/landing-1.svg" },
  { id: 2, title: "Coffee House", description: "Лендинг кофейни с меню и контактами.", category: "landing", technologies: ["HTML", "CSS"], rating: 3, year: 2023, image: "images/landing-2.svg" },
  { id: 3, title: "Travel Landing", description: "Одностраничный сайт турагентства с блоком направлений.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/landing-3.svg" },
  { id: 4, title: "Fitness Club", description: "Сайт фитнес-клуба с расписанием и тарифами.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2026, image: "images/landing-4.svg" },
  { id: 5, title: "Shop Online", description: "Интернет-магазин с каталогом и корзиной.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/shop-1.svg" },
  { id: 6, title: "Book Store", description: "Магазин книг с поиском по категориям.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2024, image: "images/shop-2.svg" },
  { id: 7, title: "Sneaker Shop", description: "Магазин кроссовок с карточками товаров.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/shop-3.svg" },
  { id: 8, title: "Gadget Market", description: "Магазин гаджетов с фильтрами и сравнением.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 4, year: 2025, image: "images/shop-4.svg" },
  { id: 9, title: "Task Manager", description: "Приложение для планирования задач на день.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2025, image: "images/app-1.svg" },
  { id: 10, title: "Weather App", description: "Приложение с прогнозом погоды по городам.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 4, year: 2026, image: "images/app-2.svg" },
  { id: 11, title: "Notes App", description: "Приложение для заметок с сохранением списка.", category: "app", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/app-3.svg" },
  { id: 12, title: "Quiz App", description: "Приложение-викторина с подсчётом баллов.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2024, image: "images/app-4.svg" }
];
console.log("Всего проектов:", projects.length);

// Лаб. 12 — Задание 02
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countElement = document.querySelector("#count");
const projectsList = document.querySelector("#projects-list");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const searchInput = document.querySelector("#project-search");
const searchClear = document.querySelector("#search-clear");

// Лаб. 12 — Задание 04
const titles = projects.map(project => project.title);
console.log(titles);

// Лаб. 12 — Задание 05
function findProjectById(id) {
  return projects.find(project => project.id === id);
}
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
let limit = 4;

function showMore() {
  limit = limit + 4;
  updateProjects();
}

showMoreButton.addEventListener("click", showMore);

// Лаб. 12 — Задание 14
function updateEmptyState(projectsToCheck) {
  emptyState.classList.toggle("hidden", projectsToCheck.length !== 0);
  showMoreButton.classList.toggle("hidden", limit >= projectsToCheck.length);
}

// Лаб. 13 — Задание 05
let query = "";
let category = "all";
let technology = "all";
let sortBy = "default";

// Лаб. 13 — Задание 05
function updateProjects() {
  const searched = searchProjects(projects, query);
  const byCategory = filterProjects(searched, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTechnology, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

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

// Лаб. 13 — Задание 02
searchInput.addEventListener("input", () => {
  query = searchInput.value;
  limit = 4;
  updateProjects();
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  limit = 4;
  updateProjects();
});

updateProjects();

// Лаб. 13 — Задание 08–10
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Лаб. 13 — Задание 06
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const nameError = document.querySelector("#name-error");
const emailInput = document.querySelector("#contact-email");
const emailError = document.querySelector("#email-error");
const phoneInput = document.querySelector("#contact-phone");
const phoneError = document.querySelector("#phone-error");
const serviceSelect = document.querySelector("#contact-service");
const serviceError = document.querySelector("#service-error");
const messageInput = document.querySelector("#contact-message");
const messageError = document.querySelector("#message-error");
const messageCount = document.querySelector("#message-count");
const agreeInput = document.querySelector("#contact-agree");
const agreeError = document.querySelector("#agree-error");
const formFeedback = document.querySelector("#form-feedback");

// Лаб. 13 — Задание 08
function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

// Лаб. 13 — Задание 08
function validateName() {
  const value = nameInput.value.trim();
  let message = "";
  if (value.length < 2) {
    message = "Имя минимум 2 символа";
  } else if (value.length > 50) {
    message = "Имя не должно превышать 50 символов";
  } else if (!nameRe.test(value)) {
    message = "Разрешены только буквы, пробел и дефис";
  }
  return showResult(nameInput, nameError, message);
}

// Лаб. 13 — Задание 09
function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(emailInput, emailError,
    valid ? "" : "Введите корректный email");
}

// Лаб. 13 — Задание 10
function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  const valid = phoneRe.test(phone);
  return showResult(phoneInput, phoneError,
    valid ? "" : "Введите номер в формате +996 и 9 цифр");
}

// Лаб. 13 — Задание 12
function validateService() {
  const valid = serviceSelect.value !== "";
  return showResult(serviceSelect, serviceError,
    valid ? "" : "Выберите услугу");
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  const valid = length >= 10 && length <= 500;
  return showResult(messageInput, messageError,
    valid ? "" : "Сообщение должно содержать от 10 до 500 символов");
}

function validateAgreement() {
  const valid = agreeInput.checked;
  return showResult(agreeInput, agreeError,
    valid ? "" : "Необходимо согласие на обработку данных");
}

// Лаб. 13 — Задание 11
phoneInput.addEventListener("input", () => {
  let digits = phoneInput.value.replace(/\D/g, "");
  if (digits.startsWith("996")) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 9);
  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  phoneInput.value = result;
});

// Лаб. 13 — Задание 12
messageInput.addEventListener("input", () => {
  messageCount.textContent = messageInput.value.length;
});

// Лаб. 13 — Задание 07, 13
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  formFeedback.textContent = "";

  const isName = validateName();
  const isEmail = validateEmail();
  const isPhone = validatePhone();
  const isService = validateService();
  const isMessage = validateMessage();
  const isAgreement = validateAgreement();

  if (!(isName && isEmail && isPhone && isService && isMessage && isAgreement)) {
    return;
  }

  const data = Object.fromEntries(new FormData(contactForm));
  console.log(data);
  formFeedback.textContent = "Спасибо, " + data.name.trim() + "! Сообщение обработано локально, без сервера.";

  contactForm.reset();
  contactForm.querySelectorAll("input, select, textarea").forEach(field => {
    field.classList.remove("invalid", "valid");
    field.removeAttribute("aria-invalid");
  });
  contactForm.querySelectorAll(".field-error").forEach(error => {
    error.textContent = "";
  });
  messageCount.textContent = "0";
});

// Лаб. 13 — Задание 14
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {
  button.addEventListener("click", () => {
    serviceSelect.value = button.dataset.service;
    validateService();
    contactForm.scrollIntoView({ behavior: "smooth" });
    nameInput.focus({ preventScroll: true });
  });
});