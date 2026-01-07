import api from "./axios";

export async function login(username: string, password: string) {
  const res = await api.post("/auth/login", {
    username,
    password,
  });
  return res.data;
}

export async function register(username: string, password: string) {
  const res = await api.post("/auth/register", {
    username,
    password,
  });
  return res.data;
}

export async function logout() {
  await api.post("/auth/logout");
  localStorage.removeItem("access_token");
  window.location.href = "/login"; // Force reload toàn bộ app

}
