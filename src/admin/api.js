const BASE = "/api";

const getToken = () => localStorage.getItem("admin_token");

const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed: ${res.status}`);
  }
  return data;
}

// Auth
export const loginApi = (email, password) =>
  request("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

// Contacts
export const getContacts = () =>
  request("/contact", { headers: authHeaders() });

export const replyToContact = (id, replyMessage) =>
  request(`/contact/${id}/reply`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ replyMessage }),
  });

// Hire Requests
export const getHireRequests = () =>
  request("/hire", { headers: authHeaders() });

export const getHireRequest = (id) =>
  request(`/hire/${id}`, { headers: authHeaders() });

export const replyToHire = (id, replyMessage) =>
  request(`/hire/${id}/reply`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ replyMessage }),
  });

export const deleteHireRequest = (id) =>
  request(`/hire/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });

export const submitHireRequest = (data) =>
  request("/hire", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

// Dashboard
export const getDashboardOverview = () =>
  request("/dashboard/overview", { headers: authHeaders() });

export const getDashboardStats = (period = "weekly") =>
  request(`/dashboard/stats?period=${period}`, { headers: authHeaders() });
export const getBlogs = (page = 1, limit = 10) =>
  request(`/blogs?page=${page}&limit=${limit}`, { headers: authHeaders() });

export const createBlog = (data) =>
  request("/blogs", {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

export const updateBlog = (id, data) =>
  request(`/blogs/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

export const deleteBlog = (id) =>
  request(`/blogs/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
