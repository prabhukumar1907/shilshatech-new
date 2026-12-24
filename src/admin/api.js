import apiClient from "./apiClient";

// Auth
export const loginApi = (email, password) =>
  apiClient.post("/auth/login", { email, password }).then((res) => res.data);

// Contacts
export const getContacts = () =>
  apiClient.get("/contact").then((res) => res.data);

export const replyToContact = (id, replyMessage) =>
  apiClient.post(`/contact/${id}/reply`, { replyMessage }).then((res) => res.data);

// Hire Requests
export const getHireRequests = () =>
  apiClient.get("/hire").then((res) => res.data);

export const getHireRequest = (id) =>
  apiClient.get(`/hire/${id}`).then((res) => res.data);

export const replyToHire = (id, replyMessage) =>
  apiClient.post(`/hire/${id}/reply`, { replyMessage }).then((res) => res.data);

export const deleteHireRequest = (id) =>
  apiClient.delete(`/hire/${id}`).then((res) => res.data);

export const submitHireRequest = (data) =>
  apiClient.post("/hire", data).then((res) => res.data);

// Dashboard
export const getDashboardOverview = () =>
  apiClient.get("/dashboard/overview").then((res) => res.data);

export const getDashboardStats = (period = "weekly") =>
  apiClient.get(`/dashboard/stats?period=${period}`).then((res) => res.data);

export const getBlogs = (page = 1, limit = 10) =>
  apiClient.get(`/blogs?page=${page}&limit=${limit}`).then((res) => res.data);

export const createBlog = (data) =>
  apiClient.post("/blogs", data).then((res) => res.data);

export const updateBlog = (id, data) =>
  apiClient.put(`/blogs/${id}`, data).then((res) => res.data);

export const deleteBlog = (id) =>
  apiClient.delete(`/blogs/${id}`).then((res) => res.data);

export const logoutApi = () =>
  apiClient.post("/auth/logout").then((res) => res.data);

export const changePasswordApi = (currentPassword, newPassword) =>
  apiClient.post("/auth/change-password", { currentPassword, newPassword }).then((res) => res.data);

