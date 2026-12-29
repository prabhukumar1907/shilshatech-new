import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PERMISSIONS } from "../utils/permissions";

const PermissionRoute = ({ children, permission, permissions }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (user.role === "admin") {
    return children;
  }

  const requiredPermissions = permissions || (permission ? [permission] : []);

  if (requiredPermissions.length === 0) {
    return children;
  }

  const hasAccess = requiredPermissions.every((p) => user.permissions?.includes(p));

  if (!hasAccess) {
    return <Navigate to="/admin/forbidden" replace />;
  }

  return children;
};

export default PermissionRoute;
