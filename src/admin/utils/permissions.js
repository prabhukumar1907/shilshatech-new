import { hasPermission, hasAnyPermission, hasAllPermissions, isAdmin } from "../context/AuthContext";

export const PERMISSIONS = {
  BLOGS: "blogs",
  CONTACTS: "contacts",
  HIRE_REQUESTS: "hire_requests",
  DASHBOARD: "dashboard",
  NOTIFICATIONS: "notifications",
  JOBS: "jobs",
  PORTFOLIOS: "portfolios",
};

export const PERMISSION_ROUTES = {
  [PERMISSIONS.BLOGS]: ["/admin/blogs", "/admin/blogs/new", "/admin/blogs/:id/edit"],
  [PERMISSIONS.CONTACTS]: ["/admin/contacts"],
  [PERMISSIONS.HIRE_REQUESTS]: ["/admin/hire-requests"],
  [PERMISSIONS.DASHBOARD]: ["/admin/dashboard"],
  [PERMISSIONS.NOTIFICATIONS]: ["/admin/notifications"],
  [PERMISSIONS.JOBS]: ["/admin/jobs", "/admin/jobs/new", "/admin/jobs/:id/edit", "/admin/jobs/applications", "/admin/jobs/applications/:id"],
  [PERMISSIONS.PORTFOLIOS]: ["/admin/portfolios", "/admin/portfolios/new", "/admin/portfolios/:id/edit"],
};

export const getPermissionForRoute = (pathname) => {
  for (const [permission, routes] of Object.entries(PERMISSION_ROUTES)) {
    for (const route of routes) {
      const pattern = route.replace(/:[^/]+/g, "[^/]+");
      const regex = new RegExp(`^${pattern}$`);
      if (regex.test(pathname)) {
        return permission;
      }
    }
  }
  return null;
};

export const canAccessRoute = (pathname) => {
  const permission = getPermissionForRoute(pathname);
  if (!permission) return true;
  return hasPermission(permission);
};

export { hasPermission, hasAnyPermission, hasAllPermissions, isAdmin };
