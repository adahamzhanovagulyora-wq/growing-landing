import { loadDraft, saveDraft, removeDraft } from "./storage.js";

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

// Лаб. 14 — Задание 14
const formStatus = document.querySelector("#form-status");
const statusSpinner = formStatus.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

let sending = false;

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

// Лаб. 13 — Задание 12
function updateMessageCounter() {
  messageCount.textContent = messageInput.value.length;
}

// Лаб. 13 — Задание 13
function clearValidation() {
  contactForm.querySelectorAll("input, select, textarea").forEach(field => {
    field.classList.remove("invalid", "valid");
    field.removeAttribute("aria-invalid");
  });
  contactForm.querySelectorAll(".field-error").forEach(error => {
    error.textContent = "";
  });
}

// Лаб. 14 — Задание 12
function sendForm(success = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) resolve("Заявка принята!");
      else reject(new Error("Ошибка отправки"));
    }, 2000);
  });
}

// Лаб. 14 — Задание 14
function setState(type, message = "") {
  formStatus.classList.remove("loading", "success", "error");
  formStatus.classList.add(type);
  formStatus.hidden = false;
  statusSpinner.hidden = type !== "loading";
  statusText.textContent = message;
  sendBtn.disabled = type === "loading";
}

export function initForm() {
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
  messageInput.addEventListener("input", updateMessageCounter);

  // Лаб. 13 — Задание 14
  document.querySelector("#services-list").addEventListener("click", event => {
    const button = event.target.closest(".order-btn");
    if (!button) return;
    serviceSelect.value = button.dataset.service;
    validateService();
    const serviceTitle = serviceSelect.options[serviceSelect.selectedIndex].text;
    messageInput.value = "Здравствуйте! Хочу заказать: " + serviceTitle + ".";
    updateMessageCounter();
    saveDraft(messageInput.value);
    validateMessage();
    contactForm.scrollIntoView({ behavior: "smooth" });
    nameInput.focus({ preventScroll: true });
  });

  // Лаб. 14 — Задание 05
  messageInput.value = loadDraft();
  updateMessageCounter();
  messageInput.addEventListener("input", () => {
    saveDraft(messageInput.value);
  });

  // Лаб. 14 — Задание 12
  sendForm(true)
    .then(console.log)
    .catch(err => console.log(err.message))
    .finally(() => console.log("Завершено"));

  sendForm(false)
    .then(console.log)
    .catch(err => console.log(err.message))
    .finally(() => console.log("Завершено"));

  // Лаб. 14 — Задание 13
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;
    const checks = [
      validateName(), validateEmail(), validatePhone(),
      validateService(), validateMessage(), validateAgreement()
    ];
    if (!checks.every(Boolean)) {
      formStatus.hidden = true;
      return;
    }
    const data = Object.fromEntries(new FormData(contactForm));
    console.log(data);
    sending = true;
    setState("loading", "Отправляем...");
    try {
      const result = await sendForm(Math.random() > 0.3);
      contactForm.reset();
      clearValidation();
      updateMessageCounter();
      removeDraft();
      setState("success", result);
    } catch (err) {
      setState("error", err.message);
    } finally {
      sending = false;
      sendBtn.disabled = false;
    }
  });
}