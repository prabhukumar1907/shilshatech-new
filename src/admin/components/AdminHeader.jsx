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
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { logoutApi } from "../api";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const notifications = [
  {
    id: 1,
    title: "New contact submission",
    message: "John Doe sent a contact form",
    time: "2 min ago",
    icon: MessageSquare,
    to: "/admin/contacts",
  },
  {
    id: 2,
    title: "Hire request received",
    message: "New developer enquiry from Sarah",
    time: "15 min ago",
    icon: UserCheck,
    to: "/admin/hire-requests",
  },
  {
    id: 3,
    title: "Blog published",
    message: "Your article is now live",
    time: "1 hour ago",
    icon: FileText,
    to: "/admin/blogs",
  },
];

const AdminHeader = ({
  currentPage = "Dashboard",
  pageSection = "Admin Console",
  PageIcon = LayoutDashboard,
  onMenuClick,
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [dark, setDark] = useState(() => {
    const s = localStorage.getItem("admin_theme");
    return s ? s === "dark" : true;
  });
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
      navigate("/admin/login", { replace: true });
    }
  };

  const handleChangePassword = () => {
    navigate("/admin/change-password");
    setShowProfileMenu(false);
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
              {pageSection}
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

        {/* Notifications */}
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
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#447bbb] dark:bg-[#7eb2f0] rounded-full ring-2 ring-white dark:ring-[#0f1420]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white dark:bg-[#131926] rounded-2xl shadow-xl shadow-slate-900/10 dark:shadow-black/50 border border-slate-200/80 dark:border-white/10 overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-white/8">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Notifications
                  </h3>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">
                    Recent activity summary
                  </p>
                </div>
                <span className="text-[11px] font-semibold text-[#447bbb] dark:text-[#7eb2f0] bg-[#447bbb]/10 dark:bg-[#447bbb]/15 px-2 py-0.5 rounded-full">
                  {notifications.length} new
                </span>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-white/6">
                {notifications.map((notif) => (
                  <button
                    key={notif.id}
                    type="button"
                    onClick={() => {
                      setShowNotifications(false);
                      navigate(notif.to);
                    }}
                    className="w-full text-left p-3.5 hover:bg-slate-50 dark:hover:bg-white/4 transition-colors cursor-pointer flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#447bbb]/10 dark:bg-[#447bbb]/15 text-[#447bbb] dark:text-[#7eb2f0] flex items-center justify-center shrink-0 mt-0.5">
                      <notif.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                        {notif.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {notif.message}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                        {notif.time}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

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
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                Administrator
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
