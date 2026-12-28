import apiClient from "./apiClient";

// Auth
export const loginApi = (email, password) =>
  apiClient.post("/auth/login", { email, password }).then((res) => res.data);

// Contacts
export const getContacts = () =>
  apiClient.get("/contact").then((res) => res.data);

export const replyToContact = (id, replyMessage) =>
  apiClient.post(`/contact/${id}/reply`, { replyMessage }).then((res) => res.data);

export const markContactClosed = (id) =>
  apiClient.put(`/contact/${id}/close`).then((res) => res.data);

export const markContactOpen = (id) =>
  apiClient.put(`/contact/${id}/open`).then((res) => res.data);

// Hire Requests
export const getHireRequests = () =>
  apiClient.get("/hire").then((res) => res.data);

export const getHireRequest = (id) =>
  apiClient.get(`/hire/${id}`).then((res) => res.data);

export const replyToHire = (id, replyMessage) =>
  apiClient.post(`/hire/${id}/reply`, { replyMessage }).then((res) => res.data);

export const deleteHireRequest = (id) =>
  apiClient.delete(`/hire/${id}`).then((res) => res.data);

export const markHireRequestClosed = (id) =>
  apiClient.put(`/hire/${id}/close`).then((res) => res.data);

export const markHireRequestOpen = (id) =>
  apiClient.put(`/hire/${id}/open`).then((res) => res.data);

export const submitHireRequest = (data) =>
  apiClient.post("/hire", data).then((res) => res.data);

// Dashboard
export const getDashboardOverview = () =>
  apiClient.get("/dashboard/overview").then((res) => res.data);

export const getDashboardStats = (period = "weekly") =>
  apiClient.get(`/dashboard/stats?period=${period}`).then((res) => res.data);

export const getBlogs = (page = 1, limit = 10) =>
  apiClient.get(`/blogs?page=${page}&limit=${limit}`).then((res) => res.data);

export const createBlog = (data) => {
  const isFormData = data instanceof FormData;
  return apiClient.post("/blogs", data, {
    headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
  }).then((res) => res.data);
};

export const updateBlog = (id, data) => {
  const isFormData = data instanceof FormData;
  return apiClient.put(`/blogs/${id}`, data, {
    headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
  }).then((res) => res.data);
};

export const deleteBlog = (id) =>
  apiClient.delete(`/blogs/${id}`).then((res) => res.data);

export const logoutApi = () =>
  apiClient.post("/auth/logout").then((res) => res.data);

export const changePasswordApi = (currentPassword, newPassword) =>
  apiClient.post("/auth/change-password", { currentPassword, newPassword }).then((res) => res.data);

// Notifications
export const getNotifications = (limit = 20, skip = 0, unreadOnly = false) =>
  apiClient.get(`/notifications?limit=${limit}&skip=${skip}&unreadOnly=${unreadOnly}`).then((res) => res.data);

export const getUnreadCount = () =>
  apiClient.get("/notifications/unread-count").then((res) => res.data);

export const markAsRead = (id) =>
  apiClient.put(`/notifications/${id}/read`).then((res) => res.data);

export const markAllAsRead = () =>
  apiClient.put("/notifications/mark-all-read").then((res) => res.data);

export const deleteNotification = (id) =>
  apiClient.delete(`/notifications/${id}`).then((res) => res.data);

// User Management (Admin only)
export const getUsers = () =>
  apiClient.get("/auth/users").then((res) => res.data);

export const createUser = (userData) =>
  apiClient.post("/auth/create-user", userData).then((res) => res.data);

export const updateUser = (id, userData) =>
  apiClient.put(`/auth/users/${id}`, userData).then((res) => res.data);

export const deleteUser = (id) =>
  apiClient.delete(`/auth/users/${id}`).then((res) => res.data);

