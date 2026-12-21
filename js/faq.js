export function initFAQ() {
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
}