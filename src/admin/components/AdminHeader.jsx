import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Bell,
  Lock,
  LogOut,
  ChevronDown,
  ChevronRight,
  MessageSquare,
  UserCheck,
  FileText,
  Sun,
  Moon,
  Menu,
  ExternalLink,
  Eye,
  Check,
  Trash2,
  Loader2,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { logoutApi, getNotifications, getUnreadCount, markAsRead, markAllAsRead, deleteNotification } from "../api";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const formatRelativeTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
};

const getNotificationIcon = (type) => {
  switch (type) {
    case "contact":
      return MessageSquare;
    case "hire":
      return UserCheck;
    case "blog_view":
    case "blog_like":
      return Eye;
    default:
      return Bell;
  }
};

const getPriorityColor = (priority) => {
  switch (priority) {
    case "high":
      return "bg-red-500";
    case "medium":
      return "bg-amber-500";
    default:
      return "bg-slate-400";
  }
};

const AdminHeader = ({
  currentPage = "Dashboard",
  pageSection,
  PageIcon = LayoutDashboard,
  onMenuClick,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Determine section based on role if not provided
  const section = pageSection || (user?.role === "admin" ? "Admin Console" : "Editor Portal");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [dark, setDark] = useState(() => {
    const s = localStorage.getItem("admin_theme");
    return s ? s === "dark" : true;
  });
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const [markingAllRead, setMarkingAllRead] = useState(false);
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);

  const initials = user?.name
    ? user.name
        .split(" ")
        .filter(Boolean)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "AD";

  // Apply saved theme on mount & change
  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  // Fetch unread count and notifications when dropdown opens
  useEffect(() => {
    if (showNotifications) {
      const fetchNotifications = async () => {
        setLoadingNotifications(true);
        try {
          const [notifData, countData] = await Promise.all([
            getNotifications(10, 0, false),
            getUnreadCount(),
          ]);
          setNotifications(notifData.notifications || []);
          setUnreadCount(countData.unreadCount || 0);
        } catch (error) {
          console.error("Failed to fetch notifications:", error);
        } finally {
          setLoadingNotifications(false);
        }
      };
      fetchNotifications();
    }
  }, [showNotifications]);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowNotifications(false);
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      localStorage.setItem("admin_theme", next ? "dark" : "light");
      return next;
    });
  };

  const handleLogout = async () => {
    setShowProfileMenu(false);
    try {
      await logoutApi();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      logout();
      // Redirect to appropriate login based on role
      if (user?.role === "admin") {
        navigate("/admin/login", { replace: true });
      } else {
        navigate("/login", { replace: true });
      }
    }
  };

  const handleChangePassword = () => {
    navigate("/admin/change-password");
    setShowProfileMenu(false);
  };

  const handleNotificationClick = async (notification) => {
    try {
      if (!notification.isRead) {
        await markAsRead(notification._id);
        setUnreadCount((prev) => Math.max(0, prev - 1));
        setNotifications((prev) =>
          prev.map((n) => (n._id === notification._id ? { ...n, isRead: true } : n))
        );
      }

      // Navigate based on notification type
      if (notification.type === "contact" && notification.relatedId) {
        navigate(`/admin/contacts`, { state: { selectedId: notification.relatedId } });
      } else if (notification.type === "hire" && notification.relatedId) {
        navigate(`/admin/hire-requests`, { state: { selectedId: notification.relatedId } });
      } else if (notification.type === "blog_view" && notification.relatedId) {
        navigate(`/admin/blogs`);
      }

      setShowNotifications(false);
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const handleMarkAllAsRead = async () => {
    setMarkingAllRead(true);
    try {
      await markAllAsRead();
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    } finally {
      setMarkingAllRead(false);
    }
  };

  const handleDeleteNotification = async (e, id) => {
    e.stopPropagation();
    try {
      await deleteNotification(id);
      setNotifications((prev) => prev.filter((n) => n._id !== id));
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (error) {
      console.error("Failed to delete notification:", error);
    }
  };

  return (
    <header className="h-16 bg-white/85 dark:bg-[#0f1420]/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/8 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-10 shrink-0">
      {/* Left: Mobile Menu + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg cursor-pointer text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/8 transition-colors shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0] shrink-0">
            <PageIcon className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-1.5 min-w-0 text-sm">
            <span className="hidden md:inline text-slate-400 dark:text-slate-500 font-medium truncate">
              {section}
            </span>
            <ChevronRight className="hidden md:inline w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
            <h1 className="font-semibold text-slate-900 dark:text-white truncate">
              {currentPage}
            </h1>
          </div>
        </div>
      </div>

      {/* Right: Theme Toggle, Notifications, Profile */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-white/10 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/6 transition-colors"
        >
          {dark ? (
            <Sun className="w-4.5 h-4.5 text-amber-400" />
          ) : (
            <Moon className="w-4.5 h-4.5 text-slate-600" />
          )}
        </button>

        {/* Notifications - Admin only */}
        {user?.role === "admin" && (
          <div className="relative" ref={notificationsRef}>
            <button
              type="button"
              onClick={() => {
                setShowNotifications((v) => !v);
                setShowProfileMenu(false);
              }}
              aria-label="Notifications"
              aria-expanded={showNotifications}
              className={`relative inline-flex items-center justify-center w-9 h-9 rounded-lg cursor-pointer border transition-colors ${
                showNotifications
                  ? "bg-slate-100 dark:bg-white/8 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white"
                  : "border-transparent hover:border-slate-200 dark:hover:border-white/10 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/6"
              }`}
            >
              <Bell className="w-4.5 h-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full ring-2 ring-white dark:ring-[#0f1420]">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white dark:bg-[#131926] rounded-2xl shadow-xl shadow-slate-900/10 dark:shadow-black/50 border border-slate-200/80 dark:border-white/10 overflow-hidden z-50">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-white/8">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      Notifications
                    </h3>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">
                      {unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
                    </p>
                  </div>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllAsRead}
                      disabled={markingAllRead}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#447bbb] dark:text-[#7eb2f0] hover:bg-[#447bbb]/10 dark:hover:bg-[#447bbb]/15 px-2 py-1 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {markingAllRead ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Check className="w-3 h-3" />
                      )}
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {loadingNotifications ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-5 h-5 text-slate-400 animate-spin" />
                    </div>
                  ) : notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                      <Bell className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
                      <p className="text-sm text-slate-500 dark:text-slate-400">No notifications yet</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-white/6">
                      {notifications.map((notif) => {
                        const NotifIcon = getNotificationIcon(notif.type);
                        return (
                          <button
                            key={notif._id}
                            type="button"
                            onClick={() => handleNotificationClick(notif)}
                            className={`w-full text-left p-3.5 hover:bg-slate-50 dark:hover:bg-white/4 transition-colors cursor-pointer flex items-start gap-3 ${
                              !notif.isRead ? "bg-[#447bbb]/5 dark:bg-[#447bbb]/10" : ""
                            }`}
                          >
                            <div className="relative shrink-0 mt-0.5">
                              <div className={`w-8 h-8 rounded-lg ${
                                !notif.isRead
                                  ? "bg-[#447bbb] text-white"
                                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                              } flex items-center justify-center`}>
                                <NotifIcon className="w-4 h-4" />
                              </div>
                              <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ring-2 ring-white dark:ring-[#131926] ${getPriorityColor(notif.priority)}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <p className={`text-sm font-medium truncate ${
                                  !notif.isRead
                                    ? "text-slate-900 dark:text-white"
                                    : "text-slate-600 dark:text-slate-300"
                                }`}>
                                  {notif.title}
                                </p>
                                <button
                                  type="button"
                                  onClick={(e) => handleDeleteNotification(e, notif._id)}
                                  className="shrink-0 p-1 rounded hover:bg-red-50 dark:hover:bg-red-500/10 text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                {notif.message}
                              </p>
                              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                                {formatRelativeTime(notif.createdAt)}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="px-4 py-2 border-t border-slate-100 dark:border-white/8">
                  <button
                    type="button"
                    onClick={() => {
                      navigate("/admin/notifications");
                      setShowNotifications(false);
                    }}
                    className="w-full text-center text-xs font-medium text-[#447bbb] dark:text-[#7eb2f0] hover:bg-[#447bbb]/10 dark:hover:bg-[#447bbb]/15 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Divider */}
        <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-1" />

        {/* Profile Menu */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setShowProfileMenu((v) => !v);
              setShowNotifications(false);
            }}
            aria-label="Open profile menu"
            aria-expanded={showProfileMenu}
            className={`flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors cursor-pointer ${
              showProfileMenu
                ? "bg-slate-100 dark:bg-white/8"
                : "hover:bg-slate-100/80 dark:hover:bg-white/5"
            }`}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold text-white shadow-sm ring-1 ring-white/20"
              style={{
                background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`,
              }}
            >
              {initials}
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 max-w-32 truncate">
                {user?.name || "Admin"}
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 capitalize">
                {user?.role === "admin" ? "Administrator" : user?.role || "Editor"}
              </p>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                showProfileMenu ? "rotate-180" : ""
              }`}
            />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-[#131926] rounded-2xl shadow-xl shadow-slate-900/10 dark:shadow-black/50 border border-slate-200/80 dark:border-white/10 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-white/8">
                <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {user?.name || "Admin"}
                </p>
                {user?.email && (
                  <p className="text-xs text-slate-400 dark:text-slate-500 truncate mt-0.5">
                    {user.email}
                  </p>
                )}
              </div>

              <div className="p-1.5 space-y-0.5">
                <button
                  type="button"
                  onClick={handleChangePassword}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/6 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-slate-400" />
                  Change Password
                </button>
                
                {/* <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    window.open("/", "_blank", "noopener,noreferrer");
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/6 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                  View Website
                </button> */}
              </div>

              <div className="p-1.5 border-t border-slate-100 dark:border-white/8">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
