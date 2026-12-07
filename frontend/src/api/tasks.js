const BASE_URL = "/api/tasks";

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || "Request failed");
  }
  return res.json();
}

export async function fetchTasks({ search = "", status = "All" } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (status && status !== "All") params.set("status", status);
  const res = await fetch(`${BASE_URL}?${params.toString()}`);
  return handle(res);
}

export async function createTask(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handle(res);
}

export async function updateTask(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handle(res);
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return handle(res);
}
