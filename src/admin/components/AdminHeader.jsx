import { useState, useEffect, useRef } from "react";
import { LayoutDashboard, Bell, Settings, Lock, LogOut, ChevronDown, MessageSquare, UserCheck, FileText, Sun, Moon } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { logoutApi } from "../api";

const BRAND = "#447bbb";
const BRAND2 = "#2d5a9e";

const AdminHeader = ({ currentPage, onMenuClick }) => {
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
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "AD";

  // Dummy notification data
  const notifications = [
    { id: 1, title: "New contact submission", message: "John Doe sent a contact form", time: "2 min ago", icon: MessageSquare, color: "from-blue-500 to-cyan-500" },
    { id: 2, title: "Hire request received", message: "New developer enquiry from Sarah", time: "15 min ago", icon: UserCheck, color: "from-green-500 to-emerald-500" },
    { id: 3, title: "Blog published", message: "Your article is now live", time: "1 hour ago", icon: FileText, color: "from-orange-500 to-red-500" },
  ];

  // Apply saved theme on mount
  useEffect(() => {
    if (dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    setDark((v) => {
      const next = !v;
      localStorage.setItem("admin_theme", next ? "dark" : "light");
      if (next) document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
      return next;
    });
  };

  const handleLogout = async () => {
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
    // TODO: Implement change password functionality
    console.log("Change password clicked");
    setShowProfileMenu(false);
  };

  return (
    <header className="h-16 bg-white dark:bg-[#131720] border-b border-slate-200 dark:border-white/[0.06] flex items-center justify-between px-4 lg:px-6 sticky top-0 z-10 shrink-0">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg cursor-pointer text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Breadcrumb / Page title */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.06]">
            <LayoutDashboard className="w-4 h-4 text-[#447bbb]" />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{currentPage}</span>
          </div>
        </div>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-2 lg:gap-3">
        
         {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg cursor-pointer text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition"
        >
          {dark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-slate-500" />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg cursor-pointer text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-[#131720] rounded-xl shadow-xl border border-slate-200 dark:border-white/[0.06] overflow-hidden z-50">
              <div className="p-4 border-b border-slate-100 dark:border-white/[0.06]">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Notifications</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">{notifications.length} new notifications</p>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-3 hover:bg-slate-50 dark:hover:bg-white/[0.03] transition border-b border-slate-100 dark:border-white/[0.06] last:border-0 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${notif.color} flex items-center justify-center shrink-0`}>
                        <notif.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{notif.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{notif.message}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-slate-100 dark:border-white/[0.06]">
                <button className="w-full text-xs font-medium text-[#447bbb] hover:text-[#2d5a9e] transition cursor-pointer">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Settings */}
        {/* <button className="hidden sm:block p-2 rounded-lg cursor-pointer text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition">
          <Settings className="w-5 h-5" />
        </button> */}

        {/* User avatar with dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-3 pl-2 lg:pl-3 border-l border-slate-200 dark:border-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.03] rounded-lg px-2 py-1 transition"
          >
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{user?.name || "Admin"}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">Administrator</p>
            </div>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold text-white shadow-lg cursor-pointer hover:scale-105 transition-transform"
              style={{ background: `linear-gradient(135deg, ${BRAND}, ${BRAND2})` }}>
              {initials}
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-[#131720] rounded-xl shadow-xl border border-slate-200 dark:border-white/[0.06] overflow-hidden z-50">
              <div className="p-4 border-b border-slate-100 dark:border-white/[0.06]">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user?.name || "Admin"}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">{user?.email}</p>
              </div>
              <div className="p-1">
                <button
                  onClick={handleChangePassword}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  Change Password
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition cursor-pointer"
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
