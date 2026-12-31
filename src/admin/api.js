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

export const getBlogs = (page = 1, limit = 10, filters = {}) => {
  const params = new URLSearchParams({ page, limit, ...filters });
  return apiClient.get(`/blogs?${params}`).then((res) => res.data);
};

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

export const getBlogAnalytics = (timeRange = "monthly") =>
  apiClient.get(`/blogs/analytics?timeRange=${timeRange}`).then((res) => res.data);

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

// Job Management
export const getJobs = (page = 1, limit = 10, filters = {}) => {
  const params = new URLSearchParams({ page, limit, ...filters });
  return apiClient.get(`/jobs/all?${params}`).then((res) => res.data);
};

export const getJob = (id) =>
  apiClient.get(`/jobs/${id}`).then((res) => res.data);

export const getJobAdmin = (id) =>
  apiClient.get(`/jobs/admin/${id}`).then((res) => res.data);

export const createJob = (data) => {
  const isFormData = data instanceof FormData;
  return apiClient.post("/jobs", data, {
    headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
  }).then((res) => res.data);
};

export const updateJob = (id, data) => {
  const isFormData = data instanceof FormData;
  return apiClient.put(`/jobs/${id}`, data, {
    headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
  }).then((res) => res.data);
};

export const deleteJob = (id) =>
  apiClient.delete(`/jobs/${id}`).then((res) => res.data);

// Job Applications
export const getJobApplications = (page = 1, limit = 10, filters = {}) => {
  const params = new URLSearchParams({ page, limit, ...filters });
  return apiClient.get(`/jobs/applications?${params}`).then((res) => res.data);
};

export const getJobApplication = (id) =>
  apiClient.get(`/jobs/applications/${id}`).then((res) => res.data);

export const submitJobApplication = (data) => {
  const isFormData = data instanceof FormData;
  return apiClient.post("/jobs/applications", data, {
    headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
  }).then((res) => res.data);
};

export const updateApplicationStatus = (id, status) =>
  apiClient.put(`/jobs/applications/${id}/status`, { status }).then((res) => res.data);

export const addApplicationNote = (id, note) =>
  apiClient.post(`/jobs/applications/${id}/notes`, { note }).then((res) => res.data);

export const scheduleInterview = (id, interviewData) =>
  apiClient.put(`/jobs/applications/${id}/interview`, interviewData).then((res) => res.data);

export const deleteApplication = (id) =>
  apiClient.delete(`/jobs/applications/${id}`).then((res) => res.data);

export const sendInterviewEmail = (id, options = {}) =>
  apiClient.post(`/jobs/applications/${id}/send-interview-email`, options).then((res) => res.data);

// Public API (no auth required)
export const getPublicJobs = (filters = {}) => {
  const params = new URLSearchParams(filters);
  return apiClient.get(`/jobs?${params}`).then((res) => res.data);
};

export const getPublicJob = (id) =>
  apiClient.get(`/jobs/${id}`).then((res) => res.data);

// Portfolio Management
export const getPortfolios = (page = 1, limit = 10, filters = {}) => {
  const params = new URLSearchParams({ page, limit, ...filters });
  return apiClient.get(`/portfolios?${params}`).then((res) => res.data);
};

export const getPortfolioBySlug = (slug) =>
  apiClient.get(`/portfolios/${slug}`).then((res) => res.data);

export const createPortfolio = (data) => {
  const isFormData = data instanceof FormData;
  return apiClient.post("/portfolios", data, {
    headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
  }).then((res) => res.data);
};

export const updatePortfolio = (id, data) => {
  const isFormData = data instanceof FormData;
  return apiClient.put(`/portfolios/${id}`, data, {
    headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
  }).then((res) => res.data);
};

export const deletePortfolio = (id) =>
  apiClient.delete(`/portfolios/${id}`).then((res) => res.data);

export const getPortfolioAnalytics = (timeRange = "monthly") =>
  apiClient.get(`/portfolios/analytics?timeRange=${timeRange}`).then((res) => res.data);

// NavLinks Management
export const getNavLinks = (filters = {}) => {
  const params = new URLSearchParams(filters);
  return apiClient.get(`/navlinks?${params}`).then((res) => res.data);
};

export const getNavLinkById = (id) =>
  apiClient.get(`/navlinks/${id}`).then((res) => res.data);

export const createNavLink = (data) =>
  apiClient.post("/navlinks", data).then((res) => res.data);

export const updateNavLink = (id, data) =>
  apiClient.put(`/navlinks/${id}`, data).then((res) => res.data);

export const deleteNavLink = (id) =>
  apiClient.delete(`/navlinks/${id}`).then((res) => res.data);

export const reorderNavLinks = (links) =>
  apiClient.post("/navlinks/reorder", { links }).then((res) => res.data);

