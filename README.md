# Growing Landing

Учебный проект: адаптивный лендинг-портфолио на HTML, CSS и Vanilla JavaScript.

## Лабораторная работа №14

JSON, Web Storage, таймеры и асинхронность.

- Тема, фильтры (категория, технология, сортировка) и черновик сообщения сохраняются в LocalStorage и восстанавливаются после перезагрузки.
- Избранные проекты хранятся как массив ID, есть фильтр «Избранное» и счётчик.
- Счётчик загрузок страницы хранится в SessionStorage.
- Отзывы переключаются автоматически каждые 5 секунд; при наведении на слайдер автопрокрутка останавливается.
- Поиск использует Debounce 300 мс.
- Форма отправляется асинхронно (Promise, async/await, try/catch/finally) с состояниями Loading, Success и Error.
- Работа с LocalStorage проверена на отдельной странице `test.html` (отдельный origin).

## Лабораторная работа №15

Fetch API, ES Modules и GitHub Pages.

- Проекты, услуги и отзывы загружаются из `data/projects.json`, `data/services.json`, `data/reviews.json` через `fetch` и `Promise.all`.
- Для каждого раздела есть состояния Loading, Error, Empty и Success, а при ошибке доступна кнопка «Повторить».
- Раздел Blog получает публикации и авторов из JSONPlaceholder: поиск по заголовку, фильтр по автору, кнопка «Показать ещё» (по 6 записей) и загрузка комментариев по кнопке «Читать подробнее».
- JavaScript разделён на ES-модули, единая точка входа — `js/main.js`.
- Учебный модуль `js/rest-demo.js` показывает запросы GET, POST, PUT, PATCH и DELETE (запускается вручную из Console).

## Технологии

HTML, CSS, JavaScript (Fetch API, Promise, async/await, ES Modules, Web Storage), JSONPlaceholder API.

## Скриншоты

![Главная страница](images/screenshot-home.png)
![Раздел Blog](images/screenshot-blog.png)

## Запуск

Откройте проект в VS Code и запустите `index.html` через Live Server. Через `file://` сайт не работает, потому что браузер блокирует `fetch` и ES-модули.

Тестовую страницу `test.html` открывайте отдельно от сайта, чтобы `clear()` не затронул настройки сайта.

## Публичная ссылка
https://adahamzhanovagulyora-wq.github.io/growing-landing

## Структура

- `index.html` — разметка страницы
- `css/style.css` — стили
- `data/` — JSON-файлы с проектами, услугами и отзывами
- `js/main.js` — точка входа
- `js/api.js`, `js/content.js`, `js/projects.js`, `js/services.js`, `js/reviews.js`, `js/blog.js`, `js/form.js`, `js/theme.js`, `js/faq.js`, `js/storage.js`, `js/developer.js` — модули
- `js/rest-demo.js` — учебный модуль для HTTP-методов
- `images/` — изображения проектов

Выполнила: Адахамжанова Гулёра, группа ПИ 5-26
Дата выполнения: 20.12.2026