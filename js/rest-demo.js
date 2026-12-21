import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com/posts";
const headers = { "Content-Type": "application/json" };
const post = { title: "Demo", body: "Text", userId: 1 };

// Лаб. 15 — Задание 08
export async function demo() {
  console.log(await requestJSON(base + "/1"));
  for (const method of ["POST", "PUT", "PATCH"]) {
    const url = method === "POST" ? base : base + "/1";
    const body = method === "PATCH" ? { title: "New" } : post;
    console.log(await requestJSON(url, {
      method, headers, body: JSON.stringify(body)
    }));
  }
  console.log(await requestJSON(base + "/1", { method: "DELETE" }));
}