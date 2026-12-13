// Задание 1
let projectsCount = 2;
let experience = 2;
let age = 18;

let level;
let ageStatus;
let canJunior;
let juniorStatus;

switch (true) {
  case projectsCount < 0:
    level = "Некорректное количество проектов!";
    break;
  case projectsCount === 0:
    level = "Нет проектов";
    break;
  case projectsCount <= 2:
    level = "Новичок";
    break;
  case projectsCount <= 5:
    level = "Начинающий разработчик";
    break;
  case projectsCount <= 10:
    level = "Продвинутый разработчик";
    break;
  default:
    level = "Опытный разработчик";
}

if (age >= 18) {
  ageStatus = "Совершеннолетний";
} else {
  ageStatus = "Несовершеннолетний";
}

canJunior = age >= 18 && experience >= 6 && projectsCount >= 3;

if (canJunior) {
  juniorStatus = "Может претендовать на Junior";
} else {
  juniorStatus = "Не может претендовать на Junior";
}

document.querySelector("#projectsCountOut").textContent = projectsCount;
document.querySelector("#experienceOut").textContent = experience;
document.querySelector("#ageOut").textContent = age;
document.querySelector("#levelOut").textContent = level;
document.querySelector("#ageStatusOut").textContent = ageStatus;
document.querySelector("#juniorOut").textContent = juniorStatus;

// Задание 2
let userRole = "student";
let isRegistered = true;
let basePrice = 15000;

let hasAccess = isRegistered && age >= 18 && (userRole === "student" || userRole === "teacher");
let accessText;
let accessNote;
let discountPercent;
let discountSum;
let finalPrice;

if (!isRegistered) {
  accessText = "Доступ запрещён";
  accessNote = "Сначала зарегистрируйтесь!";
} else if (age < 18) {
  accessText = "Доступ запрещён";
  accessNote = "Только с 18 лет!";
} else if (hasAccess) {
  accessText = "Доступ разрешён";
  accessNote = "Совершеннолетний пользователь";
} else {
  accessText = "Доступ запрещён";
  accessNote = "Статус guest";
}

if (userRole === "student") {
  discountPercent = 30;
} else if (userRole === "teacher") {
  discountPercent = 20;
} else {
  discountPercent = 0;
}

document.querySelector("#roleOut").textContent = userRole;
document.querySelector("#registeredOut").textContent = isRegistered ? "Да" : "Нет";
document.querySelector("#age2Out").textContent = age;
document.querySelector("#accessOut").textContent = accessText;
document.querySelector("#accessNoteOut").textContent = accessNote;

let basePriceText;
let discountPercentText;
let discountSumText;
let finalPriceText;

if (basePrice < 0) {
  basePriceText = "Некорректная стоимость!";
  discountPercentText = "—";
  discountSumText = "—";
  finalPriceText = "Некорректная стоимость!";
} else {
  discountSum = basePrice * discountPercent / 100;
  finalPrice = basePrice - discountSum;
  basePriceText = basePrice.toLocaleString("ru-RU") + " сом";
  discountPercentText = discountPercent + "%";
  discountSumText = discountSum.toLocaleString("ru-RU") + " сом";
  finalPriceText = finalPrice.toLocaleString("ru-RU") + " сом";
}

document.querySelector("#basePriceOut").textContent = basePriceText;
document.querySelector("#discountPercentOut").textContent = discountPercentText;
document.querySelector("#discountSumOut").textContent = discountSumText;
document.querySelector("#finalPriceOut").textContent = finalPriceText;

// Задание 3
let projectType = document.querySelector("#projectType").value;
let categoryName;
let categoryDesc;
let categoryExample;

switch (projectType) {
  case "web":
    categoryName = "Веб-сайт";
    categoryDesc = "Создание сайтов и веб-приложений для бизнеса и портфолио.";
    categoryExample = "Интернет-магазин";
    break;
  case "mobile":
    categoryName = "Мобильное приложение";
    categoryDesc = "Приложения для смартфонов.";
    categoryExample = "Приложение доставки";
    break;
  case "game":
    categoryName = "Игра";
    categoryDesc = "Разработка компьютерных игр.";
    categoryExample = "2D-платформер";break;
  case "design":
    categoryName = "UX/UI дизайн";
    categoryDesc = "Дизайн интерфейсов.";
    categoryExample = "Макет в Figma";
    break;
  case "other":
    categoryName = "Другое";
    categoryDesc = "Другие цифровые проекты.";
    categoryExample = "Собственный проект";
    break;
  default:
    categoryName = "Категория не найдена";
    categoryDesc = "—";
    categoryExample = "—";
}

document.querySelector("#categoryNameOut").textContent = categoryName;
document.querySelector("#categoryDescOut").textContent = categoryDesc;
document.querySelector("#categoryExampleOut").textContent = categoryExample;

// Задание 4
let developerName = "Гулёра";
// Проект считается завершённым, если проектов не менее 5
let projectStatus = projectsCount >= 5 ? "Завершён" : "В разработке";

document.querySelector("#cardName").textContent = developerName;
document.querySelector("#cardAge").textContent = age + " лет (" + ageStatus.toLowerCase() + ")";
document.querySelector("#cardProjects").textContent = projectsCount;
document.querySelector("#cardExperience").textContent = experience + " месяцев";
document.querySelector("#cardLevel").textContent = level;
document.querySelector("#cardJunior").textContent = juniorStatus;
document.querySelector("#cardCategory").textContent = categoryName;
document.querySelector("#cardDesc").textContent = categoryDesc;
document.querySelector("#cardExample").textContent = categoryExample;
document.querySelector("#cardAccess").textContent = accessText;
document.querySelector("#cardBasePrice").textContent = basePriceText;
document.querySelector("#cardDiscount").textContent = discountPercentText + " (" + discountSumText + ")";
document.querySelector("#cardFinalPrice").textContent = finalPriceText;
document.querySelector("#cardProjectStatus").textContent = projectStatus;