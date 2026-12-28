import { createContext, useContext, useState, useCallback, useMemo } from "react";

const AuthContext = createContext(null);

const ACCESS_TOKEN_KEY = "admin_accessToken";
const REFRESH_TOKEN_KEY = "admin_refreshToken";
const USER_KEY = "admin_user";

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(() => localStorage.getItem(ACCESS_TOKEN_KEY));
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((accessTokenValue, refreshTokenValue, userData) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessTokenValue);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshTokenValue);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    setAccessToken(accessTokenValue);
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setAccessToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ accessToken, user, login, logout, isAuthenticated: !!accessToken }),
    [accessToken, user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const hasPermission = (permission) => {
  const { user } = useAuth();
  if (!user) return false;
  if (user.role === "admin") return true;
  return user.permissions?.includes(permission) || false;
};

export const hasAnyPermission = (permissions) => {
  const { user } = useAuth();
  if (!user) return false;
  if (user.role === "admin") return true;
  return permissions.some((p) => user.permissions?.includes(p));
};

export const hasAllPermissions = (permissions) => {
  const { user } = useAuth();
  if (!user) return false;
  if (user.role === "admin") return true;
  return permissions.every((p) => user.permissions?.includes(p));
};

export const isAdmin = () => {
  const { user } = useAuth();
  return user?.role === "admin";
};
