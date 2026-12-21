import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com";

// Лаб. 15 — Задание 09
const blogContent = document.querySelector("#blog-content");
const blogSearch = document.querySelector("#blog-search");
const blogAuthor = document.querySelector("#blog-author");
const blogStatus = document.querySelector("#blog-status");
const blogRetry = document.querySelector("#blog-retry");
const blogList = document.querySelector("#blog-list");
const blogEmpty = document.querySelector("#blog-empty");
const blogMore = document.querySelector("#blog-more");

let posts = [];
let users = [];
let limit = 6;
let loading = false;

function showBlogState(state, message = "") {
  blogStatus.hidden = state === "success";
  blogStatus.textContent = message;
  blogRetry.hidden = state !== "error";
  blogContent.hidden = state !== "success";
}

// Лаб. 15 — Задание 10
async function loadComments(postId) {
  return requestJSON(base + "/posts/" + postId + "/comments");
}

function filterPosts(posts, query, authorId) {
  return posts.filter(post =>
    post.title.toLowerCase().includes(query.trim().toLowerCase()) &&
    (authorId === "all" || post.userId === Number(authorId))
  );
}

function createComment(comment) {
  const item = document.createElement("article");
  item.classList.add("blog-comment");

  const name = document.createElement("strong");
  name.textContent = comment.name;

  const body = document.createElement("p");
  body.textContent = comment.body;

  item.appendChild(name);
  item.appendChild(body);
  return item;
}

function createBlogCard(post, author) {
  const card = document.createElement("article");
  card.classList.add("blog-card");

  const title = document.createElement("h3");
  title.textContent = post.title;

  const body = document.createElement("p");
  body.textContent = post.body;

  const name = document.createElement("p");
  name.classList.add("blog-author");
  name.textContent = author?.name ?? "Неизвестный автор";

  const readMore = document.createElement("button");
  readMore.type = "button";
  readMore.classList.add("button", "button-outline");
  readMore.textContent = "Читать подробнее";

  const comments = document.createElement("div");
  comments.classList.add("blog-comments");
  comments.hidden = true;

  const commentsStatus = document.createElement("p");
  commentsStatus.setAttribute("role", "status");
  commentsStatus.hidden = true;

  const commentsRetry = document.createElement("button");
  commentsRetry.type = "button";
  commentsRetry.classList.add("button", "button-outline");
  commentsRetry.textContent = "Повторить";
  commentsRetry.hidden = true;

  const commentsList = document.createElement("div");
  commentsList.hidden = true;

  comments.appendChild(commentsStatus);
  comments.appendChild(commentsRetry);
  comments.appendChild(commentsList);

  let commentsLoading = false;
  let loaded = false;

  function showCommentsState(state, message = "") {
    commentsStatus.hidden = state === "success";
    commentsStatus.textContent = message;
    commentsRetry.hidden = state !== "error";
    commentsList.hidden = state !== "success";
  }

  async function showComments() {
    if (commentsLoading) return;
    commentsLoading = true;
    commentsRetry.disabled = true;
    showCommentsState("loading", "Загрузка комментариев...");
    try {
      const data = await loadComments(post.id);
      commentsList.replaceChildren();
      data.forEach(comment => commentsList.appendChild(createComment(comment)));
      loaded = true;
      showCommentsState(data.length === 0 ? "empty" : "success", "Комментариев пока нет.");
    } catch (err) {
      showCommentsState("error", "Не удалось загрузить комментарии: " + err.message);
    } finally {
      commentsLoading = false;
      commentsRetry.disabled = false;
    }
  }

  readMore.addEventListener("click", () => {
    if (comments.hidden) {
      comments.hidden = false;
      readMore.textContent = "Скрыть комментарии";
      if (!loaded) showComments();
    } else {
      comments.hidden = true;
      readMore.textContent = "Читать подробнее";
    }
  });
  commentsRetry.addEventListener("click", showComments);

  card.appendChild(title);
  card.appendChild(body);
  card.appendChild(name);
  card.appendChild(readMore);
  card.appendChild(comments);
  return card;
}

function fillAuthors() {
  blogAuthor.replaceChildren();
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = "Все авторы";
  blogAuthor.appendChild(all);
  users.forEach(user => {
    const option = document.createElement("option");
    option.value = user.id;
    option.textContent = user.name;
    blogAuthor.appendChild(option);
  });
}

function renderBlog() {
  const filtered = filterPosts(posts, blogSearch.value, blogAuthor.value);
  blogList.replaceChildren();
  filtered.slice(0, limit).forEach(post => {
    const author = users.find(user => user.id === post.userId);
    blogList.appendChild(createBlogCard(post, author));
  });
  blogEmpty.hidden = filtered.length !== 0;
  blogMore.hidden = limit >= filtered.length;
}

export async function loadBlog() {
  if (loading) return;
  loading = true;
  blogRetry.disabled = true;
  showBlogState("loading", "Загрузка публикаций...");
  try {
    const [loadedPosts, loadedUsers] = await Promise.all([
      requestJSON(base + "/posts"),
      requestJSON(base + "/users")
    ]);
    posts = loadedPosts;
    users = loadedUsers;
    limit = 6;
    fillAuthors();
    blogSearch.value = "";
    if (posts.length === 0) {
      showBlogState("empty", "Публикаций пока нет.");
    } else {
      renderBlog();
      showBlogState("success");
    }
  } catch (err) {
    console.error(err);
    showBlogState("error", "Не удалось загрузить Blog: " + err.message);
  } finally {
    loading = false;
    blogRetry.disabled = false;
  }
}

blogSearch.addEventListener("input", () => {
  limit = 6;
  renderBlog();
});

blogAuthor.addEventListener("change", () => {
  limit = 6;
  renderBlog();
});

blogMore.addEventListener("click", () => {
  limit = limit + 6;
  renderBlog();
});

blogRetry.addEventListener("click", loadBlog);