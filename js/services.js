let services = [];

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

function renderServices(items) {
  const container = document.querySelector("#services-list");
  container.replaceChildren();
  for (let i = 0; i < items.length; i++) {
    container.appendChild(createServiceCard(items[i], i));
  }
}

// Лаб. 15 — Задание 05
export function setServices(data) {
  services = data;
  renderServices(services);
}