const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");

let reviews = [];
let currentIndex = 0;
let intervalId = null;

// Лаб. 11 — Задание 12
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
  if (reviews.length === 0) return;
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// Лаб. 11 — Задание 14
function prevSlide() {
  if (reviews.length === 0) return;
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// Лаб. 14 — Задание 09–10
function startSlider() {
  if (reviews.length === 0 || intervalId !== null) return;
  intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;
}

// Лаб. 15 — Задание 05
export function setReviews(data) {
  stopSlider();
  reviews = data;
  currentIndex = 0;
  if (reviews.length === 0) return;

  // Лаб. 11 — Задание 11
  console.log(reviews[currentIndex]);
  renderSlide();
  startSlider();
}

export function initReviews() {
  // Лаб. 11 — Задание 15
  document.querySelector("#prev-review").addEventListener("click", prevSlide);
  document.querySelector("#next-review").addEventListener("click", nextSlide);

  // Лаб. 14 — Задание 09–10
  const slider = document.querySelector(".reviews-slider");
  slider.addEventListener("mouseenter", stopSlider);
  slider.addEventListener("mouseleave", startSlider);
}